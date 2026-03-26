import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXmark, faMagnifyingGlass, faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { NavLink } from 'react-router-dom'
import home from '../assets/home-icon.png'
import profileIcon from '../assets/profile-icon.png'
import './NavBar.css'

function NavBar({ isOpen, onClose }) {
  return (
    <>
      <nav className="nav-desktop">
        <div className="nav-desktop-left">
          <NavLink to="/">
            <img src={home} alt="Home" className="nav-desktop-home" />
          </NavLink>
          <NavLink to="/stations">
            {({ isActive }) => (
              <>Find a Z station {!isActive && <FontAwesomeIcon icon={faArrowRight} />}</>
            )}
          </NavLink>
          <NavLink to="/rewards">
            {({ isActive }) => (
              <>Rewards &amp; Promotions {!isActive && <FontAwesomeIcon icon={faArrowRight} />}</>
            )}
          </NavLink>
          <NavLink to="/locations">
            {({ isActive }) => (
              <>Locations {!isActive && <FontAwesomeIcon icon={faArrowRight} />}</>
            )}
          </NavLink>
          <NavLink to="/zapp">
            {({ isActive }) => (
              <>Z App {!isActive && <FontAwesomeIcon icon={faArrowRight} />}</>
            )}
          </NavLink>
          <div className="nav-desktop-search">
            <input type="text" placeholder="search" />
            <FontAwesomeIcon icon={faMagnifyingGlass} />
          </div>
        </div>
      </nav>

      {isOpen && (
        <div className="nav-overlay" onClick={onClose}>
          <div className="nav-menu" onClick={e => e.stopPropagation()}>
            <FontAwesomeIcon icon={faXmark} className="nav-close" onClick={onClose} />
            <div className="nav-search">
              <input type="text" placeholder="search" />
              <FontAwesomeIcon icon={faMagnifyingGlass} className="nav-search-icon" />
            </div>
            <button className="nav-login">
              <img src={profileIcon} alt="Profile" className="nav-profile-icon" /> Login/Register
            </button>
            <nav className="nav-links">
              <NavLink to="/stations" onClick={onClose}>
                {({ isActive }) => (
                  <>Find a Z station {!isActive && <FontAwesomeIcon icon={faArrowRight} className="nav-arrow" />}</>
                )}
              </NavLink>
              <NavLink to="/rewards" onClick={onClose}>
                {({ isActive }) => (
                  <>Rewards &amp; Promotions {!isActive && <FontAwesomeIcon icon={faArrowRight} className="nav-arrow" />}</>
                )}
              </NavLink>
              <NavLink to="/locations" onClick={onClose}>
                {({ isActive }) => (
                  <>Locations {!isActive && <FontAwesomeIcon icon={faArrowRight} className="nav-arrow" />}</>
                )}
              </NavLink>
              <NavLink to="/zapp" onClick={onClose}>
                {({ isActive }) => (
                  <>Z App {!isActive && <FontAwesomeIcon icon={faArrowRight} className="nav-arrow" />}</>
                )}
              </NavLink>
            </nav>
            <hr className="nav-divider" />
            <nav className="nav-footer-container">
              <a href="#" onClick={onClose}>Download Z App</a>
              <a href="#" onClick={onClose}>Contact Us</a>
              <a href="#" onClick={onClose}>About Z</a>
            </nav>
          </div>
        </div>
      )}
    </>
  )
}

export default NavBar