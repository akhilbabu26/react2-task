import React from 'react'
import { useNavigate } from 'react-router-dom'

function Registration() {

    const navigate = useNavigate()

  return (
    <div className=' flex justify-center item-center'>
        
        <form action="#">
            <label htmlFor="#">Name:</label>
            <input type="text" className=' border  border-black-300 rounded-md m-2'/>

            <button  onClick={()=> navigate("/login")} className=' border rounded-md p-1.5 bg-amber-300 '>Register</button>
        </form>
        
    </div>
  )
}

export default Registration