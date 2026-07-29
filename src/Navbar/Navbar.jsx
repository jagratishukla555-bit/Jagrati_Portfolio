import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <div id='navbar-container'>
      <ul>
        <li><Link to='/about'>About</Link></li>
        <li><Link to='/projects'>Project</Link></li>
        <li><Link to='/resume'>Resume</Link></li>
        <li><Link to='/contact'>Contact</Link></li>
        
      </ul>
    </div>
  )
}

export default Navbar