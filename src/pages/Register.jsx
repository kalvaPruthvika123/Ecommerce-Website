import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Register() {
  const nameRef = useRef()
  const emailRef = useRef()
  const pswRef = useRef()
  const confirmRef = useRef()
  const [message, setMessage] = useState("")
  const nav=useNavigate()

  function handleRegister() {
    const name = nameRef.current.value.trim()
    const email = emailRef.current.value.trim()
    const password = pswRef.current.value
    const confirmPassword = confirmRef.current.value

    if (name === "") {
      setMessage("Enter your name")
      nameRef.current.focus()
      return
    }

    if (!email.includes("@")) {
      setMessage("Enter a proper email")
      emailRef.current.focus()
      return
    }

    if (password.length < 8 || !/^(?=.*[A-Za-z])(?=.*\d).+$/.test(password)) {
      setMessage("Password must be 8 characters with letters and numbers")
      pswRef.current.focus()
      return
    }

    if (password !== confirmPassword) {
      setMessage("Please confirm your password correctly")
      confirmRef.current.focus()
      return
    }

    const user = {
      name,
      email,
      password
    }

    const existingUsers = localStorage.getItem("users")
    const users = existingUsers ? JSON.parse(existingUsers) : []
    const existingUser = users.find((user) => user.email === email)

    if (existingUser) {
      setMessage("User already registered. Please login")
      setTimeout(()=>nav("/login"),2000)
      return
    }

    users.push(user)
    localStorage.setItem("users", JSON.stringify(users))
    setMessage("Registered successfully")
    setTimeout(()=>nav("/login"),2000)

  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <p className="eyebrow">Create account</p>
        <h1>Register</h1>
        <p className="muted">Save your details locally and start browsing products.</p>

        <label htmlFor="name">Name</label>
        <input id="name" type="text" ref={nameRef} placeholder="Your name" />

        <label htmlFor="email">Email</label>
        <input id="email" type="email" ref={emailRef} placeholder="you@example.com" />

        <label htmlFor="password">Password</label>
        <input id="password" type="password" ref={pswRef} placeholder="Letters and numbers" />

        <label htmlFor="confirm-password">Confirm password</label>
        <input id="confirm-password" type="password" ref={confirmRef} placeholder="Repeat password" />

        <button onClick={handleRegister}>Register</button>
        {message && <p className="form-message">{message}</p>}
        <p className="auth-switch">Already have an account? <Link to="/login">Login</Link></p>
      </div>
    </section>
  )
}

export default Register
