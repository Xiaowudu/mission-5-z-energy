import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse, faBars } from '@fortawesome/free-solid-svg-icons'
import zLogo from '../assets/z-logo.png'
import NavBar from './NavBar'
import './Header.css'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="header">
      <img src={zLogo} alt="Z Energy" className="header-logo" />
      <div className="header-icons">
        <FontAwesomeIcon icon={faHouse} className="header-home-icon" />
        <FontAwesomeIcon 
          icon={faBars} 
          className="header-menu-icon"
          onClick={() => setMenuOpen(true)}
        />
      </div>
      <NavBar isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  )
}

export default Header