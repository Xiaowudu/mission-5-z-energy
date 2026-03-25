import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse, faBars, faUser } from '@fortawesome/free-solid-svg-icons'
import { NavLink } from 'react-router-dom'
import zLogo from '../assets/z-logo.png'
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
            <FontAwesomeIcon icon={faUser} /> Login/Register
          </button>
        </div>

        <div className="header-icons">
          <NavLink to="/">
            <FontAwesomeIcon icon={faHouse} className="header-home-icon" />
          </NavLink>
          <FontAwesomeIcon
            icon={faBars}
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