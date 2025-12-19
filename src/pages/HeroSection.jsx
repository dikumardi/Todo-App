import React from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const HeroSection = () => {
   

  return (
    <div className=''>
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
    <h1 className='text-5xl text-center mb-7 lg:text-9xl'><span className='bg-emerald-400 rounded-2xl p-2'>You</span> don't have any <span className='bg-blue-400 rounded-2xl '>task</span> yet</h1>
    <h2 className='text-2xl text-gray-600 text-center'>Clcik on the <span className='font-bold text-black'>+</span> button to add one</h2>
    </div>

   
    
    </div>
  )
}

export default HeroSection