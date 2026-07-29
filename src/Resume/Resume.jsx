import React from 'react'
import './Resume.css'

function Resume() {
  return (
    <div id='Resume-container'>
      <p className='resume-text'>Upload your resume</p>
      <label className='upload-btn'>
        Choose File
        <input type='file' accept='.pdf,.doc,.docx' hidden />
      </label>
    </div>
  )
}

export default Resume