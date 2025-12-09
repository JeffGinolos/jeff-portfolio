import React from 'react'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import './Hero.css'

const Hero = () => {
  return (
    <section id="home" className="hero" style={{minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <h1 className="hero-title" style={{fontSize: '5rem', width: '100%', textAlign: 'center'}}>
        <span className="gradient-text">Jeff L Ginolos</span>
      </h1>
        <p style={{fontSize: '2rem', textAlign: 'center', marginTop: '1rem'}}>I'm an aspiring developer.</p>
    </section>
  )
}

export default Hero

