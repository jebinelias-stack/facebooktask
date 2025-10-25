import React from 'react'
import './login.css'
import { Link } from 'react-router';

function Login() {
  return (
    <div className='main'>
      <h1 className='fb'>Facebook</h1>
    <div className="login">
      <h1 style={{fontSize:'18px'}}>Log in to Facebook</h1>
         <input  type="text or number" placeholder='Email address or phone number' />
          <input type="password" placeholder='Password' />
          <button type="submit">Log In</button>
          <a href="#">Forgotten password?</a>
          <Link to="/signup" className="create-account">Create new account</Link>
        </div>
        </div>
  )
}

export default Login
