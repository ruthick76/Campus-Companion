import { useEffect, useRef, useState } from 'react'

export function useVoiceAssistant() {
  const recognitionRef = useRef(null)
  const finalTranscriptRef = useRef('')
  const [supported, setSupported] = useState(false)
  const [state, setState] = useState('idle')
  const [transcript, setTranscript] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) return
    const recognition = new SpeechRecognition()
    recognition.lang = 'en-IN'
    recognition.interimResults = true
    recognition.continuous = false
    recognition.onstart = () => { setState('listening'); setError('') }
    recognition.onresult = (event) => {
      let interim = ''
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const resultText = event.results[i][0].transcript
        if (event.results[i].isFinal) finalTranscriptRef.current += resultText
        else interim += resultText
      }
      setTranscript(`${finalTranscriptRef.current}${interim}`.trim())
    }
    recognition.onerror = (event) => {
      setState('idle')
      setError(event.error === 'not-allowed' ? 'Microphone permission was denied.' : `Speech recognition error: ${event.error}`)
    }
    recognition.onend = () => setState((current) => current === 'listening' ? 'idle' : current)
    recognitionRef.current = recognition
    setSupported(true)
    return () => {
      recognition.onresult = null
      recognition.onend = null
      recognition.onerror = null
      try { recognition.stop() } catch { /* Recognition may not have started. */ }
      window.speechSynthesis?.cancel()
    }
  }, [])

  function listen() {
    if (!recognitionRef.current || state === 'listening') return
    window.speechSynthesis?.cancel()
    finalTranscriptRef.current = ''
    setTranscript('')
    setError('')
    try { recognitionRef.current.start() } catch { setError('Could not start microphone. Please try again.') }
  }
  function stopListening() { recognitionRef.current?.stop(); setState('idle') }
  function speak(text) {
    if (!window.speechSynthesis || !text) { setError('Speech playback is unavailable in this browser.'); return }
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'en-IN'
    utterance.onstart = () => setState('speaking')
    utterance.onend = () => setState('idle')
    utterance.onerror = () => { setState('idle'); setError('Speech playback failed.') }
    window.speechSynthesis.speak(utterance)
  }
  function stopSpeaking() { window.speechSynthesis?.cancel(); setState('idle') }
  return { supported, state, transcript, error, listen, stopListening, speak, stopSpeaking }
}
