import React, { useState } from 'react';
import axios from 'axios';
import './index.css';

function Addnew() {
  var [name, setName] = useState('');
  var [designation, setDesignation] = useState('');
  var [phone, setPhone] = useState('');
  var [address, setAddress] = useState('');
  var [r, setR] = useState('');

  function show1(e) {
    setName(e.target.value);
  }
  function show2(e) {
    setDesignation(e.target.value);
  }
  function show3(e) {
    setPhone(e.target.value);
  }
  function show4(e) {
    setAddress(e.target.value);
  }
  

  function save() {
    axios.get("http://localhost:2026/addnew", {
      params: { name: name, designation: designation, phone: phone, address: address }
    }).then(res => {
      setR(res.data);
      if (res.data.includes("Record added sucessfully")) {
        window.location = 'http://localhost:3000/home';
      }
    });
  }

  return (
    <div className="container">
      <h1 >Add User</h1>
      <div>
        <label>Name:</label>
        <input type="text" value={name} onChange={show1} />
      </div>
      <div>
        <label>Designation:</label>
        <input type="text" value={designation} onChange={show2} />
      </div>
      <div>
        <label>Phone No. :</label>
        <input type="text" value={phone} onChange={show3} />
      </div>
      <div>
        <label>Address:</label>
        <input type="textarea" value={address} onChange={show4} />
      </div>
      <button type="button" onClick={save}>Add</button>
      {r && <p>{r}</p>}
    </div>
  );
}

export default Addnew;
