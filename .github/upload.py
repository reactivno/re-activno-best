"""Publish over plain FTP, starting in the account's login directory."""

import argparse
import os
import uuid
from ftplib import FTP, all_errors, error_perm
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

    with FTP(timeout=60) as ftp:
        try:
            stage = "connect"
            ftp.connect(host, 21)
            stage = "login"
            ftp.login(user, password)
            stage = "pwd"
            if not ftp.pwd():
                raise SystemExit("Cannot determine FTP login directory")
            stage = "retrlines"
            ftp.retrlines("LIST", lambda line: None)
        except all_errors as exc:
            print(f"::error::FTP {stage} failed ({type(exc).__name__})")
            raise SystemExit(1) from None
        print("FTP login and directory listing succeeded")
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
                "FTP rename failed. Deployment stopped without direct overwrite. "
                f"Check server rename support and temporary file {temporary}"
            ) from exc


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("mode", choices=["check", "deploy"])
    main(parser.parse_args().mode)
