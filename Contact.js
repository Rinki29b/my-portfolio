import React from 'react';
import './Contact.css';

function Contact() {
  return (
    <section className="contact" id="contact">  {/* ✅ id added */}
      <h2>Contact Me</h2>
      <p>Feel free to reach out to me!</p>
      <ul>
        <li>📧 Email: <a href="mailto:rinki2003bisht@gmail.com">rinki2003bisht@gmail.com</a></li>
        <li>🔗 LinkedIn: <a href="https://www.linkedin.com/in/rinki-bisht-296642310" target="_blank" rel="noopener noreferrer">linkedin.com/in/rinki-bisht-296642310</a></li>
        <li>📱 Mobile: +91 8937-822578</li>
      </ul>
    </section>
  );
}

export default Contact;
