import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex justify-between p-10'>
     <Link   to='/' 
     
     className='text-3xl'>Todo<span className='text-red-700 '>sApp</span></Link>

     <button className='w-15 h-15 bg-gray-400 rounded-full text-xl'>D</button>
    </div>
  )
}

export default Navbar