import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './index.css';

function Registration() {
  var [name, setName] = useState('');
  var [username, setUsername] = useState('');
  var [email, setEmail] = useState('');
  var [password, setPassword] = useState('');
  var [confirmpassword, setConfirmpassword] = useState('');
  var [r, setR] = useState('');

  function show1(e) {
    setName(e.target.value);
  }
  function show2(e) {
    setUsername(e.target.value);
  }
  function show3(e) {
    setEmail(e.target.value);
  }
  function show4(e) {
    setPassword(e.target.value);
  }
  function show5(e) {
    setConfirmpassword(e.target.value);
  }

  function save() {
    axios.get("http://localhost:2026/registration", {
      params: { name: name, username: username, email: email, password: password, confirmpassword: confirmpassword }
    }).then(res => {
      setR(res.data);
      if (res.data.includes("Number of records inserted")) {
        window.location = 'http://localhost:3000/home';
      }
    });
  }

  return (
    <div className="container">
      <h1 >Registration</h1>
      <div>
        <label>Name:</label>
        <input type="text" value={name} onChange={show1} />
      </div>
      <div>
        <label>Username:</label>
        <input type="text" value={username} onChange={show2} />
      </div>
      <div>
        <label>Email:</label>
        <input type="text" value={email} onChange={show3} />
      </div>
      <div>
        <label>Password:</label>
        <input type="password" value={password} onChange={show4} />
      </div>
      <div>
        <label>Confirm Password:</label>
        <input type="password" value={confirmpassword} onChange={show5} />
      </div>
      <button type="button" onClick={save}>Register</button>
      {r && <p>{r}</p>}
      <Link to="/login" className="link">Already have an account? Please Login here</Link>
    </div>
  );
}

export default Registration;
