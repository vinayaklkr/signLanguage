import React, { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mic, Square, Volume2, RefreshCw } from 'lucide-react'
import { Avatar3D } from './Avatar3D'
import TextToSpeech from 'react-text-to-speech'

// Declare SpeechRecognition with proper typing
declare global {
  interface Window {
    SpeechRecognition: any
    webkitSpeechRecognition: any
  }
}

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
export function MicrophoneMode() {
  const [isRecording, setIsRecording] = useState(false)
  const [translationText, setTranslationText] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null)
  const animationFrameRef = useRef<number>(0)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])
  const recognitionRef = useRef<any>(null)
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      })
      const audioContext = new (window.AudioContext ||
        (window as any).webkitAudioContext)()
      const analyser = audioContext.createAnalyser()
      const source = audioContext.createMediaStreamSource(stream)
      source.connect(analyser)
      analyser.fftSize = 256
      audioContextRef.current = audioContext
      analyserRef.current = analyser
      sourceRef.current = source

      // Start Speech Recognition
      if (recognitionRef.current) {
        recognitionRef.current.start()
        setIsProcessing(false) // Not processing since it's real-time
      }

      setIsRecording(true)
      setTranslationText(null)
      drawWaveform()
    } catch (err) {
      console.error('Error accessing microphone:', err)
      alert('Could not access microphone. Please check permissions.')
    }
  }
  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
    }
    if (sourceRef.current) {
      sourceRef.current.mediaStream.getTracks().forEach((track) => track.stop())
      sourceRef.current.disconnect()
    }
    if (audioContextRef.current) {
      audioContextRef.current.close()
    }
    cancelAnimationFrame(animationFrameRef.current)
    setIsRecording(false)
    setIsProcessing(false)
  }
  const drawWaveform = () => {
    if (!canvasRef.current || !analyserRef.current) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const bufferLength = analyserRef.current.frequencyBinCount
    const dataArray = new Uint8Array(bufferLength)
    const draw = () => {
      animationFrameRef.current = requestAnimationFrame(draw)
      analyserRef.current!.getByteFrequencyData(dataArray)
      ctx.fillStyle = 'rgb(255, 255, 255)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      const barWidth = (canvas.width / bufferLength) * 2.5
      let barHeight
      let x = 0
      for (let i = 0; i < bufferLength; i++) {
        barHeight = dataArray[i] / 2
        // Gradient fill
        const gradient = ctx.createLinearGradient(
          0,
          canvas.height - barHeight,
          0,
          canvas.height,
        )
        gradient.addColorStop(0, '#6366f1') // Indigo-500
        gradient.addColorStop(1, '#a855f7') // Purple-500
        ctx.fillStyle = gradient
        ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight)
        x += barWidth + 1
      }
    }
    draw()
  }
  // Initialize Speech Recognition on mount
  useEffect(() => {
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition()
      recognition.continuous = true
      recognition.interimResults = true
      recognition.lang = 'en-US' // Can be changed to 'hi-IN' for Hindi

      recognition.onresult = (event: SpeechRecognitionEvent) => {
        let finalTranscript = ''
        let interimTranscript = ''

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript
          if (event.results[i].isFinal) {
            finalTranscript += transcript
          } else {
            interimTranscript += transcript
          }
        }

        setTranslationText(finalTranscript || interimTranscript)
      }

      recognition.onstart = () => {
        setIsRecording(true)
        setIsProcessing(false)
      }

      recognition.onend = () => {
        setIsRecording(false)
      }

      recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
        console.error('Speech recognition error:', event.error)
        setIsRecording(false)
        setIsProcessing(false)
      }

      recognitionRef.current = recognition
    }
  }, [])

  // Cleanup
  useEffect(() => {
    return () => {
      cancelAnimationFrame(animationFrameRef.current)
      if (sourceRef.current) {
        sourceRef.current.mediaStream
          .getTracks()
          .forEach((track) => track.stop())
      }
      if (
        audioContextRef.current &&
        audioContextRef.current.state !== 'closed'
      ) {
        audioContextRef.current.close()
      }
    }
  }, [])
  return (
    <div className="flex flex-col h-full max-w-md mx-auto p-4 pb-24">
      {/* Avatar Section */}
      <div className="flex-1 relative mb-6">
        <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-xl border border-slate-200">
          <Avatar3D isSpeaking={!!translationText && !isProcessing} text={translationText} />


          {/* Overlay Status */}
          <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
            <div className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-semibold text-slate-600 shadow-sm border border-slate-100 flex items-center gap-2">
              <div
                className={`w-2 h-2 rounded-full ${isRecording ? 'bg-red-500 animate-pulse' : 'bg-slate-300'}`}
              />
              {isRecording
                ? 'Recording...'
                : isProcessing
                  ? 'Translating...'
                  : 'Ready'}
            </div>
            <div className="bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-sm border border-slate-100">
              <Volume2 className="w-4 h-4 text-slate-500" />
            </div>
          </div>



        </div>
      </div>


      {/* Controls Section */}
      <div className="bg-white rounded-3xl p-6 shadow-lg border border-slate-100 relative overflow-hidden">
        {/* Waveform Canvas */}
        <canvas
          ref={canvasRef}
          width={300}
          height={60}
          className={`w-full h-16 mb-6 rounded-xl transition-opacity duration-300 ${isRecording ? 'opacity-100' : 'opacity-0 absolute'}`}
        />

        {/* Display transcribed text */}
        {translationText && (
          <div className="mb-6 p-4 bg-slate-50 rounded-xl text-slate-700 text-sm">
            {translationText}
          </div>
        )}

        {!isRecording && (
          <div
            className={`h-16 mb-6 flex items-center justify-center text-slate-400 text-sm ${isRecording ? 'opacity-0' : 'opacity-100'}`}
          >
            {isProcessing ? (
              <div className="flex items-center gap-2 text-indigo-600 font-medium">
                <RefreshCw className="w-4 h-4 animate-spin" />
                Processing audio...
              </div>
            ) : (
              'Tap microphone to start speaking'
            )}
          </div>
        )}


        <div className="flex justify-center items-center gap-8">
          <button
            className="p-4 rounded-full text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition-colors"
            disabled={isRecording}
          >
            <RefreshCw className="w-6 h-6" />
          </button>


          <button
            onClick={isRecording ? stopRecording : startRecording}
            className={`relative w-20 h-20 flex items-center justify-center rounded-full shadow-xl transition-all duration-300 ${isRecording ? 'bg-red-500 hover:bg-red-600 scale-110' : 'bg-indigo-600 hover:bg-indigo-700'}`}
          >
            {isRecording && (
              <span className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-20" />
            )}
            {isRecording ? (
              <Square className="w-8 h-8 text-white fill-current" />
            ) : (
              <Mic className="w-8 h-8 text-white" />
            )}
          </button>


          <button className="p-4 rounded-full text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition-colors">
            <Volume2 className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  )
}



