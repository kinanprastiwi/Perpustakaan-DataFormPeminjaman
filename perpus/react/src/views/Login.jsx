import React from 'react'
import { useStateContext } from '../contexts/ContextProvider'

function Login() {
  const { setToken } = useStateContext();

  const handleLogin = () => {
    setToken('my-token'); // sembarang string dulu, anggap berhasil login
  }

  return (
    <div>
      <h1>Login Page</h1>
      <button onClick={handleLogin}>Login</button>
    </div>
  )
}

export default Login
