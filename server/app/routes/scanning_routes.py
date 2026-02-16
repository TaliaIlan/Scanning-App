from fastapi import APIRouter, Query
from app.services.scanner import run_scan

router = APIRouter(prefix="/scan", tags=["scan"])


@router.get("")
async def scan(domain: str = Query(..., description="The domain name to scan (e.g., google.com)")):
    """
    Scan a domain using HTTPX CLI and return structured information.
    """
    return run_scan(domain)