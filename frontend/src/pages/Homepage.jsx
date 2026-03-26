import React from 'react'
import heroImage from '../assets/z-station.jpg'
import sharetankApp from '../assets/sharetank-app.jpg'
import arrowBtn from '../assets/arrow-btn.png'
import arrowIcon from '../assets/arrow-icon.png'
import gasIcon from '../assets/gas-icon.png'
import coffeeIcon from '../assets/coffee-icon.png'
import trailerIcon from '../assets/trailer-icon.png'
import carwashIcon from '../assets/carwash-icon.png'
import './Homepage.css'

const Homepage = () => {
  return (
    <>
      <div className="hero">
        <img src={heroImage} alt="Z Energy station" className="hero-image" />
        <div className="hero-overlay">
          <h1 className="hero-title">Z is for<br />New Zealand</h1>
          <p className="hero-subtitle">Powering better journeys,<br />today and tomorrow</p>
          <button className="hero-btn">
            Find your Z
            <img src={arrowBtn} alt="Go" className="hero-btn-icon" />
          </button>
        </div>
      </div>

      <section className="most-of-z">
        <h2 className="most-of-z-title">Make the most of Z</h2>
        <h3 className="most-of-z-subtitle">What you need, made easy</h3>
        <p className="most-of-z-text">
          Moving furniture? Hangry for a pie and barista made coffee? Have a dirty car
          that needs some love? Come on in - we've got you covered.
        </p>
        <div className="services">
          <button className="service-btn">
            <img src={gasIcon} alt="LPG" className="service-icon" />
            <span>LPG SWAP'n'GO</span>
            <img src={arrowIcon} alt="Arrow" className="service-arrow" />
          </button>
          <button className="service-btn">
            <img src={coffeeIcon} alt="Coffee" className="service-icon" />
            <span>Z Coffee & Food</span>
            <img src={arrowIcon} alt="Arrow" className="service-arrow" />
          </button>
          <button className="service-btn">
            <img src={trailerIcon} alt="Trailer Hire" className="service-icon" />
            <span>Trailer Hire</span>
            <img src={arrowIcon} alt="Arrow" className="service-arrow" />
          </button>
          <button className="service-btn">
            <img src={carwashIcon} alt="Carwash" className="service-icon" />
            <span>Carwash</span>
            <img src={arrowIcon} alt="Arrow" className="service-arrow" />
          </button>
        </div>
      </section>

      <section className="cards">
        <div className="card">
          <img src={arrowIcon} alt="Arrow" className="card-arrow" />
          <p className="card-category">Rewards & Promotions</p>
          <h3 className="card-title">Z Rewards</h3>
          <p className="card-text">Save 6c per litre every time you fill up to 100 litres, plus get points on almost everything you buy and use them for treats.</p>
        </div>
        <div className="card">
          <img src={arrowIcon} alt="Arrow" className="card-arrow" />
          <p className="card-category">Z App</p>
          <h3 className="card-title">Z in the palm of your hand</h3>
          <p className="card-text">Z App lets you experience Z your way. Pay for fuel, pre-buy with Sharetank, pre-order drinks and more.</p>
        </div>
      </section>

      <section className="sharetank">
        <div className="sharetank-card">
          <img src={arrowIcon} alt="Arrow" className="card-arrow" />
          <p className="card-category">Z App</p>
          <h3 className="card-title sharetank-title">Sharetank</h3>
          <p className="card-text sharetank-text">Sign up to Sharetank, the virtual fuel tank you can fill anytime, anywhere and share up to 5 friends or whānau.</p>
        </div>
        <div className="sharetank-image">
          <img src={sharetankApp} alt="Sharetank app" />
        </div>
      </section>
    </>
  )
}

export default Homepage