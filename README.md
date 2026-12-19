<<<<<<< HEAD
# Campus Companion

Step 1 starter: React/Vite frontend and FastAPI backend connectivity.

## Run locally

Backend (from `backend`):

```powershell
py -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Frontend (from `frontend`, in another terminal):

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

Open http://localhost:5173. The page requests `GET /api/health`; the API is available at http://localhost:8000/api/health.
=======
# Campus-Companion
>>>>>>> 643e36d93b8372762e08e3fae7241f38ec3a0f4e
