import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    const [activeTab, setActiveTab] = useState("Home")
    const location = useLocation();

    useEffect(() =>{
        if(location.pathname === '/'){
            setActiveTab("Home")
        }
        else if(location.pathname === '/add'){
            setActiveTab("AddStudent")
        }
        else if(location.pathname === '/about'){
            setActiveTab("About")
        }
    },[location])

  return (
    <div className="header">
        <Link to='/'><p className='logo'>Student Mangement App</p></Link>
        <div className="header-right">
            <Link to='/'><p className={`${activeTab === "Home" ? "active" : ""}`} onClick={() => setActiveTab('Home')}>Home</p></Link>
            <Link to='/add'><p className={`${activeTab === "AddStudent" ? "active" : ""}`} onClick={() => setActiveTab('AddStudent')}>Add Student</p></Link>
            <Link to='/about'><p className={`${activeTab === "About" ? "active" : ""}`} onClick={() => setActiveTab('About')}>About</p></Link>
        </div>


    </div>
  )
}

export default Navbar