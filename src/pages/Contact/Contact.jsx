import React from 'react';
import './Contact.css';

export default function Contact() {
  return (
    <section className="contact-page">
      <div className="container">
        
        <div className="contact-header">
          <h2 className="text-uppercase">CONTACT SECTION</h2>
          <div className="star-divider dark">
            <div className="line"></div>
            <i className="fa-solid fa-star"></i>
            <div className="line"></div>
          </div>
        </div>

        <form className="contact-form">
          <div className="input-group">
            <input type="text" placeholder="userName" name="userName" id="userName" />
          </div>
          
          <div className="input-group">
            <input type="number" placeholder="userAge" name="userAge" id="userAge" />
          </div>

          <div className="input-group">
            <input type="email" placeholder="userEmail" name="userEmail" id="userEmail" />
          </div>

          <div className="input-group">
            <input type="password" placeholder="userPassword" name="userPassword" id="userPassword" />
          </div>

          <button type="submit" className="btn-send">
            send Message
          </button>
        </form>

      </div>
    </section>
  );
}