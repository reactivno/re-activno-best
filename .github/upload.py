"""Check or publish the site in its FTP document root."""

import argparse
import os
import uuid
from http.client import HTTPSConnection
from io import BytesIO
from ftplib import FTP, all_errors, error_perm
from pathlib import Path
from urllib.request import Request, urlopen

# Keep the server's routing and crawler configuration until explicitly migrated.
PROTECTED = {".htaccess", "robots.txt", "sitemap.xml"}


def upload(ftp, path):
    with path.open("rb") as stream:
        ftp.storbinary("STOR " + path.name, stream)


def assets(ftp, directory, index):
    for path in sorted(directory.iterdir()):
        if path == index or path.name.lower() in PROTECTED:
            continue
        if path.is_dir():
            try:
                ftp.cwd(path.name)
            except error_perm as exc:
                if not str(exc).startswith("550"):
                    raise
                ftp.mkd(path.name)
                ftp.cwd(path.name)
            assets(ftp, path, index)
            ftp.cwd("..")
        else:
            upload(ftp, path)


def compare_index(ftp):
    remote = bytearray()
    try:
        ftp.retrbinary("RETR index.html", remote.extend)
    except all_errors as exc:
        code = str(exc)[:3]
        if not code.isdigit():
            code = type(exc).__name__
        try:
            names = {Path(name).name for name in ftp.nlst()}
            status = "listed" if "index.html" in names else "not listed"
        except all_errors:
            status = "listing unavailable"
        print(f"::error::FTP RETR index.html failed ({code}), index.html {status}")
        raise SystemExit(1) from None

    request = Request("https://re-activno.ru/", headers={
        "Cache-Control": "no-cache", "Accept-Encoding": "identity",
    })
    with urlopen(request, timeout=60) as response:
        if (response.status != 200 or response.geturl() != request.full_url
                or response.headers.get_content_type() != "text/html"
                or response.headers.get("Content-Encoding", "identity") != "identity"):
            raise SystemExit("::error::Expected uncompressed HTML from the site root")
        live = response.read()

    sizes = f"FTP {len(remote)} bytes, HTTPS {len(live)} bytes"
    if remote != live:
        print(f"::error::index.html differs from HTTPS ({sizes})")
        raise SystemExit(1)
    print(f"::notice::index.html matches HTTPS byte for byte ({sizes})")


def read_config(ftp, name=".htaccess"):
    data = bytearray()
    ftp.retrbinary("RETR " + name, data.extend)
    return bytes(data)


def replace_config(ftp, expected, updated):
    temp = ".htaccess." + uuid.uuid4().hex
    ftp.storbinary("STOR " + temp, BytesIO(updated))
    if read_config(ftp, temp) != updated or read_config(ftp) != expected:
        raise RuntimeError("Configuration changed or upload incomplete, rename cancelled")
    ftp.rename(temp, ".htaccess")


def install_projects_redirect(ftp):
    original = read_config(ftp)
    if not original.strip():
        raise RuntimeError("Expected an existing .htaccess")
    rule = b"RewriteEngine On\nRewriteRule ^projects/?$ https://re-activno.ru/cases [R=301,L]\n"
    if rule.splitlines()[1] in original.splitlines():
        return
    updated = rule + original
    replace_config(ftp, original, updated)
    try:
        # Check the first response without following redirects or running analytics.
        for path, status in [("/projects/", 301), ("/cases", 200)]:
            conn = HTTPSConnection("re-activno.ru", timeout=30)
            try:
                conn.request("GET", path, headers={"Cache-Control": "no-cache"})
                response = conn.getresponse()
                if response.status != status or (status == 301 and
                        response.getheader("Location") != "https://re-activno.ru/cases"):
                    raise RuntimeError(f"Unexpected response for {path}: {response.status}")
            finally:
                conn.close()
    except Exception:
        replace_config(ftp, updated, original)
        raise


def main(mode):
    host, user, password = (os.environ[key] for key in
                            ("FTP_SERVER", "FTP_USERNAME", "FTP_PASSWORD"))
    if not all((host, user, password)):
        raise SystemExit("Missing FTP_SERVER, FTP_USERNAME or FTP_PASSWORD")
    index = Path("dist/index.html")
    if mode == "deploy" and (not index.is_file() or not index.stat().st_size):
        raise SystemExit("Missing or empty dist/index.html")

    with FTP(timeout=60) as ftp:
        try:
            stage = "connect"
            ftp.connect(host, 21)
            stage = "login"
            ftp.login(user, password)
            stage = "CWD www/re-activno.ru"
            ftp.cwd("www/re-activno.ru")
            stage = "pwd"
            if not ftp.pwd():
                raise SystemExit("Cannot determine FTP site directory")
            stage = "retrlines"
            ftp.retrlines("LIST", lambda line: None)
        except all_errors as exc:
            print(f"::error::FTP {stage} failed ({type(exc).__name__})")
            raise SystemExit(1) from None
        print("FTP login and directory listing succeeded")
        if mode != "deploy":
            compare_index(ftp)
            return

        assets(ftp, index.parent, index)
        if os.environ.get("PROJECTS_REDIRECT") == "true":
            install_projects_redirect(ftp)
        temporary = f".index-{uuid.uuid4().hex}.tmp"
        with index.open("rb") as stream:
            ftp.storbinary("STOR " + temporary, stream)
        try:
            ftp.rename(temporary, index.name)
        except all_errors as exc:
            raise SystemExit(
                "FTP rename failed. Deployment stopped without direct overwrite. "
                f"Check server rename support and temporary file {temporary}"
            ) from exc


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("mode", choices=["check", "deploy"])
    main(parser.parse_args().mode)
