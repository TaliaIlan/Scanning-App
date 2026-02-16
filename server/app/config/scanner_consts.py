from enum import Enum

HTTPX_ARGS = [
    "-json",
    "-title",
    "-status-code",
    "-web-server",
    "-tech-detect",
    "-ip",
    "-cname",
    "-silent"
]

SCAN_TIMEOUT = 30  

class Errors(Enum):
    BIN_MISSING = "Scanner tool missing at: {path}"
    SCAN_TIMEOUT = "Scan timed out for domain: {domain}"
    NO_RESULTS = "No results found for domain: {domain}"
    SCAN_FAILED = "Scan failed: {error}"

