import { useState } from 'react'
import './Login.css'

function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [message, setMessage] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    if (email === '' || password === '') {
      setMessage('please enter the email,password  ❌')
    } else {
      setMessage('Welcome ' + email + ' 😘')
      console.log('Remember me:', remember)
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Login Page</h2>

        <form onSubmit={handleLogin}>
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="row">
            <label className="remember">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              Remember me
            </label>

            <button type="submit">Login</button>
          </div>
        </form>

        <h3>{message}</h3>
      </div>
    </div>
  )
}

export default LoginPage;