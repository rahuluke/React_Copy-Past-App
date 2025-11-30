import React from 'react'
import { NavLink } from 'react-router-dom'

const NavBar = () => {
  return (
    <div className='flex items-center justify-center gap-10 text-4xl py-5'>
      <NavLink to='/'>Home</NavLink>
      <NavLink to='/pastes'>Paste</NavLink>
    </div>
  )
}

export default NavBar