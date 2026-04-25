from fastapi import Request
from fastapi.responses import JSONResponse


async def http_exception_handler(_request: Request, _exc: Exception):
    return JSONResponse(
        status_code=500,
        content={"detail": "Internal server error"},
    )