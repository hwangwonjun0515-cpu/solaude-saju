# saju

Solaude의 사주 기능(`backend/spokes/geust/saju`)을 팀이 따로 개발하기 위한 단독 프로젝트입니다.
폴더 경로를 Solaude와 똑같이 맞춰 두어서, 개발이 끝나면 import를 고치지 않고 그대로 되돌려 합칠 수 있습니다.

## 실행

백엔드 (터미널 1)

```powershell
cd backend
conda activate venv
python -m pip install -r requirements.txt
Copy-Item .env.example .env   # .env가 없을 때만. 값은 팀장에게 받는다
python -m uvicorn main:app --host 127.0.0.1 --port 8080 --reload
```

프론트엔드 (터미널 2)

```powershell
cd frontend
npm ci
npm run dev
```

접속: http://localhost:3000 (Solaude와 같은 3000·8080 포트를 쓰므로 둘을 동시에 켤 수 없습니다)

로그인은 Solaude와 같은 Supabase를 씁니다. `.env`가 가리키는 DB는 실제 데이터이므로 주의하세요.

## 어디를 고치나

| 구분 | 경로 | Solaude로 합치나 |
|---|---|---|
| 사주 백엔드 | `backend/spokes/geust/saju/` | 예 |
| 사주 화면 | `frontend/app/admin/saju/`, `frontend/public/saju-seal.svg` | 예 |
| Solaude 공통 코드 사본 | `backend/shared/`, `frontend/components/ui/`, `frontend/lib/`, `frontend/stores/`, 로그인 화면 등 | 아니요. 여기서 고치지 않는다 |
| 단독 실행용 | `backend/main.py`, `frontend/app/page.tsx`, `frontend/components/site-layout.tsx`, `frontend/next.config.ts`, `package.json` 등 | 아니요 |

- 새 사주 화면은 `frontend/app/saju/`나 `frontend/app/admin/saju/` 안에 만들고, 그 화면에서만 쓰는 컴포넌트는 같은 폴더의 `_components/`에 둡니다.
- 백엔드 import는 `spokes.geust.saju...` 또는 상대 경로로 씁니다. `from adapter...`처럼 쓰면 합친 뒤에 깨집니다.
- 새 라이브러리를 추가하면 Solaude의 `requirements.txt`·`package.json`에도 넣어야 합니다.

## 브랜치

`main`은 항상 실행되는 상태로 두고, 각자 자기 닉네임 브랜치(아래 "팀원" 표 참고)에서 작업한 뒤 PR로 `main`에 합칩니다.

## Solaude로 합치기

개발하는 동안 Solaude 쪽 사주 폴더는 고치지 않습니다. 아래 명령은 Solaude의 사주 폴더를 이 저장소의 `main` 내용으로 바꿉니다(삭제한 파일도 반영).

```powershell
cd C:\Users\hi\Documents\Project\Solaude
git switch -c feat/saju-merge
git fetch C:\Users\hi\Documents\Project\saju main
git restore --source=FETCH_HEAD --staged --worktree -- backend/spokes/geust/saju frontend/app/admin/saju frontend/public/saju-seal.svg
git diff --staged --stat
```

`frontend/app/saju`처럼 새로 만든 폴더가 있으면 `git restore` 경로에 추가합니다. 그다음 아래를 직접 옮깁니다.

1. `saju_router` 등록 줄을 Solaude의 `backend/main.py`에 추가
2. 새로 쓴 라이브러리를 Solaude의 의존성 파일에 추가
3. 사주 화면 주소를 `frontend/components/app-launcher.tsx`의 "사주풀이" `href`에 연결

## 팀원

| 브랜치 | 깃허브 아이디 | 담당 기능 |
|---|---|---|
| `zeus` | @hwangwonjun0515-cpu | 수비학 |
| `jidol` | @ambrosio | 꿈 해몽 |
| `mumu` | @dljm158-maker | 성격 유형 검사 |
| `tidequus` | @tidequus | AI 타로 |
| `dowadream` | @dowadream | AI 궁합 |
