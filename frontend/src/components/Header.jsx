import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse, faBars } from '@fortawesome/free-solid-svg-icons'
import zLogo from '../assets/z-logo.png'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <img src={zLogo} alt="Z Energy" className="header-logo" />
      <div className="header-icons">
        <FontAwesomeIcon icon={faHouse} className="header-home-icon" />
        <FontAwesomeIcon icon={faBars} className="header-menu-icon" />
      </div>
    </header>
  )   
}

export default Header