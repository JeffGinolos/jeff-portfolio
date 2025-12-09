import React from 'react'
import './Skills.css'

const Skills = () => {
  const skills = [
    { 
      name: 'HTML', 
      level: 'Advanced',
      description: 'Semantic HTML5, responsive markup, and accessibility standards. Building structured and meaningful web content.'
    },
    { 
      name: 'CSS', 
      level: 'Advanced',
      description: 'Modern CSS3, Flexbox, Grid, animations, and responsive design. Creating beautiful and responsive user interfaces.'
    },
    { 
      name: 'JavaScript', 
      level: 'Advanced',
      description: 'ES6+, DOM manipulation, event handling, and async programming. Building interactive and dynamic web applications.'
    },
  ]

  return (
    <section id="skills" className="skills">
      <div className="section-header">
        <h2 className="section-title">Skills & Technologies</h2>
        <div className="title-underline"></div>
        <p className="section-subtitle">
          Core technologies I specialize in
        </p>
      </div>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div key={index} className="skill-card">
            <h3 className="skill-name">{skill.name}</h3>
            <div className="skill-level">
              <span className="level-badge">{skill.level}</span>
            </div>
            <p className="skill-description">{skill.description}</p>
            <div className="skill-bar">
              <div className="skill-progress" style={{ width: '85%' }}></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills

