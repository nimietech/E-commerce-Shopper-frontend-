import React, { useState } from 'react';
import './navbar.css';
import logo from '../images/logo.png';
import cartIcon from '../images/cart_icon.png';
import { Link } from 'react-router-dom';

const Navbar = () => {

  const [menu, setMenu] = useState(null)

  return (
    <div className='navbar'>
        <div className='nav-logo'>
            <img src={logo} alt="" />
            <p>SHOPPER</p>
        </div>

        <div className='nav-list'>
            <li className={`nav-item ${menu === 0 ? "active" : ""}`}
                onClick={() => setMenu(0)}>
              <Link to={"/"} className='link'>Shop</Link>
            </li>

            <li className={`nav-item ${menu === 1 ? "active" : ""}`}
                onClick={() => setMenu(1)}>
              <Link to={"/mens"} className='link'>Men</Link>
            </li>

            <li className={`nav-item ${menu === 2 ? "active" : ""}`}
                onClick={() => setMenu(2)}>
              <Link to={"/womens"} className='link'>Women</Link>
            </li>

            <li className={`nav-item ${menu === 3 ? "active" : ""}`}
                onClick={() => setMenu(3)}>
              <Link to={"/kids"} className='link'>Kids</Link>
            </li>
        </div> 

        <div className='nav-login'>
           <Link to={"/login"}> <button>Login</button> </Link> 
            <Link to={"/cart"}> <img src={cartIcon} alt="" /> </Link>
            <div className='cart-count'>0</div>
        </div>
    </div>

  )
}

export default Navbar
