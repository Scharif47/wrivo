from pydantic import BaseModel


class GenerateRequest(BaseModel):
    prompt: str
    content_type: str
    workspace_id: str
    brand_voice: dict | None = None


class GenerateResponse(BaseModel):
    content: str
    input_tokens: int
    output_tokens: int
    latency_ms: int


class EmbedRequest(BaseModel):
    text: str
    workspace_id: str


class EmbedResponse(BaseModel):
    embedding: list[float]
    model: str