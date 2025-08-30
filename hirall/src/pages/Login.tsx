import type { FormEvent } from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import HirallLogo from '../shared/HirallLogo'
import '../styles/auth.css'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!email || !password) return
    setIsSubmitting(true)
    try {
      await new Promise((r) => setTimeout(r, 600))
      alert(`Signed in as ${email}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="brand-column">
        <div className="brand-content">
          <HirallLogo variant="full" />
          <h1 className="brand-title">Welcome back</h1>
          <p className="brand-subtitle">Sign in to continue to Hirall</p>
        </div>
      </div>
      <div className="form-column">
        <div className="auth-card" role="main">
          <h2 className="auth-heading">Sign in</h2>
          <form className="auth-form" onSubmit={onSubmit}>
            <label className="auth-label" htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              className="auth-input"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label className="auth-label" htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              className="auth-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button className="auth-button" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <p className="auth-switch">
            Don’t have an account? <Link to="/signup">Create account</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

