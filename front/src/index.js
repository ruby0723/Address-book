import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Registration from './Registration';
import Login from './Login';
import Home from './Home';
import Addnew from './Addnew';
import Viewall from './Viewall';
import Changepassword from './Changepassword';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <Router>
    <Routes>
      <Route path="/" element={<Registration />} />
      <Route path="/login" element={<Login />} />
      <Route path="/home" element={<Home />} />
      <Route path="/addnew" element={<Addnew />} />
      <Route path="/viewall" element={<Viewall />} />
      <Route path="/Changepassword" element={<Changepassword />} />
    </Routes>
  </Router>
);
