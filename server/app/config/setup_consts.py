from dotenv import load_dotenv
from enum import Enum
import os

load_dotenv()
frontend_origin = os.getenv("VITE_FRONTEND_URL", "http://localhost:5173")
ORIGINS = [
    frontend_origin,
    "http://127.0.0.1:5173", # Standard local loopback
]

VERSION = "1.8.1"
BASE_URL = f"https://github.com/projectdiscovery/httpx/releases/download/v{VERSION}"

BIN = "bin"
EXE_WIN = "httpx.exe"
EXE_UNIX = "httpx"
OS_WINDOWS = "nt"
WIN_SYSTEM = "windows"

ARCH_AMD64 = ["x86_64", "amd64"]
ARCH_ARM64 = ["arm", "aarch64"]

ZIP_TEMPLATE = {
    "windows": "httpx_{version}_windows_{arch}.zip",
    "linux": "httpx_{version}_linux_{arch}.zip",
    "darwin": "httpx_{version}_macOS_{arch}.zip",
}


class Errors(Enum):
    UNSUPPORTED_OS = "Unsupported OS: {system}"
    UNSUPPORTED_ARCH = "Unsupported architecture: {arch}"
    INSTALL_FAILED = "HTTPX installation failed"
