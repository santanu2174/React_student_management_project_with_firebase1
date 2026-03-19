import React from 'react'
import { useEffect, useState } from 'react'
import firebaseDB from '../firebase'
import './home.css'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'

const Home = () => {
  const [data, setData] = useState({})

  useEffect(() => {
    firebaseDB.child("students").on("value", (snapshot) =>{
      if(snapshot.val() !== null){
        setData({
          ...snapshot.val()
        })
      }else{
        setData({})
      }
    })
    return () =>{
      setData({})
    }


  },[]);
  const onDelete = (id) =>{
    if(window.confirm("Are you sure you want to delete this student?")){
      firebaseDB.child(`students/${id}`).remove((err) =>{
        if(err){
          toast.error("Something went wrong")
        }else{
          toast.success("Student deleted successfully")
        }
      });
    }else{
      return
    }
  }



  return (
    <div style={{marginTop:"50px"}}>
      <h1>Student Details</h1>
      <table className='table-styled'>
        <thead>
          <tr>
            <th style={{textAlign:"center"}}>No.</th>
            <th>Student Name</th>
            <th>Student Email</th>
            <th>Student Contact</th>
            <th>Student Fees</th>
            <th>Student Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {Object.keys(data).map((id, index) => (
           <tr key={id}>
            <td>{index + 1}</td>
            <td>{data[id].name}</td>
            <td>{data[id].email}</td>
            <td>{data[id].contact}</td>
            <td>{data[id].fees}</td>
            <td>{data[id].status}</td>
            <td>
              <Link to={`/update/${id}`}><button className='btn btn-edit'>Edit</button></Link>
              <button className="btn btn-delete" onClick={() => onDelete(id)}>Delete</button>
              <Link to={`/view/${id}`}><button className='btn btn-view'>View</button></Link>
              
            </td>
           </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Home