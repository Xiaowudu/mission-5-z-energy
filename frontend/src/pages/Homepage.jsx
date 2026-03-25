import React from 'react'
import heroImage from '../assets/z-station.jpg'
import './Homepage.css'

const Homepage = () => {
  return (
    <>
      <div className="hero">
        <img src={heroImage} alt="Z Energy station" className="hero-image" />
        <div className="hero-overlay" />
        </div>
    </>
  )
}

export default Homepage
