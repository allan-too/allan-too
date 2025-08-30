import type { FormEvent } from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import HirallLogo from '../shared/HirallLogo'
import '../styles/auth.css'

export default function Signup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!name || !email || !password) return
    setIsSubmitting(true)
    try {
      await new Promise((r) => setTimeout(r, 700))
      alert(`Account created for ${name}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="brand-column">
        <div className="brand-content">
          <HirallLogo variant="full" />
          <h1 className="brand-title">Create your account</h1>
          <p className="brand-subtitle">Start hiring faster with Hirall</p>
        </div>
      </div>
      <div className="form-column">
        <div className="auth-card" role="main">
          <h2 className="auth-heading">Sign up</h2>
          <form className="auth-form" onSubmit={onSubmit}>
            <label className="auth-label" htmlFor="name">Full name</label>
            <input
              id="name"
              type="text"
              className="auth-input"
              placeholder="Ada Lovelace"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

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
              placeholder="Create a strong password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button className="auth-button" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Creating…' : 'Create account'}
            </button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

