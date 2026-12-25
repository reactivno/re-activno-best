"""Publish over explicit FTPS, starting in the account's login directory."""

import argparse
import os
import uuid
import ssl
from ftplib import FTP_TLS, all_errors, error_perm
from pathlib import Path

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


def main(mode):
    host, user, password = (os.environ[key] for key in
                            ("FTP_SERVER", "FTP_USERNAME", "FTP_PASSWORD"))
    if not all((host, user, password)):
        raise SystemExit("Missing FTP_SERVER, FTP_USERNAME or FTP_PASSWORD")
    index = Path("dist/index.html")
    if mode == "deploy" and (not index.is_file() or not index.stat().st_size):
        raise SystemExit("Missing or empty dist/index.html")

    with FTP_TLS(context=ssl.create_default_context(), timeout=60) as ftp:
        ftp.connect(host)
        ftp.login(user, password)
        ftp.prot_p()
        if not ftp.pwd():
            raise SystemExit("Cannot determine FTP login directory")
        ftp.retrlines("LIST", lambda line: None)
        print("FTPS login and directory listing succeeded")
        if mode != "deploy":
            return

        assets(ftp, index.parent, index)
        temporary = f".index-{uuid.uuid4().hex}.tmp"
        with index.open("rb") as stream:
            ftp.storbinary("STOR " + temporary, stream)
        try:
            ftp.rename(temporary, index.name)
        except all_errors as exc:
            raise SystemExit(
                "FTPS rename failed. Deployment stopped without direct overwrite. "
                f"Check server rename support and temporary file {temporary}"
            ) from exc


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("mode", choices=["check", "deploy"])
    try:
        main(parser.parse_args().mode)
    except ssl.SSLCertVerificationError as exc:
        raise SystemExit(
            "Не удалось проверить сертификат FTPS. Если сертификат не подходит "
            "для IP в FTP_SERVER, укажите FTP-хост из настроек хостинга."
        ) from exc
