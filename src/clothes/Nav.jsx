import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Nav.css';
import { motion } from "framer-motion";



const Nav = () => {
    
    const navigate = useNavigate();

const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
);

useEffect(() => {
    const checkLogin = () => {
        setIsLoggedIn(!!localStorage.getItem("token"));
    };

    window.addEventListener("authChange", checkLogin);

    return () => {
        window.removeEventListener("authChange", checkLogin);
    };
}, []);

const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/");
};
  return (

<div>


<div className="brand-name">
    <motion.h1
        whileHover={{ scale: 1.12 }}
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
    >
        N I V A
    </motion.h1>

    <p>FASHION HOUSE</p>
    <h6>PREMIUM • MODERN • ELEGANT</h6>
</div>




    <div className='nav'>
     <Link to='/'>Home</Link>
     <Link to='/men'>Men</Link>
     <Link to='/women'>Women</Link>
     <Link to='/kids'>Kids</Link>
     <Link to='/footwear'>Footwear</Link>
     <Link to='/fresh'>Fresh Arrival</Link>   
     <Link to='/cart'>Cart</Link>

{isLoggedIn ? (
    <button onClick={handleLogout} className='logout'>Logout</button>
) : (
    <button onClick={() => navigate("/register")} className='login'>Login</button>
)} 
     
    </div>

    </div>
  )
}

export default Nav
