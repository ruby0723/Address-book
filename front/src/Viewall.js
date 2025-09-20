import React, { useState,useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './index.css';

function Data(props)
{
  var [x,setX]=useState(props.x);
  var [y,setY]=useState(props.y);
  var [z,setZ]=useState(props.z);
  var [u,setU]=useState(props.u)

  var update = () => {
    axios.get('http://localhost:2026/update', {
        params: {
            name: x,
            designation: y,
            phone: z,
            address: u
        }
    })
    .then(res => {
      console.log(res.data);
      window.location.href = '/viewall'; 
    })
  };
  return<>
   
    <td>
      <input type='text' value={x} onChange={(e)=>setX(e.target.value)}/>
    </td> 
    <td>
      <input type='text' value={y} onChange={(e)=>setY(e.target.value)}/>
    </td> 
    <td>
      <input type='text' value={z} onChange={(e)=>setZ(e.target.value)}/>
    </td>
    <td>
      <input type='text' value={u} onChange={(e)=>setU(e.target.value)}/>
    </td>
    <td>
      <input type='button'
          value='Update'
          onClick={update}
          style={{color:'white' , backgroundColor:' rgb(172, 113, 90)' , margin:'auto'}}
      />
    </td>
  </>
}

function Viewall() {
  var [v,setV]=useState('');
function show(e)
{
    setV(<Data x={e.target.getAttribute("data1")} 
               y={e.target.getAttribute("data2")} 
               z={e.target.getAttribute("data3")} 
               u={e.target.getAttribute("data4")}   />)
}
var dlt = (name) => {
  axios.get('http://localhost:2026/dlt', {
    params: { name: name }
})
      .then(res => {
          console.log(res.data);
         setV(res.data)
         window.location.href = '/viewall'; 
      })

};


  useEffect(() => {
  
    axios.get('http://localhost:2026/viewall')
      .then(res => {
        console.log(res.data)
        var k=res.data && res.data.map((e)=>{
          return <tr>
                    <td>{e.NAME}</td>
                    <td>{e.DESIGNATION}</td>
                    <td>{e.PHONE}</td>
                    <td>{e.ADDRESS}</td>

                    <td>
                      <input  type='button' 
                      value='Edit' 
                      onClick={show} 
                      data1={e.NAME} 
                      data2={e.DESIGNATION}  
                      data3={e.PHONE}
                      data4= {e.ADDRESS}
                      style={{color:'white' , backgroundColor:' rgb(172, 113, 90)' , margin:'auto'}}
                      />                    
                    
                      <input  type='button' 
                      value='Delete' 
                      onClick={() => dlt(e.NAME)} 
                      style={{color:'white' , backgroundColor:' rgb(172, 113, 90)' , margin:'auto'}}
                      />                    
                      </td>
                   
                    </tr>
                
            })
            setV(k);
      })
       
  

    },[]);
  return (
    <div className="container" style={{width:'auto'}}>
      <div >
        <table border='1'>
          <thead>
            <tr>
              <th>Name</th>
              <th>Designation</th>
              <th>Phone Number</th>
              <th>Address</th>
              <th style={{width:'20px'}}>Action</th>
            </tr>
          </thead>
          <tbody>
           {v}
          </tbody>
        </table>
      </div>
      
    </div>
  );
}

export default Viewall;
