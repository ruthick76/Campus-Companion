import { useEffect, useState } from 'react'
import { useVoiceAssistant } from './hooks/useVoiceAssistant.js'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export default function App() {
  const [status, setStatus] = useState('Checking backend…')
  const [error, setError] = useState('')
  const voice = useVoiceAssistant()

  useEffect(() => {
    const controller = new AbortController()
    fetch(`${API_URL}/api/health`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error(`Backend returned ${response.status}`)
        return response.json()
      })
      .then((data) => setStatus(data.status === 'ok' ? 'Backend connected' : 'Unexpected health response'))
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setStatus('Backend unavailable')
          setError('Start the FastAPI server and refresh this page.')
        }
      })
    return () => controller.abort()
  }, [])

  return <main className="card">
    <p className="eyebrow">CAMPUS COMPANION</p>
    <h1>Your placement assistant</h1>
    <p>Step 1 setup: frontend and backend connectivity.</p>
    <div className={`status ${status === 'Backend connected' ? 'connected' : ''}`} role="status">{status}</div>
    <p className="voice-state" aria-live="polite">{voice.state === 'listening' ? 'Listening…' : voice.state === 'speaking' ? 'Speaking…' : 'Ready'}</p>
    <div className="controls">
      <button onClick={voice.state === 'listening' ? voice.stopListening : voice.listen} disabled={!voice.supported || voice.state === 'speaking'}>
        {voice.state === 'listening' ? 'Stop listening' : '🎙 Start speaking'}
      </button>
      <button className="secondary" onClick={() => voice.speak(voice.transcript || 'Hello! Campus Companion voice playback is working.')} disabled={voice.state === 'listening'}>🔊 Test speech</button>
      {voice.state === 'speaking' && <button className="secondary" onClick={voice.stopSpeaking}>Stop speaking</button>}
    </div>
    {!voice.supported && <p className="error">Speech recognition is not supported in this browser. Try Chrome or Edge.</p>}
    <section className="transcript"><strong>Recognized speech</strong><p>{voice.transcript || 'Your speech will appear here.'}</p></section>
    {(error || voice.error) && <p className="error">{error || voice.error}</p>}
  </main>
}
