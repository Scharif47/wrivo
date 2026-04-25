from fastapi import APIRouter
from app.models.schemas import GenerateRequest

router = APIRouter()


@router.post("")
async def generate_content(_request: GenerateRequest):
    # TODO: Implement generation pipeline
    # 1. Retrieve brand voice context from RAG (Phase 3)
    # 2. Build system prompt with brand voice
    # 3. Call Claude API with streaming
    # 4. Log generation to database
    # 5. Return StreamingResponse
    raise NotImplementedError("Generation not yet implemented")