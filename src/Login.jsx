import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "./Auth";
import './Register.css';


const Login=()=>{
    const[username,setusername]=useState("");
    const [password,setpassword]=useState("");
    const [error,seterror]=useState("");
    const [success,setsuccess]=useState("");
    const navigate = useNavigate();

    const handlesubmit=async(e)=>{
        e.preventDefault()
        try{
            const token=await login(username,password);
            window.dispatchEvent(new Event("authChange"));
            navigate("/");
            console.log('Login successful,token:',token);
            alert('Login successful');
            setusername('')
            setpassword('')
            setsuccess('Login successful')
            seterror('')
        }catch(err){
            console.log('Login error',err)
           seterror('Login Failed')
            setsuccess('')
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
            <button type="submit" className="submit">Login</button>
            {error && <p>{error}</p>}
           {success && <p>{success}</p>}
        </form>
        </div>
      
        </div>
    )
};
export default Login;