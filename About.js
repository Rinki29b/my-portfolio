import React from 'react';
import './About.css';

function About() {
  return (
    <section className="about-wrapper">
      <div className="about" id="about">
        {/* ✅ Only one image — wrapped in anchor for full view on click */}
        <a href="/images/rinkib.jpg" target="_blank" rel="noopener noreferrer">
          <img src="/images/rinkib.jpg" alt="Rinki Bisht" className="about-img" />
        </a> 

        <h2>About Me</h2>
        <p>
          I'm Rinki Bisht, currently pursuing Master of Computer Applications (MCA) from Uttarakhand Technical University. 
          I have a strong interest in Full Stack Development, Java Development, and Python programming. 
          I’ve done internships at Synapmed and YBI Foundation, and I love building real-world web projects.
        </p>
        <ul>
          <li>🎓 MCA - Uttarakhand Technical University (2023–2025)</li>
          <li>🎓 BA - Kumaon University (2020–2023)</li>
          <li>📜 Diploma in Computer Application – ITDA CALC, Tikonia, Haldwani</li>
          <li>💡 Full Stack | Java Developer | Python Enthusiast | Quick Learner</li>
        </ul>
      </div>
    </section>
  );
}

export default About;
