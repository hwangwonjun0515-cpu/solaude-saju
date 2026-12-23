from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from shared.auth.controller.auth_controller import FRONTEND_ORIGINS
from shared.auth.controller.auth_controller import router as auth_router

load_dotenv(Path(__file__).with_name(".env"))

# 사주 프로젝트를 단독으로 실행하는 진입점. Solaude의 backend/main.py와 같은 구조이며, 합칠 때 이 파일은 옮기지 않는다
app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=FRONTEND_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)
app.include_router(auth_router)
# saju_router.py는 아직 비어 있다. router를 만들면 아래처럼 등록하고, 합칠 때 Solaude의 backend/main.py에도 같은 줄을 넣는다
# from spokes.geust.saju.adapter.inbound.api.v1.router.saju_router import router as saju_router
# app.include_router(saju_router)
