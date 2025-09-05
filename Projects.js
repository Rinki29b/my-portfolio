import React from 'react';
import './Projects.css';

function Projects() {
  return (
    <section className="projects" id="projects"> {/* ✅ id added here */}
      <h2>My Projects</h2>
      <div className="project-list">

        <div className="project-card">
          <h3>🧠 Skin Disease Diagnosis</h3>
          <p>Used CNN with TensorFlow and Keras to classify skin diseases from images. Focused on data preprocessing, model tuning, and high accuracy.</p>
          <span>Python | TensorFlow | Keras</span>
        </div>

        <div className="project-card">
          <h3>💬 LAN Chat App</h3>
          <p>Built a real-time chat app using Java socket programming and multithreading for direct LAN communication.</p>
          <span>Java | Sockets | Threads</span>
        </div>

        <div className="project-card">
          <h3>☕ Coffee Cafe Website</h3>
          <p>A responsive website for a coffee cafe made with HTML, CSS, and JavaScript. Clean design with mobile compatibility.</p>
          <span>HTML | CSS | JavaScript</span>
        </div>

      </div>
    </section>
  );
}

export default Projects;
