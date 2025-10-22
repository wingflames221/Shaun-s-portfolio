import React from 'react';
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin, FaMapMarkerAlt } from 'react-icons/fa';
import '../Sidebar.css';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-content">
        {/* Avatar */}
        <div className="avatar-box">
          <div className="avatar">
            {/* Add your photo in src/assets/avatar.jpg */}
            <div className="avatar-placeholder">SA</div>
          </div>
        </div>

        {/* Name and Title */}
        <div className="info-content">
          <h1 className="name">Shaun Amoah</h1>
          <p className="title">Software Developer</p>
        </div>

        {/* Contact Info */}
        <div className="contacts">
          <div className="contact-item">
            <FaEnvelope className="contact-icon" />
            <div className="contact-info">
              <p className="contact-title">EMAIL</p>
              <a href="mailto:shaunamoah101@gmail.com" className="contact-link">
                shaunamoah101@gmail.com
              </a>
            </div>
          </div>

          <div className="contact-item">
            <FaPhone className="contact-icon" />
            <div className="contact-info">
              <p className="contact-title">PHONE</p>
              <a href="tel:+16892809190" className="contact-link">
                +1 (689) 280-9190
              </a>
            </div>
          </div>

          <div className="contact-item">
            <FaMapMarkerAlt className="contact-icon" />
            <div className="contact-info">
              <p className="contact-title">LOCATION</p>
              <address className="contact-link">Miami, Florida, USA</address>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="social-links">
          <a 
            href="https://github.com/wingflames221" 
            target="_blank" 
            rel="noopener noreferrer"
            className="social-link"
          >
            <FaGithub />
          </a>
          <a 
            href="https://www.linkedin.com/in/shaunamoah" 
            target="_blank" 
            rel="noopener noreferrer"
            className="social-link"
          >
            <FaLinkedin />
          </a>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;