import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
         <div>
      <h2>Sudais Khan</h2>
      <div className='nav'>
         <Link to='/home'>Home</Link>
         <Link to='about'>About</Link>
         <Link to='contact'>Contact</Link>
      </div>
      </div>
    </div>
  )
}
export default Navbar
