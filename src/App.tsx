import React, { useState } from "react"
import { TranslatorApp } from "./Pages/TranslatorApp"
import { LoginPage } from "./Pages/LoginPage"
import { RegisterPage } from "./Pages/RegisterPage"

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showRegister, setShowRegister] = useState(false)

  return (
    <>
      {isLoggedIn ? (
        <TranslatorApp />
      ) : showRegister ? (
        <RegisterPage
          onSwitchToLogin={() => setShowRegister(false)}
        />
      ) : (
        <LoginPage
          onLogin={() => setIsLoggedIn(true)}
          onSwitchToRegister={() => setShowRegister(true)}
        />
      )}
    </>
  )
}

export default App