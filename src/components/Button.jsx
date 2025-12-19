import React from 'react'
import { useNavigate } from 'react-router-dom'

const Button = () => {
        const navigate = useNavigate()

  return (
    <div >
     <button 
   className=' fixed text-center py-2 w-15 h-15 bg-blue-500 rounded-full text-4xl font-bold text-white  bottom-7 right-7 active:scale-95'
    onClick={()=>{navigate('/createtask')}}
    >+</button>
    </div>
  )
}

export default Button