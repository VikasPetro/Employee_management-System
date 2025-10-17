import React from 'react'

const NavBar = () => {
  return (
    <div className='flex bg-slate-800 h-16 px-16 items-center'>
        <h1 className='text-3xl font-bold text-white'>🧑‍💻 EM Services</h1>
        <div className='space-x-4 ml-auto'>
          <a href="/" className='text-gray-300 hover:text-white'>Home</a>
          <a href="/" className='text-gray-300 hover:text-white'>Profile</a>
          <a href="/" className='text-gray-300 hover:text-white'>Logout</a>
        </div>
      </div>
  )
}

export default NavBar