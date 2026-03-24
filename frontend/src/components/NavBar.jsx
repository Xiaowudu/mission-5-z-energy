import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXmark, faMagnifyingGlass, faArrowRight, faUser } from '@fortawesome/free-solid-svg-icons'
import { NavLink } from 'react-router-dom'
import './NavBar.css'

function NavBar({ isOpen, onClose }) {
  if (!isOpen) return null

  return (
    <div className="nav-overlay" onClick={onClose}>
      <div className="nav-menu" onClick={e => e.stopPropagation()}>
        <FontAwesomeIcon icon={faXmark} className="nav-close" onClick={onClose} />
        <div className="nav-search">
          <input type="text" placeholder="search" />
          <FontAwesomeIcon icon={faMagnifyingGlass} className="nav-search-icon" />
        </div>
        <button className="nav-login">
          <FontAwesomeIcon icon={faUser} /> Login/Register
        </button>
        <nav className="nav-links">
          <NavLink to="/stations">Find a Z station <FontAwesomeIcon icon={faArrowRight} className="nav-arrow" /></NavLink>
          <NavLink to="/rewards">Rewards & Promotions <FontAwesomeIcon icon={faArrowRight} className="nav-arrow" /></NavLink>
          <NavLink to="/zapp">Z App <FontAwesomeIcon icon={faArrowRight} className="nav-arrow" /></NavLink>
          <NavLink to="/locations">Locations <FontAwesomeIcon icon={faArrowRight} className="nav-arrow" /></NavLink>
        </nav>
        <hr className="nav-divider" />
        <nav className="nav-footer-container">
          <a href="#">Download Z App</a>
          <a href="#">Contact Us</a>
          <a href="#">About Z</a>
          </nav>
      </div>
    </div>
  )
}

export default NavBar