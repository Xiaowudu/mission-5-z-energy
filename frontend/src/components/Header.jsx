import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser } from '@fortawesome/free-solid-svg-icons'
import { NavLink } from 'react-router-dom'
import zLogo from '../assets/z-logo.png'
import homeIcon from '../assets/home-icon.png'
import hamburgerIcon from '../assets/hamburger-icon.png'
import userIcon from '../assets/profile-icon.png'
import NavBar from './NavBar'
import './Header.css'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <header className="header">
        <NavLink to="/">
          <img src={zLogo} alt="Z Energy" className="header-logo" />
        </NavLink>

        <div className="header-utility">
          <a href="#">Download Z App</a>
          <a href="#">Contact Us</a>
          <a href="#">About Z</a>
          <button className="header-login">
            <img src={userIcon} className='user-icon'/> Login/Register
          </button>
        </div>

        <div className="header-icons">
          <NavLink to="/">
            <img src={homeIcon} alt="Home" className="header-home-icon" />
          </NavLink>
          <img
            src={hamburgerIcon}
            alt="Menu"
            className="header-menu-icon"
            onClick={() => setMenuOpen(true)}
          />
        </div>
      </header>

      <NavBar isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}

export default Header