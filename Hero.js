import React from 'react';
import './Hero.css';

function Hero() {
  return (
    <section className="hero">
      <img src="/images/rinki.jpg" alt="Rinki Bisht" className="hero-img" />
      <h1>Hi, I'm <span>Rinki Bisht</span></h1>
      <p>A Full Stack Developer | Python Programmer</p>
    </section>
  );
}

export default Hero;
