import type { FormEvent } from 'react'
import { useState } from 'react'
import './LoginPage.css'

type LoginPageProps = {
  onLogin: (email: string) => void
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onLogin(email.trim())
  }

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1 className="login-title">Welcome Back</h1>
        <p className="login-subtitle">Please enter your details to sign in.</p>

        <label htmlFor="login-email" className="field-label">
          Email
        </label>
        <input
          id="login-email"
          className="login-input"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="name@example.com"
          required
        />

        <label htmlFor="login-password" className="field-label">
          Password
        </label>
        <input
          id="login-password"
          className="login-input"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Enter your password"
          required
        />

        <div className="login-actions">
          <label className="remember-label">
            <input
              type="checkbox"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
            />
            Remember Me
          </label>
          <a href="/forgot-password" className="login-link">
            Forgot Password?
          </a>
        </div>

        <button type="submit" className="login-btn">
          Sign In
        </button>

        <p className="register-text">
          Don't have an account?{' '}
          <a href="/register" className="login-link">
            Sign up here
          </a>
        </p>
      </form>
    </div>
  )
}
