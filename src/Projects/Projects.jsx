import React from 'react'
import './Projects.css'

function Projects() {
  return (
    <div id='Project-container'>

      <div className='project-card'>
        <h1>SHEcurify</h1>
        <p>
          SHEcurify is a dual-layer mobile application designed to improve women's safety by combining preventive safety measures with emergency response.
          The application recommends safer routes by analyzing factors such as community-reported unsafe zones, street lighting, historical incidents, population
          activity, and time of day. <br/>
          In case of an emergency, users can activate a one-tap SOS, share their temporary encrypted live location, and alert trusted
          contacts and nearby verified volunteers. <br/>
          The system also includes community safety reporting, volunteer network management, notifications, and an admin
          monitoring system. The application is planned as a Flutter-based mobile frontend, with a Spring Boot backend, database storage, and integrations for maps,
          GPS, notifications, and volunteer verification.
        </p>
      </div>

      <div className='project-card'>
        <h2>IT Asset Management</h2>
        <p>
          IT Asset Lifecycle Management System is an SAP ABAP-based project designed to manage organizational IT assets throughout their lifecycle—from registration and
          allocation to maintenance, tracking, and retirement. <br/>
          The system centralizes asset records and employee assignments while enabling efficient monitoring through
          structured database management and reporting.
        </p>
      </div>

      <div className='project-card'>
        <h2>Edutor (E-Learning Platform)</h2>
        <p>
          Developed a web-based platform for accessing study materials and managing personalized notes, serving as the primary
          data interface for student interactions. <br/>
          Analyzed system architecture and user interaction data to identify usability gaps and enhance platform functionality.<br/>
          Documented key features, performed comparative analysis with existing platforms, and generated structured reports on
          system performance metrics.
        </p>
      </div>

    </div>
  )
}

export default Projects