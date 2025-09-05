import React from 'react';
import './Internships.css';

function Internships() {
  const internships = [
    {
      title: "Full Stack Web Development Intern",
      company: "Synapmed",
      duration: "Jun 2024 - Aug 2024",
      description: "Developed frontend using React.js and backend APIs with Node.js & Express.",
      imageUrl: "/internships/synapmed.jpg",
      link: null
    },
    {
      title: "Python Programming Intern",
      company: "YBI Foundation",
      duration: "2 week",
      description: "Built automation scripts, unit tests, and handled data analysis using Python.",
      imageUrl: "/internships/ybi_foundation.jpg",
      link: null
    }
  ];

  return (
    <section id="internships" className="internships-section">
      <h2>Internships</h2>
      <div className="internships-container">
        {internships.map((intern, index) => (
          <div key={index} className="internship-card">
            {intern.imageUrl ? (
              <img
                src={intern.imageUrl}
                alt={intern.title}
                className="internship-image"
              />
            ) : (
              <div className="internship-placeholder">No Image</div>
            )}
            <div className="internship-info">
              <h3>{intern.title}</h3>
              <p><strong>Company:</strong> {intern.company}</p>
              <p><strong>Duration:</strong> {intern.duration}</p>
              <p>{intern.description}</p>
              {intern.link && (
                <a href={intern.link} target="_blank" rel="noopener noreferrer">View Details</a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Internships;
