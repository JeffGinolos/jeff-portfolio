import React from 'react'
import { FaGraduationCap } from 'react-icons/fa'
import './Education.css'

const Education = () => {
  const education = [
    {
      institution: 'Mabolo Sonod College',
      degree: 'Bachelor of Science in Information Technology (BSIT)',
      period: 'Present',
      description: 'Currently pursuing my degree in Information Technology, focusing on software development, web technologies, and system design. This educational experience has been transformative, providing me with structured learning in various aspects of information technology, software development methodologies, database management, system design, and web development. The curriculum has exposed me to various programming languages, development frameworks, and industry-standard practices essential for a career in software development.',
      type: 'college'
    },
  ]

  return (
    <section id="education" className="education">
      <div className="section-header">
        <h2 className="section-title">Education</h2>
        <div className="title-underline"></div>
        <p className="section-subtitle">
          My educational journey and academic background
        </p>
      </div>
      <div className="education-timeline">
        {education.map((edu, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-marker">
              <FaGraduationCap />
            </div>
            <div className="timeline-content">
              <div className="timeline-period">{edu.period}</div>
              <h3 className="timeline-title">{edu.institution}</h3>
              <p className="timeline-degree">{edu.degree}</p>
              <p className="timeline-description">{edu.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Education