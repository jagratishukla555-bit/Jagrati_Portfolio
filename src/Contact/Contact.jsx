import React from 'react'
// import { Mail, Linkedin, Github, Phone } from 'lucide-react'
import './Contact.css'

function Contact() {
  return (
    <div id='Contact-container'>
      <h1>Get In Touch</h1>
      <p className='contact-subtitle'>Feel free to reach out — I'd love to hear from you!</p>

      <div className='contact-list'>
        <a href='mailto:jagratisukla555@gmail.com' className='contact-item'>
          <Mail size={20} />
          <span>jagratisukla555@gmail.com</span>
        </a>

        <a href='https://www.linkedin.com/in/jagrati-s-b42b2b240' target='_blank' rel='noopener noreferrer' className='contact-item'>
          <Linkedin size={20} />
          <span>linkedin.com/in/jagrati-s-b42b2b240</span>
        </a>

        <a href='https://github.com/jagratishukla555-bit' target='_blank' rel='noopener noreferrer' className='contact-item'>
          <Github size={20} />
          <span>github.com/jagratishukla555-bit</span>
        </a>

        <a href='tel:+918796142716' className='contact-item'>
          <Phone size={20} />
          <span>+91 87961 42716</span>
        </a>
      </div>
    </div>
  )
}

export default Contact