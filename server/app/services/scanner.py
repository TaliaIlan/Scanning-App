import os
import json
import subprocess
from pathlib import Path
from typing import Dict, Any
from fastapi import HTTPException
from app.config.status_codes import StatusCodes
from app.config.setup_consts import EXE_UNIX, EXE_WIN, BIN, OS_WINDOWS
from app.config.scanner_consts import HTTPX_ARGS, SCAN_TIMEOUT, Errors


def run_scan(domain: str) -> Dict[str, Any]:
    """
    Run HTTPX scan for a given domain and return structured results.

    Raises HTTPException if:
    - binary is missing
    - scan fails or times out
    - no results found
    """
    system = os.name
    bin_name = EXE_WIN if system == OS_WINDOWS else EXE_UNIX
    executable_path = Path.cwd() / BIN / bin_name

    if not executable_path.exists():
        raise HTTPException(
            status_code=StatusCodes.INTERNAL_ERROR.value,
            detail=Errors.BIN_MISSING.value.format(path=str(executable_path)),
        )
    

    command = [str(executable_path), *HTTPX_ARGS, "-u", domain]
    print("command", command)

    try:
        result = subprocess.run(
            command, capture_output=True, text=True, timeout=SCAN_TIMEOUT
        )
        print("result", result)

        if result.returncode != 0:
            raise HTTPException(
                status_code=StatusCodes.INTERNAL_ERROR.value,
                detail=Errors.SCAN_FAILED.value.format(error=result.stderr),
            )

        if not result.stdout.strip():
            raise HTTPException(
                status_code=StatusCodes.NOT_FOUND.value,
                detail=Errors.NO_RESULTS.value.format(domain=domain),
            )

        output_json = json.loads(result.stdout.strip().split("\n")[0])

        related_ips = output_json.get("a", []) + output_json.get("aaaa", [])

        cnames = output_json.get("cname")
        if cnames is None:
            cnames = []
        elif isinstance(cnames, str):
            cnames = [cnames]

        return {
            "domain": domain,
            "related_ips": related_ips,
            "webpage_title": output_json.get("title"),
            "status_code": output_json.get("status_code"),
            "webserver": output_json.get("webserver"),
            "technologies": output_json.get("tech", []),
            "cnames": cnames,
        }

    except subprocess.TimeoutExpired:
        raise HTTPException(
            status_code=StatusCodes.INTERNAL_ERROR.value,
            detail=Errors.SCAN_TIMEOUT.value.format(domain=domain),
        )

    except Exception as e:
        raise HTTPException(status_code=StatusCodes.INTERNAL_ERROR.value, detail=str(e))
