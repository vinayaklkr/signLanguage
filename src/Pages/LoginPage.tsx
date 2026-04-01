import React, { useState } from "react"

// ✅ added onSwitchToRegister prop
export function LoginPage({
  onLogin,
  onSwitchToRegister,
}: {
  onLogin: () => void
  onSwitchToRegister: () => void
}) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = () => {
    if (email && password) {
      onLogin()
    } else {
      alert("Please enter email & password")
    }
  }

  return (
    <div className="h-screen flex items-center justify-center bg-slate-100">

      <div className="bg-white p-8 rounded-2xl shadow-lg w-80">

        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

        {/* EMAIL */}
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded-lg"
        />

        {/* PASSWORD */}
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-6 px-4 py-2 border rounded-lg"
        />

        {/* LOGIN BUTTON */}
        <button
          onClick={handleLogin}
          className="w-full bg-indigo-600 text-white py-2 rounded-lg"
        >
          Login
        </button>

        {/* 🔥 REGISTER LINK */}
        <p className="text-center mt-4 text-sm text-slate-600">
          Don’t have an account?{" "}
          <span
            className="text-indigo-600 cursor-pointer font-medium"
            onClick={onSwitchToRegister}
          >
            Register
          </span>
        </p>

      </div>
    </div>
  )
}