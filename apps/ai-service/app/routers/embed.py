from fastapi import APIRouter
from app.models.schemas import EmbedRequest

router = APIRouter()


@router.post("")
async def embed_text(_request: EmbedRequest):
    # TODO: Implement embedding pipeline
    raise NotImplementedError("Embedding not yet implemented")