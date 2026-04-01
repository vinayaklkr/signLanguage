import React, { useEffect, useState, useRef } from 'react'
import { Mic, Square, Volume2, RefreshCw } from 'lucide-react'

// SpeechRecognition
declare global {
  interface Window {
    SpeechRecognition: any
    webkitSpeechRecognition: any
  }
}

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition

export function MicrophoneMode() {
  const [isRecording, setIsRecording] = useState(false)
  const [translationText, setTranslationText] = useState<string | null>(null)
  const [currentSign, setCurrentSign] = useState<string>("")

  const recognitionRef = useRef<any>(null)
  const lastWordRef = useRef("")

  // ✅ TEXT → SIGN
  const showSign = (text: string) => {
    const words = text.toLowerCase().trim().split(" ")
    let lastWord = words[words.length - 1]

    lastWord = lastWord.replace(/[^a-z]/g, "")

    if (!lastWord) return

    if (lastWord !== lastWordRef.current) {
      lastWordRef.current = lastWord
      setCurrentSign(`/signs/${lastWord}.jpg`)
    }
  }

  // ✅ START MIC
  const startRecording = () => {
    if (!recognitionRef.current) return

    try {
      recognitionRef.current.start()
      setIsRecording(true)
      setTranslationText(null)
    } catch (err) {
      console.log("Mic already running")
    }
  }

  // ✅ STOP MIC
  const stopRecording = () => {
    recognitionRef.current?.stop()
    setIsRecording(false)
  }

  // ✅ MIC SETUP (STABLE VERSION)
  useEffect(() => {
    if (!SpeechRecognition) return

    const recognition = new SpeechRecognition()

    recognition.continuous = false        // 🔥 IMPORTANT (no looping issues)
    recognition.interimResults = false    // 🔥 ONLY FINAL RESULT
    recognition.lang = 'en-IN'            // better for you

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const text = event.results[0][0].transcript

      setTranslationText(text)

      if (text) showSign(text)
    }

    recognition.onstart = () => {
      console.log("Mic started")
    }

    recognition.onend = () => {
      console.log("Mic stopped")
      setIsRecording(false)
    }

    recognition.onerror = (event: any) => {
      console.log("Mic error:", event.error)
      setIsRecording(false)
    }

    recognitionRef.current = recognition
  }, [])

  return (
    <div className="flex flex-col h-full max-w-md mx-auto p-4 pb-24">

      {/* IMAGE CARD */}
      <div className="flex-1 relative mb-6">
        <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-white flex items-center justify-center">

          {currentSign ? (
            <img
              src={currentSign}
              alt="Sign"
              className="w-60 h-auto"
              onError={(e) => {
                e.currentTarget.src = ""
              }}
            />
          ) : (
            <p className="text-slate-400">Tap mic and speak</p>
          )}

          {/* STATUS */}
          <div className="absolute top-4 left-4 right-4 flex justify-between">
            <div className="bg-white px-3 py-1 rounded-full text-xs shadow">
              {isRecording ? "Listening..." : "Ready"}
            </div>
            <Volume2 className="w-4 h-4 text-slate-500" />
          </div>

        </div>
      </div>

      {/* CONTROLS */}
      <div className="bg-white rounded-3xl p-6 shadow-lg border border-slate-100">

        {translationText && (
          <div className="mb-6 p-4 bg-slate-50 rounded-xl text-center">
            {translationText}
          </div>
        )}

        <div className="flex justify-center items-center gap-8">

          {/* REFRESH */}
          <button
            onClick={() => {
              setTranslationText(null)
              setCurrentSign("")
              lastWordRef.current = ""
            }}
            className="p-4 text-slate-500 hover:text-black"
          >
            <RefreshCw />
          </button>

          {/* MIC */}
          <button
            onClick={startRecording}
            className="w-20 h-20 rounded-full flex items-center justify-center bg-indigo-600"
          >
            <Mic />
          </button>

          {/* SPEAKER */}
          <button
            onClick={() => {
              if (translationText) {
                const speech = new SpeechSynthesisUtterance(translationText)
                window.speechSynthesis.speak(speech)
              }
            }}
            className="p-4 text-slate-500 hover:text-black"
          >
            <Volume2 />
          </button>

        </div>
      </div>
    </div>
  )
}