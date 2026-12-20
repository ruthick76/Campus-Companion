 
# Campus Companion

Step 2: React/Vite voice input and browser speech playback, with a FastAPI health endpoint.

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

Open http://localhost:5173. Allow microphone access, select **Start speaking**, then try **Test speech** to hear the transcript or a sample. The health API is at http://127.0.0.1:8000/api/health. Speech is not connected to an AI backend in this step.
  
