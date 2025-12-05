import React from 'react'
import { Link } from 'react-router-dom'
import Home from '../pages/Home'

const Navbar = () => {
  return (
    <div>
        
      <nav className='navbar' >
        <div className="nav-logo">
          <Link to="/">My Coffee Cafe</Link>
        </div>

            <ul className='nav-links'>

             
           <li><Link to="/products">Products</Link></li>
            <li><Link to="/cart">Cart</Link></li>
           

            
        </ul>
  
        
      </nav>
    </div>
  )
}

export default Navbar
