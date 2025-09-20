import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './home.css'; 

function Home() {
  var [username, setUsername] = useState('ruby23');
  var [z, setZ] = useState(0);

  useEffect(function() {
    saves();
  }, []);

  function saves() {
    axios.get('http://localhost:2026/home') 
      .then(function(response) {
        console.log("A"+response.data)
        setZ(response.data);
      })
      
  }

  return (
    <div className="home-container">
      <h1>Phone Book</h1>
      <p>Logged in as: <strong>{username}</strong></p>
      <nav className="navbar">
        <a href="/home">Home</a>
        <a href="/addnew">Add New</a>
        <a href="/viewall">View All</a>
        <div className="profile-dropdown">
        <a href="#">Profile</a>
        <div className="dropdown-content">
            <a href="view">View</a>
            <a href="changepassword">Change Password</a>
            <a href="/login">Logout</a>
        </div>
    </div>
        <a href="/contact-us">Contact Us</a>
      </nav>
      <div className="total-users">
        <p>Total users in your contact: <strong>{z}</strong></p>
      </div>
    </div>
  );
}

export default Home;
