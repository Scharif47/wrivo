.PHONY: dev dev-web dev-ai

dev-web:
	cd apps/web && npm run dev

dev-ai:
	cd apps/ai-service && uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload

dev:
	$(MAKE) -j2 dev-web dev-ai
