import React, { useState } from "react"
import { ModeSelector } from "../components/ModeSelector"

import { MicrophoneMode } from "../components/MicrophoneMode"
import { CameraMode } from "../components/CameraMode"
import { SettingsPanel } from "../components/SettingsPanel"

type AppMode = "microphone" | "camera" | "settings"

export function TranslatorApp() {
  const [mode, setMode] = useState<AppMode>("microphone")

  return (
    <div className="h-screen bg-slate-50 dark:bg-slate-900 dark:text-white flex flex-col">

      <ModeSelector currentMode={mode} onModeChange={setMode} />

      <div className="flex-1 overflow-y-auto pt-20 px-4 pb-10">

        {mode === "microphone" && <MicrophoneMode />}
        {mode === "camera" && <CameraMode />}
        {mode === "settings" && <SettingsPanel />}

      </div>

    </div>
  )
}