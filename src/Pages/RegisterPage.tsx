import React, { useState } from "react"
import { User, Mail, Lock } from "lucide-react"
import { motion } from "framer-motion"

// ✅ added onSwitchToLogin prop
export function RegisterPage({
  onSwitchToLogin,
}: {
  onSwitchToLogin: () => void
}) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const handleRegister = () => {
    if (!name || !email || !password || !confirmPassword) {
      alert("Please fill all fields")
      return
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match")
      return
    }

    alert("Registered Successfully!")

    // ✅ after register → go to login
    onSwitchToLogin()
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 px-4">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center mb-6 text-slate-900 dark:text-white">
          Create Account
        </h2>

        <div className="space-y-4">

          {/* NAME */}
          <div className="flex items-center border rounded px-3 py-2 dark:bg-slate-700">
            <User className="mr-2 text-gray-500" />
            <input
              type="text"
              placeholder="Full Name"
              className="w-full bg-transparent outline-none dark:text-white"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* EMAIL */}
          <div className="flex items-center border rounded px-3 py-2 dark:bg-slate-700">
            <Mail className="mr-2 text-gray-500" />
            <input
              type="email"
              placeholder="Email"
              className="w-full bg-transparent outline-none dark:text-white"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* PASSWORD */}
          <div className="flex items-center border rounded px-3 py-2 dark:bg-slate-700">
            <Lock className="mr-2 text-gray-500" />
            <input
              type="password"
              placeholder="Password"
              className="w-full bg-transparent outline-none dark:text-white"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* CONFIRM PASSWORD */}
          <div className="flex items-center border rounded px-3 py-2 dark:bg-slate-700">
            <Lock className="mr-2 text-gray-500" />
            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full bg-transparent outline-none dark:text-white"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          {/* BUTTON */}
          <button
            onClick={handleRegister}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg"
          >
            Register
          </button>

          {/* 🔥 LOGIN LINK (FIXED) */}
          <p className="text-center text-sm text-slate-500 dark:text-slate-300">
            Already have an account?{" "}
            <span
              className="text-indigo-600 cursor-pointer font-medium"
              onClick={onSwitchToLogin}
            >
              Login
            </span>
          </p>

        </div>
      </motion.div>
    </div>
  )
}