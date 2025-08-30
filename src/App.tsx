import React, { useState } from 'react'
import './App.css'
import HirallLogo from './components/HirallLogo'
import AuthForm from './components/AuthForm'

function App() {
  const [isSignUp, setIsSignUp] = useState(false)

  return (
    <div className="app">
      <div className="auth-container">
        <div className="logo-section">
          <HirallLogo />
          <h1 className="welcome-text">
            {isSignUp ? 'Create your account' : 'Welcome back'}
          </h1>
          <p className="subtitle">
            {isSignUp 
              ? 'Start your creative journey with Hirall' 
              : 'Sign in to continue to Hirall'
            }
          </p>
        </div>
        
        <AuthForm isSignUp={isSignUp} />
        
        <div className="toggle-section">
          <p>
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}
            <button 
              className="toggle-button"
              onClick={() => setIsSignUp(!isSignUp)}
            >
              {isSignUp ? 'Sign in' : 'Sign up'}
            </button>
          </p>
        </div>
      </div>
      
      <div className="background-decoration">
        <div className="gradient-circle circle-1"></div>
        <div className="gradient-circle circle-2"></div>
        <div className="gradient-circle circle-3"></div>
      </div>
    </div>
  )
}

export default App