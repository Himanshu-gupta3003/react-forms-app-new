import {useNavigate} from "react-router-dom";
import { useState } from "react";
import { AuthContext } from "../context/AuthContext";


const {useAuth} = AuthContext;

const Login=()=>{
    const[username,setUsername]=useState('');
    const[password,setPassword]=useState('');
    const {login}= useAuth();
    const navigate = useNavigate();



    const handleSubmit=(e)=>{
        e.preventDefault();
        

        if(username =="himanshu"&& password =="1234")
        { login();
            navigate ("/dashboard");//go to navigate        }
        }
        else {
            alert ("Invalid credentials!");
        }
    }

    return(
        <>
        <div>
        <form onSubmit={handleSubmit}>
            <h2>Login Form</h2>
              Username
                <input type="text" placeholder="Enter Username" value={username} onChange={(e) =>setUsername(e.target.value)}/> <br />
              Password
                <input type="password"placeholder="Enter Password" value={password} onChange={(e) =>setPassword(e.target.value)}/> <br/>
                <button type="submit">Login</button>
            
        </form>
        </div>
        </>
         )
    }   
 


export default Login;