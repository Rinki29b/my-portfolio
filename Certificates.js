import React from 'react';
import './Certificates.css';

function Certificates() {
  const certificates = [
    {
      title: "Diploma in Computer Application",
      issuer: "ITDA CALC, Tikonia, Haldwani",
      date: "2023",
      imageUrl: "/certificates/diploma.jpg",
      link: null
    },
    {
      title: "Java Programming Certificate",
      issuer: "Simplilearn",
      date: "2024",
      imageUrl: "/certificates/java_programming.jpg",
      link: null
    },
    {
      title: "Java Spring Framework Certificate",
      issuer: "Simplilearn",
      date: "2024",
      imageUrl: "/certificates/java_spring.jpg",
      link: null
    },
    {
      title: "Java Servlet Certificate",
      issuer: "Simplilearn",
      date: "2024",
      imageUrl: "/certificates/java_servlet.jpg",
      link: null
    }
  ];

  return (
    <section id="certificates" className="certificates-section">
      <h2>Certificates</h2>
      <div className="certificates-container">
        {certificates.map((cert, index) => (
          <div key={index} className="certificate-card">
            {cert.imageUrl ? (
              <img
                src={cert.imageUrl}
                alt={cert.title}
                className="certificate-image"
              />
            ) : (
              <div className="certificate-placeholder">No Image</div>
            )}
            <div className="certificate-info">
              <h3>{cert.title}</h3>
              <p><strong>Issuer:</strong> {cert.issuer}</p>
              <p><strong>Date:</strong> {cert.date}</p>
              {cert.link && (
                <a href={cert.link} target="_blank" rel="noopener noreferrer">View Certificate</a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certificates;
