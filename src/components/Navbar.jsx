import React from 'react'

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center bg-gradient-to-r from-slate-900 to-indigo-950 text-white py-3 border-b border-indigo-800/30">
      <div className="logo">
        <span className="font-bold text-xl mx-8">iTask</span>
      </div>
      <ul className="flex gap-8 mx-9">
        <li className='cursor-pointer text-indigo-200 hover:text-white hover:font-bold hover:scale-105 transition-all duration-300'>Home</li>
        <li className='cursor-pointer text-indigo-200 hover:text-white hover:font-bold hover:scale-105 transition-all duration-300'>Your Tasks</li>
      </ul>
    </nav>
  )
}

export default Navbar