 import React, { useState } from 'react'
import { Link, useNavigate  } from 'react-router'
import { useAuth } from '../hooks/useAuth'

  const Login = () => {
 
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

    const {handleLogin,loading} =useAuth();
    const navigate = useNavigate() 

if(loading){
    return <h1>Loading......</h1>
}


 async function formHandling(e){
    e.preventDefault()

    handleLogin(username,password)
    .then(res=>{
        console.log(res)
        navigate('/')
    })
 
  alert("logged in successfully")
  
  }
 



   return (
     <div className="bg-[url('https://images.unsplash.com/photo-1728510147615-50b2be794f43?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] 
            bg-cover bg-center h-screen flex items-center justify-center text-white">
     
    
   <form 
    className='flex flex-col items-center justify-center gap-5  bg-white/10 
              backdrop-blur-[4px] 
              border border-white/30 
              shadow-2xl 
              text-white py-11 px-7  rounded-2xl
 
           ' 
     onSubmit={ formHandling
      
     }
   >
     <input
      onInput={(e)=>{
        setUsername(e.target.value)
      }}
     className='border-amber-50 outline-1 px-5 py-1 rounded' type="text" placeholder='Username'/>
     <input 
        onInput={(e)=>{
        setPassword(e.target.value)
      }}
     className='border-amber-50 outline-1 px-5 py-1 rounded' type="text" placeholder='Password'/>
     <button type='submit' className='w-[14rem] bg-[#ba4343] py-1 rounded cursor-pointer '>Login</button>

     <p>Don't Have Any Account ? {<Link className='text-blue-500' to='/register'>Create
   </Link>}</p>
 
   </form>

          
    
</div>

      
   )
 }
 
 export default Login