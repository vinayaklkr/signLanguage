
import React from 'react'
import { Mic, Camera, Settings } from 'lucide-react'
import { motion } from 'framer-motion'
export type AppMode = 'microphone' | 'camera' | 'settings'
interface ModeSelectorProps {
  currentMode: AppMode
  onModeChange: (mode: AppMode) => void
}
export function ModeSelector({ currentMode, onModeChange }: ModeSelectorProps) {
  const modes = [
    {
      id: 'microphone',
      icon: Mic,
      label: 'Voice',
    },
    {
      id: 'camera',
      icon: Camera,
      label: 'Camera',
    },
    {
      id: 'settings',
      icon: Settings,
      label: 'Settings ',
      navigate: '/settings',
    },
  ] as const
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-slate-200 z-50 px-4 shadow-sm">
      <div className="max-w-md mx-auto h-full flex items-center justify-between">
        {modes.map((mode) => {
          const isActive = currentMode === mode.id
          return (
            <button
              key={mode.id}
              onClick={() => onModeChange(mode.id)}
              className={`relative flex flex-col items-center justify-center w-20 h-full transition-colors ${isActive ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
              aria-label={`Switch to ${mode.label} mode`}
              aria-current={isActive ? 'page' : undefined}
            >
              <div className="relative z-10 flex flex-col items-center gap-1">
                <mode.icon
                  className={`w-6 h-6 ${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`}
                />
                <span className="text-[10px] font-medium tracking-wide">
                  {mode.label}
                </span>
              </div>


              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-600 rounded-t-full"
                  initial={false}
                  transition={{
                    type: 'spring',
                    stiffness: 500,
                    damping: 30,
                  }}
                />
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}



