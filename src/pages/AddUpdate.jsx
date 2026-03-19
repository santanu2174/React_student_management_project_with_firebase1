import React, { useState } from 'react';
import firebaseDB from '../firebase';
import './addUpdate.css';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useEffect } from 'react';


const initialState = {
        name: "",
        email: "",
        contact: "",
        fees: "95000",
        status: "",
    }

const AddUpdate = () => {
    const [state, setState] = useState(initialState);
    const [data, setData] = useState(initialState);
    const navigate = useNavigate();
    const {id} = useParams();

    const {name, email, contact, fees, status} = state;

    useEffect(() => {
        firebaseDB.child("students").on("value", (snapshot) => {
            if(snapshot.val() !== null){
                setData({...snapshot.val()})
            }else{
                setData({})
            }
        })
        return () => {
            setData({})
        }
    },[])

    useEffect(() => {
        if(id){
            setState({...data[id]})
        }else{
            setState({...initialState})
        }
    },[id, data])

    const handleInputChange = (e) => {
        const {name, value} = e.target;
        setState({...state, [name]: value});
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if(!name || !email || !contact || !fees || !status){
            toast.error("Please fill all the fields!");

        }else{
            if(!id) {
                firebaseDB.child("students").push(state, (err) => {
                    if(err){
                        toast.error(err);
                    }else{
                        toast.success("Student Added Successfully!");
                    }
                })
            } else {
                firebaseDB.child(`students/${id}`).set(state, (err) => {
                    if(err){
                        toast.error(err);
                    }else{
                        toast.success("Student Updated Successfully!");
                    }
                })
            }
            setTimeout(() => navigate('/'), 500);
        }

    }
    
  return (
    <div style={{marginTop:"50px"}}>
        <h1>Add And Update Student</h1>
        <form
        style={{margin:"auto",padding:"15px",maxWidth:"400px",alignContent:"center"}}
        onSubmit={handleSubmit}>
            <label htmlFor="name">Name</label>
            <input type="text" id="name" placeholder='Enter Your Name...' value={name || ""} name='name' onChange={handleInputChange} />

            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder='Enter Your Email...' value={email || ""} name='email' onChange={handleInputChange} />

            <label htmlFor="contact">Contact</label>
            <input type="number" id="contact" placeholder='Enter Your Contact...' value={contact || ""} name='contact' onChange={handleInputChange} />

            <label htmlFor="fees">Fees</label>
            <input type="text" id="fees" placeholder='Enter Your Fees...' value={fees || ""} name='fees' onChange={handleInputChange} />

            <label htmlFor="status">Status</label>
            <input type="text" id="status" placeholder='Enter Your Status...' value={status || ""} name='status' onChange={handleInputChange} />
            <input type="submit" value={id ? "Update Student" : "Add Student"} />
        </form>
    </div>
  )
}

export default AddUpdate