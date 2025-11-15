import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-page">
      <div className="contact-hero">
        <h1>CONTACT US</h1>
      </div>

      <section className="contact-content">
        <div className="contact-image">
          <img
            src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1600&auto=format&fit=crop"
            alt="Workspace"
          />
        </div>
        <div className="contact-details">
          <div className="block">
            <h3>OUR STORE</h3>
            <p>54770 Wilms Station</p>
            <p>Suite 350, Washington, USA</p>
            <p>Tel: +1 234 5555 432</p>
            <p>Email: support@example.com</p>
          </div>

          <div className="block">
            <h3>CAREERS AT NOVAWEAR</h3>
            <p>Learn more about our teams and job openings.</p>
            <button className="btn">Explore Jobs</button>
          </div>
        </div>
      </section>

      <section className="subscribe">
        <h2>Subscribe now & get 20% off</h2>
        <p>Join our newsletter to get updates on new collections and sales.</p>
        <form className="subscribe-form" onSubmit={(e)=>e.preventDefault()}>
          <input type="email" placeholder="Enter your email id" required />
          <button className="btn" type="submit">SUBSCRIBE</button>
        </form>
      </section>

      <footer className="site-footer">
        <div className="footer-brand">
          <h3>NovaWear.</h3>
          <p>
            Lorem ipsum is simply dummy text of the printing and typesetting industry.
          </p>
        </div>
        <div className="footer-col">
          <h4>COMPANY</h4>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>GET IN TOUCH</h4>
          <ul>
            <li>+1-262-565-7890</li>
            <li>greatstackdev@gmail.com</li>
          </ul>
        </div>
      </footer>

      <div className="copyright">Copyright 2025 © GreatStack.dev - All Rights Reserved.</div>
    </div>
  );
};

export default Contact;
