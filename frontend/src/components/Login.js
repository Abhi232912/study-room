import { useState } from "react";
import "../style/Auth.css";

function Login({ setCurrentPage, setCurrentUser }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {

    try{

      const res = await fetch("http://localhost:5000/api/login",{
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body: JSON.stringify({
          email: email.trim(),
          password
        })
      });

      const data = await res.json();

      if(data.success){

        setCurrentUser(data.user);

        localStorage.setItem("user", JSON.stringify(data.user));

        setCurrentPage("home");

      }else{

        alert(data.message);

      }

    }catch(error){
      console.log(error);
      alert("Server error");
    }

  };

  return(

    <div className="auth-container">

      <div className="auth-card">

        <h2>Welcome Back</h2>
        <p className="subtitle">Login to your account</p>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>
          Login
        </button>

        <p className="switch">
          Don't have an account? 
          <span onClick={()=>setCurrentPage("register")}>
            Register
          </span>
        </p>

      </div>

    </div>

  );

}

export default Login;