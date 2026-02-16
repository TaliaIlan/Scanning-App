import platform
import zipfile
import urllib.request
from pathlib import Path
from fastapi import HTTPException
from app.config.setup_consts import (
    VERSION, BASE_URL, EXE_WIN, EXE_UNIX, BIN,
    ARCH_AMD64, ARCH_ARM64, ZIP_TEMPLATE, WIN_SYSTEM, Errors
)
from app.config.status_codes import StatusCodes

def ensure_httpx_installed() -> str:
    """
    Ensure the HTTPX CLI binary is installed in the /bin folder.
    Downloads and extracts it if missing.

    Returns:
        str: Full path to the HTTPX executable
    Raises:
        HTTPException: if installation fails or binary is missing
    """
    system = platform.system().lower()
    machine = platform.machine().lower()

    if machine in ARCH_AMD64:
        arch = "amd64"
    elif machine in ARCH_ARM64:
        arch = "arm64"
    else:
        raise OSError(Errors.UNSUPPORTED_ARCH.value.format(arch=machine))

    if system not in ZIP_TEMPLATE:
        raise OSError(Errors.UNSUPPORTED_OS.value.format(system=system))

    zip_name = ZIP_TEMPLATE[system].format(version=VERSION, arch=arch)
    executable_name = EXE_WIN if system == WIN_SYSTEM else EXE_UNIX
    bin_dir = Path.cwd() / BIN
    executable_path = bin_dir / executable_name
    zip_path = bin_dir / zip_name
    download_url = f"{BASE_URL}/{zip_name}"

    if executable_path.exists():
        return str(executable_path)

    bin_dir.mkdir(parents=True, exist_ok=True)

    try:
        urllib.request.urlretrieve(download_url, zip_path)

        with zipfile.ZipFile(zip_path, "r") as zip_ref:
            zip_ref.extractall(bin_dir)

        zip_path.unlink()

        if system != WIN_SYSTEM:
            executable_path.chmod(0o755)

        return str(executable_path)

    except Exception as e:
        raise HTTPException(status_code=StatusCodes.INTERNAL_ERROR, detail=Errors.INSTALL_FAILED.value)