import React, { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mic, Square, Volume2, RefreshCw } from 'lucide-react'
import { Avatar3D } from './Avatar3D'
export function MicrophoneMode() {
  const [isRecording, setIsRecording] = useState(false)
  const [translationText, setTranslationText] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null)
  const animationFrameRef = useRef<number>(0)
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
      setIsRecording(true)
      setTranslationText(null)
      drawWaveform()
    } catch (err) {
      console.error('Error accessing microphone:', err)
      alert('Could not access microphone. Please check permissions.')
    }
  }
  const stopRecording = () => {
    if (sourceRef.current) {
      sourceRef.current.mediaStream.getTracks().forEach((track) => track.stop())
      sourceRef.current.disconnect()
    }
    if (audioContextRef.current) {
      audioContextRef.current.close()
    }
    cancelAnimationFrame(animationFrameRef.current)
    setIsRecording(false)
    setIsProcessing(true)
    // Simulate processing delay
    setTimeout(() => {
      setIsProcessing(false)
      setTranslationText('Hello! It is very nice to meet you today.')
    }, 1500)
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
          <Avatar3D isSpeaking={!!translationText && !isProcessing} />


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


          {/* Translation Text Overlay */}
          <AnimatePresence>
            {translationText && (
              <motion.div
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: 10,
                }}
                className="absolute bottom-0 left-0 right-0 p-6 bg-linear-to-t from-black/80 via-black/40 to-transparent pt-12"
              >
                <p className="text-white text-lg font-medium text-center leading-relaxed">
                  "{translationText}"
                </p>
              </motion.div>
            )}
          </AnimatePresence>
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



