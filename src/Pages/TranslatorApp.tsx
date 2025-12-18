import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {  AppMode } from "../components/ModeSelector";
import { ModeSelector } from "../components/ModeSelector";

import { MicrophoneMode } from "../components/MicrophoneMode";
import { CameraMode } from "../components/CameraMode";
import { SettingsPanel } from "../Components/SettingsPanel";
export function TranslatorApp() {
  const [mode, setMode] = useState<AppMode>("microphone");
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans overflow-hidden">
      <ModeSelector currentMode={mode} onModeChange={setMode} />

      <main className="pt-20 h-screen box-border">
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{
              opacity: 0,
              x: 20,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            exit={{
              opacity: 0,
              x: -20,
            }}
            transition={{
              duration: 0.3,
              ease: "easeInOut",
            }}
            className="h-full"
          >
            {mode === "microphone" && <MicrophoneMode />}
            {mode === "camera" && <CameraMode />}
            {mode === "settings" && <SettingsPanel />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
