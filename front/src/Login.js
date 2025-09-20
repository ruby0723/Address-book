import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './index.css';

function Login() {
  var [username, setUsername] = useState('');
  var [password, setPassword] = useState('');
  var [z, setZ] = useState('');


  function show1(e) {
    setUsername(e.target.value);
  }
  function show2(e) {
    setPassword(e.target.value);
  }
 
  var login = () => {
    axios.get('http://localhost:2026/login', { params: { username:username, password:password} })
      .then(res => {
        console.log(res.data.valid);
        if (res.data.valid === "true") {
          setZ('Login successful!');
          window.location = 'http://localhost:3000/home';
        } else {
          setZ('Invalid username or password.');
        }
      });
  };


  return (
    <div className="container">
      <h1>Login</h1>
      <div>
        <label>Username:</label>
        <input type="text" value={username} onChange={show1} />
      </div>
      <div>
        <label>Password:</label>
        <input type="password" value={password} onChange={show2} />
      </div>
      <button type="button" onClick={login}>Login</button>
      {z && <p>{z}</p>}
      <Link to="/" className="link">Not a member yet? Register here</Link> 
    </div>
  );
}

export default Login;
