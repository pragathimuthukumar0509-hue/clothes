import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "./Auth";
import './Register.css';


const Register=()=>{
    const[username,setusername]=useState("");
    const [password,setpassword]=useState("");
    const[error,seterror]=useState("");
    const[success,setsuccess]=useState("");
    const navigate=useNavigate();

    const handlesubmit=async(e)=>{
     e.preventDefault()
     try{
        await register(username,password)
        setsuccess("Register successfully");
        seterror("");
        console.log(" Registered Users", username,password)
       setTimeout(() => {
    navigate("/login");
       },2000)
     }catch(err){
        console.log("Register error",err);
        seterror("Register error");
        setsuccess("");
     }
    }


    return(

     <div className="first">
       
       <div className="flag">
        <form onSubmit={handlesubmit} className="handle">
            <label className="user">Username</label>
            <input type="text" name="username" value={username} onChange={(e)=>setusername(e.target.value)} className="text"/>
            <label className="pass">Password</label>
            <input type="password" name="password" value={password} onChange={(e)=>setpassword(e.target.value)} className="word"/>
            <button type="submit" className="submit">Submit</button>
            {error && <p>{error}</p>}
            {success && <p>{success}</p>}
        </form>
        </div>

        </div>
    )
};
export default Register;