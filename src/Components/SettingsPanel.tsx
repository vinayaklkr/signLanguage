import React, { useState, useEffect } from "react"
import { User, Bell, Globe, Moon, Save, Settings } from "lucide-react"
import { motion } from "framer-motion"

export function SettingsPanel() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [darkMode, setDarkMode] = useState(false)

  // ✅ Load dark mode on start
  useEffect(() => {
    const savedDark = localStorage.getItem("darkMode") === "true"
    setDarkMode(savedDark)

    if (savedDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [])

  // ✅ Toggle dark mode
  const toggleDarkMode = () => {
    const newValue = !darkMode
    setDarkMode(newValue)

    if (newValue) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }

    localStorage.setItem("darkMode", newValue.toString())
  }

  const handleSave = () => {
    alert("Saved Successfully!")
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="p-6 max-w-md mx-auto space-y-8 pb-24 
                 bg-slate-50 dark:bg-slate-900 min-h-screen"
    >
      {/* HEADER */}
      <div className="text-center">
        <div className="w-24 h-24 bg-indigo-100 dark:bg-slate-700 rounded-full mx-auto mb-4 flex items-center justify-center">
          <User className="w-10 h-10 text-indigo-600 dark:text-white" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Profile Settings
        </h2>
        <p className="text-slate-500 dark:text-slate-300">
          Manage your preferences
        </p>
      </div>

      {/* PERSONAL INFO */}
      <section className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow border dark:border-slate-700">
        <h3 className="text-sm font-semibold text-slate-400 mb-4 flex items-center gap-2">
          <User className="w-4 h-4" /> Personal Info
        </h3>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 rounded border 
                       dark:bg-slate-700 dark:text-white"
          />

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 rounded border 
                       dark:bg-slate-700 dark:text-white"
          />
        </div>
      </section>

      {/* TRANSLATION */}
      <section className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow border dark:border-slate-700">
        <h3 className="text-sm font-semibold text-slate-400 mb-4 flex items-center gap-2">
          <Globe className="w-4 h-4" /> Translation
        </h3>

        <div className="grid grid-cols-2 gap-4">
          <select className="p-2 border rounded dark:bg-slate-700 dark:text-white">
            <option>English (US)</option>
            <option>Hindi</option>
            <option>Marathi</option>
          </select>

          <select className="p-2 border rounded dark:bg-slate-700 dark:text-white">
            <option>ISL</option>
            <option>ASL</option>
            <option>BSL</option>
          </select>
        </div>
      </section>

      {/* SETTINGS */}
      <section className="bg-white dark:bg-slate-800 p-5 rounded-2xl shadow border dark:border-slate-700">
        <h3 className="text-sm font-semibold text-slate-400 mb-4 flex items-center gap-2">
          <Settings className="w-4 h-4" /> App Preferences
        </h3>

        <div className="space-y-4">

          {/* NOTIFICATIONS */}
          <div className="flex justify-between items-center">
            <span className="flex items-center gap-2 text-slate-700 dark:text-white">
              <Bell className="w-5 h-5" /> Notifications
            </span>
            <input type="checkbox" defaultChecked />
          </div>

          {/* DARK MODE */}
          <div className="flex justify-between items-center">
            <span className="flex items-center gap-2 text-slate-700 dark:text-white">
              <Moon className="w-5 h-5" /> Dark Mode
            </span>
            <input
              type="checkbox"
              checked={darkMode}
              onChange={toggleDarkMode}
            />
          </div>

        </div>
      </section>

      {/* SAVE BUTTON */}
      <button
        onClick={handleSave}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl flex items-center justify-center gap-2"
      >
        <Save className="w-5 h-5" />
        Save Changes
      </button>
    </motion.div>
  )
}