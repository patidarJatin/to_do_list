import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
   <nav>
    <ul className='flex gap-[5%] font-semibold text-lg font-sans px-2 pt-5 pb-3 '>
        <li><Link to="/">All</Link></li>
        <li><Link to="/active">Active</Link></li>
        <li><Link to="/completed">Completed</Link></li>
        <li><Link to="/About">About</Link></li>
    </ul>
   </nav>
  )
}

export default Navbar
