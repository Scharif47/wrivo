from fastapi import APIRouter

router = APIRouter()


@router.post("")
async def evaluate_content():
    # TODO: Implement evaluation pipeline
    raise NotImplementedError("Evaluation not yet implemented")