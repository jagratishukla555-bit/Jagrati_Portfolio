import React from 'react'
import './About.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse, faFile } from "@fortawesome/free-solid-svg-icons";

function About() {
  return (
    <div id='About-container'>
      <i className="fa-solid fa-house"> jagrati </i>
      <FontAwesomeIcon icon={faFile} />
      <p className='intro'>Hi, I'm Jagrati Shukla!</p>
      <p className='subtitle'>Final-year student with experience in App development and ABAP</p>

      <h2>Skills</h2>
      <div className='skills'>
        <p><b>Programming Language:</b> Java, C++, ABAP</p>
        <p><b>Web Technologies:</b> HTML, CSS, JavaScript, MERN Stack</p>
        <p><b>Tools & Platforms:</b> Git/GitHub, VS Code</p>
        <p><b>SAP:</b> SAP ABAP, Data Dictionary (SE11), Internal tables</p>
      </div>
    </div>
  )
}

export default About