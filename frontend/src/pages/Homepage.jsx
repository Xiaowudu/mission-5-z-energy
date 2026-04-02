import React from 'react'
import { useNavigate } from 'react-router-dom'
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
const navigate = useNavigate()

  return (
    <main>
      <section className="hero" aria-label="Z Energy hero banner">
        <img src={heroImage} alt="Z Energy service station at night" className="hero-image" />
        <div className="hero-overlay">
          <h1 className="hero-title">Z is for<br />New Zealand</h1>
          <p className="hero-subtitle">Powering better journeys,<br />today and tomorrow</p>
          <button className="hero-btn" aria-label="Find your nearest Z station" onClick={() => navigate('/search')}>
            Find your Z
            <img src={arrowBtn} alt="" aria-hidden="true" className="hero-btn-icon" />
          </button>
        </div>
      </section>

      <section className="most-of-z" aria-label="Z Energy services">
        <h3 className="most-of-z-subtitle">What you need, made easy</h3>
        <p className="most-of-z-text">
          Moving furniture? Hangry for a pie and barista made coffee? Have a dirty car
          that needs some love? Come on in - we've got you covered.
        </p>
        <div className="services" role="list">
          <button className="service-btn-home" role="listitem" aria-label="LPG SWAP and GO service">
            <img src={gasIcon} alt="" aria-hidden="true" className="service-icon" />
            <span>LPG SWAP'n'GO</span>
            <img src={arrowIcon} alt="" aria-hidden="true" className="service-arrow" />
          </button>
          <button className="service-btn-home" role="listitem" aria-label="Z Coffee and Food service">
            <img src={coffeeIcon} alt="" aria-hidden="true" className="service-icon" />
            <span>Z Coffee & Food</span>
            <img src={arrowIcon} alt="" aria-hidden="true" className="service-arrow" />
          </button>
          <button className="service-btn-home" role="listitem" aria-label="Trailer Hire service">
            <img src={trailerIcon} alt="" aria-hidden="true" className="service-icon" />
            <span>Trailer Hire</span>
            <img src={arrowIcon} alt="" aria-hidden="true" className="service-arrow" />
          </button>
          <button className="service-btn-home" role="listitem" aria-label="Carwash service">
            <img src={carwashIcon} alt="" aria-hidden="true" className="service-icon" />
            <span>Carwash</span>
            <img src={arrowIcon} alt="" aria-hidden="true" className="service-arrow" />
          </button>
        </div>
        <h2 className="most-of-z-title">Make the most of Z</h2>
      </section>

      <section className="cards" aria-label="Z Energy rewards and app">
        <article className="card" tabIndex="0" aria-label="Z Rewards - Rewards and Promotions">
          <img src={arrowIcon} alt="" aria-hidden="true" className="card-arrow" />
          <p className="card-category">Rewards & Promotions</p>
          <h3 className="card-title">Z Rewards</h3>
          <p className="card-text">Save 6c per litre every time you fill up to 100 litres, plus get points on almost everything you buy and use them for treats.</p>
        </article>
        <article className="card" tabIndex="0" aria-label="Z App - Z in the palm of your hand">
          <img src={arrowIcon} alt="" aria-hidden="true" className="card-arrow" />
          <p className="card-category">Z App</p>
          <h3 className="card-title">Z in the palm of your hand</h3>
          <p className="card-text">Z App lets you experience Z your way. Pay for fuel, pre-buy with Sharetank, pre-order drinks and more.</p>
        </article>
      </section>

      <section className="sharetank" aria-label="Sharetank virtual fuel tank">
        <article className="sharetank-card" tabIndex="0" aria-label="Sharetank - Z App feature">
          <img src={arrowIcon} alt="" aria-hidden="true" className="card-arrow" />
          <p className="card-category">Z App</p>
          <h3 className="card-title sharetank-title">Sharetank</h3>
          <p className="card-text sharetank-text">Sign up to Sharetank, the virtual fuel tank you can fill anytime, anywhere and share up to 5 friends or whānau.</p>
        </article>
        <div className="sharetank-image">
          <img src={sharetankApp} alt="Person using the Z Sharetank app on their phone at a Z station" />
        </div>
      </section>
    </main>
  )
}

export default Homepage