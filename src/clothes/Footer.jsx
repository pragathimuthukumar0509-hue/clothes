import React, { useState } from 'react';
import './Footer.css';

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaPinterestP,
  FaArrowRight
} from 'react-icons/fa';

import { FaXTwitter } from 'react-icons/fa6';

const Footer = () => {

  const[form,setform]=useState({
    username:"",
    email:""
  })

  const[error,seterror]=useState({})
  const [success, setsuccess] = useState("");
  const validation=()=>{
    const newError={}
    if(!form.username) newError.username="Invalid username";
    if(!form.email) newError.email="Invalid email";
    else
        if(!/\S+@\S+\.\S+/.test(form.email))newError.email="missing error";
    return newError;
  }
  const handlechange=(e)=>{
   const {name,value}=e.target;
    setform({
      ...form,
      [name]:value,
    })
  }

  const handlesubmit=(e)=>{
    e.preventDefault();
    const validationerror=validation();
    if(Object.keys(validationerror).length===0)
    {
       console.log("form valid", form)
      setsuccess("Thank you for subscribing!");
        setform({
          username:"",
          email:"",
          password:"",
        })
        seterror({});
      }
    else{
     seterror(validationerror);
    }

    }
  
  return (

    <div className="footer-main">

      <div className="footer-top">
<div>
        <h3 className='ter'>Sign up for our Newsletter</h3>
     <form onSubmit={handlesubmit} className='fully'>
              <label className='bulk'>Name: </label>
              <input type='text' name='username'placeholder='Enter Your name' onChange={handlechange} value={form.username} className='cole'/><br></br>
              {error.username && <p>{error.username}</p>}
              <label className='emailid'>Email: </label>
              <input type='email' name='email' placeholder='Enter your email' onChange={handlechange} value={form.email} className='emailin'/>
              {error.email && <p>{error.email}</p>}
              <button type='submit'>Join Us</button>
              {success && <p className="success">{success}</p>}
               </form></div>

        {/* ABOUT */}

        <div className="footer-about">
          <h3>About</h3>

          <a href="/">About</a>
          <a href="/">Awards</a>
          <a href="/">Press Release</a>
          <a href="/">Franchisee Enquiry</a>
          <a href="/">Store Locator</a>
          <a href="/">Careers</a>
          <a href="/">Contact Us</a>
          <a href="/">Returns & Exchange</a>
        </div>

        {/* FURTHER INFO */}

        <div className="footer-info">
          <h3>Further Info</h3>

          <a href="/">Privacy Policy</a>
          <a href="/">Terms of Service</a>
          <a href="/">Shipping & Return Policies</a>
          <a href="/">International Shipping</a>
          <a href="/">CSR Policy</a>
          <a href="/">FAQ</a>
        </div>

        {/* NEWSLETTER */}

        <div className="footer-news">
         <h3>Connect With Us & Follow Us</h3>

          <div className="footer-input">
           
           

           
          </div>

          {/* SOCIAL ICONS */}

          <div className="footer-social">
            <FaFacebookF />
            <FaInstagram />
            <FaYoutube />
            <FaXTwitter />
            <FaLinkedinIn />
            <FaPinterestP />
          </div>

          <p><b>Email :</b> support@niva.com</p>

          

        </div>

      </div>

      {/* BOTTOM FOOTER */}

      <div className="footer-bottom">

        <p>© 2026 NIVA, Powered by NIVA Fashion House</p>

        <p>Terms and Policies</p>

      </div>

    

      

    </div>
  )
}

export default Footer
