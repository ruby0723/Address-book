import React, { useState } from 'react';
import axios from 'axios';
import './index.css';

function ChangePassword() {

    var [old, setOld] = useState('');
    var [neww, setNeww] = useState('');
    var [confirm, setConfirm] = useState('');
    var [z, setZ] = useState('');

    
    function show2(e) {
        setOld(e.target.value);
    }
    function show3(e) {
        setNeww(e.target.value);
    }
    function show4(e) {
        setConfirm(e.target.value);
    }

    function save() {
        if (neww === confirm) {
            axios.get("http://localhost:2026/changepassword", {
                params: {  oldPassword: old, newPassword: neww }
            }).then(res => {
                setZ(res.data);
            });
        } else {
            setZ("New passwords do not match");
        }
    }

    return (
        <div className="container">
            <h1>Change Password</h1>
            <div>
                <label>Old Password:</label>
                <input type="password" value={old} onChange={show2} />
            </div>
            <div>
                <label>New Password:</label>
                <input type="password" value={neww} onChange={show3} />
            </div>
            <div>
                <label>Confirm Password:</label>
                <input type="password" value={confirm} onChange={show4} />
            </div>
            <button type="button" onClick={save}>Change Password</button>
            {z && <p>{z}</p>}
        </div>
    );
}

export default ChangePassword;
