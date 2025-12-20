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
     <div className="flex gap-2  bottom-7 left-3 fixed">
     <button onClick={()=>{navigate(-1)}} className='bg-red-700 px-3 py-3 text-sm text-white rounded-2xl'>Prev</button>
     <button onClick={()=>{navigate(+1)}} className='bg-red-700 px-3 py-3 text-sm text-white rounded-2xl'>Next</button>
     </div>
    </div>
  )
}

export default Button