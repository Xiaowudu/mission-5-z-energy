import React from 'react'
import askZina from '../assets/zina.png'
import {NavLink} from 'react-router-dom'
import './Zina.css'

const Zina = () => {
  return (
    <NavLink to="/ai/chat">
        <img src={askZina} alt="Ask Zina" className="ask-zina-fixed" />
    </NavLink>
  )
}

export default Zina
