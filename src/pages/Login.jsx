import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Login() {
  const emailRef = useRef()
  const pswRef = useRef()
  const [message, setMessage] = useState("")
  const navigate = useNavigate()

  function handleLogin() {
    const email = emailRef.current.value.trim()

    if (!email.includes("@")) {
      setMessage("Enter a valid email")
      emailRef.current.focus()
      return
    }

    const password = pswRef.current.value

    if (!/^(?=.*[A-Za-z])(?=.*\d).+$/.test(password) || password.length < 8) {
      setMessage("Enter a valid password")
      pswRef.current.focus()
      return
    }

    const existingUsers = localStorage.getItem("users")
    const users = existingUsers ? JSON.parse(existingUsers) : []
    const match = users.find((user) => user.email === email && user.password === password)

    if (match) {
      setMessage("Login successful")
      localStorage.setItem("isLoggedIn", "true")
      navigate("/")
      return
    }

    setMessage("Incorrect Details")
    setTimeout(()=>navigate("/register"),1000)
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <p className="eyebrow">Welcome back</p>
        <h1>Login</h1>
        <p className="muted">Sign in with the account you registered on this device.</p>

        <label htmlFor="login-email">Email</label>
        <input id="login-email" type="email" ref={emailRef} placeholder="you@example.com" />

        <label htmlFor="login-password">Password</label>
        <input id="login-password" type="password" ref={pswRef} placeholder="Your password" />

        <button onClick={handleLogin}>Login</button>
        {message && <p className="form-message">{message}</p>}
        <p className="auth-switch">Don't have an account? <Link to="/register">Register</Link></p>
      </div>
    </section>
  )
}

export default Login
