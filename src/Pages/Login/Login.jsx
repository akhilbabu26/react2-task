import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

function Login() {

    const navigate = useNavigate()

  return (
    <div className='flex justify-center items-center'>
        
        <form action="#">
          <label htmlFor="#">User Name:</label>
          <input type="text" className='border border-b-black rounded-md m-2' />

          <button onClick={()=> navigate("/home")} className='border border-b-black p-1.5 rounded-md bg-green-300' >Login</button>
        </form>

        
    </div>
  )
}

export default Login