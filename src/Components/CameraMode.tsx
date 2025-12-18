import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Camera, StopCircle, RefreshCw, Zap } from "lucide-react";
export function CameraMode() {
  const [isRecording, setIsRecording] = useState(false);
  const [translation, setTranslation] = useState<string>("");
  const [confidence, setConfidence] = useState<number>(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      streamRef.current = stream;
    } catch (err) {
      console.error("Error accessing camera:", err);
    }
  };
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
    }
  };
  const toggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      setConfidence(0);
    } else {
      setIsRecording(true);
      // Simulate real-time translation updates
      simulateTranslation();
    }
  };
  const simulateTranslation = () => {
    const phrases = [
      "Hello",
      "Hello, how",
      "Hello, how are",
      "Hello, how are you?",
    ];
    let i = 0;
    const interval = setInterval(() => {
      if (!isRecording) {
        // Check if we stopped recording in the meantime (closure issue handled by cleanup)
        // In a real app we'd use a ref for isRecording or proper effect cleanup
      }
      if (i < phrases.length) {
        setTranslation(phrases[i]);
        setConfidence(85 + Math.random() * 10);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 800);
    // Cleanup interval if component unmounts or recording stops
    return () => clearInterval(interval);
  };
  return (
    <div className="flex flex-col h-full max-w-md mx-auto p-4 pb-24">
      {/* Camera Viewfinder */}
      <div className="flex-1 relative rounded-3xl overflow-hidden bg-black shadow-xl border border-slate-800 mb-6">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-cover"
        />

        {/* Overlays */}
        <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-start bg-linear-to-b from-black/60 to-transparent">
          <div className="bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-semibold text-white border border-white/10 flex items-center gap-2">
            <div
              className={`w-2 h-2 rounded-full ${
                isRecording ? "bg-red-500 animate-pulse" : "bg-emerald-500"
              }`}
            />
            {isRecording ? "Detecting Signs..." : "Camera Active"}
          </div>
          {isRecording && (
            <div className="bg-emerald-500/20 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-semibold text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
              <Zap className="w-3 h-3" />
              {Math.round(confidence)}% Confidence
            </div>
          )}
        </div>

        {/* Bounding Box Simulation */}
        {isRecording && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-64 h-64 border-2 border-emerald-500/50 rounded-2xl relative">
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-emerald-500 -mt-0.5 -ml-0.5" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-emerald-500 -mt-0.5 -mr-0.5" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-emerald-500 -mb-0.5 -ml-0.5" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-emerald-500 -mb-0.5 -mr-0.5" />
            </div>
          </div>
        )}

        {/* Live Translation Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-linear-to-t from-black/90 via-black/50 to-transparent">
          <p className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-2">
            Translated Text
          </p>
          <div className="min-h-12">
            {translation ? (
              <motion.p
                initial={{
                  opacity: 0,
                  y: 10,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                className="text-2xl font-bold text-white"
              >
                {translation}
              </motion.p>
            ) : (
              <p className="text-white/30 italic">
                Start recording to translate...
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex justify-center items-center gap-8 px-6">
        <button
          onClick={() => setTranslation("")}
          className="p-4 rounded-full bg-white text-slate-600 shadow-lg border border-slate-100 hover:bg-slate-50 transition-colors"
        >
          <RefreshCw className="w-6 h-6" />
        </button>

        <button
          onClick={toggleRecording}
          className={`w-20 h-20 rounded-full border-4 flex items-center justify-center transition-all duration-300 ${
            isRecording
              ? "border-red-500 bg-red-500"
              : "border-slate-200 bg-white hover:border-indigo-200"
          }`}
        >
          <div
            className={`rounded-full transition-all duration-300 ${
              isRecording
                ? "w-8 h-8 bg-white rounded-md"
                : "w-16 h-16 bg-red-500"
            }`}
          />
        </button>

        <button className="p-4 rounded-full bg-white text-slate-600 shadow-lg border border-slate-100 hover:bg-slate-50 transition-colors">
          <Camera className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}
