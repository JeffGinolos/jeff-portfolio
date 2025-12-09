import React from 'react'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import './Projects.css'

const Projects = () => {
  const projects = [
    {
      title: 'Portfolio Website',
      description: 'A responsive personal portfolio website showcasing my work and skills. Built entirely with HTML, CSS, and JavaScript to demonstrate proficiency with core web technologies. Features smooth scrolling, dynamic navigation, and interactive components. The site is fully responsive and works seamlessly across all device sizes.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      github: '#',
      live: '#',
      image: '💼'
    },
    {
      title: 'Todo Application',
      description: 'A simple yet functional todo list application built with vanilla JavaScript. Users can add, delete, and mark tasks as complete. Data is persisted using browser localStorage for a seamless experience across sessions. Great example of DOM manipulation and event handling with pure JavaScript.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      github: '#',
      live: '#',
      image: '✅'
    },
    {
      title: 'Weather Dashboard',
      description: 'An interactive weather dashboard that displays current weather conditions and forecasts. Built using HTML for structure, CSS for styling, and JavaScript for fetching data from a weather API. Features location search, real-time updates, and a clean, intuitive user interface.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      github: '#',
      live: '#',
      image: '🌤️'
    },
    {
      title: 'Calculator App',
      description: 'A fully functional calculator application with a clean interface. Demonstrates JavaScript mathematical operations, event handling, and DOM manipulation. Features basic operations including addition, subtraction, multiplication, and division with error handling.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      github: '#',
      live: '#',
      image: '🧮'
    },
  ]

  return (
    <section id="projects" className="projects">
      <div className="section-header">
        <h2 className="section-title">My Projects</h2>
        <div className="title-underline"></div>
        <p className="section-subtitle">
          Some of the projects I've worked on during my studies
        </p>
      </div>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-image">
              <div className="project-emoji">{project.image}</div>
            </div>
            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                {project.tech.map((tech, techIndex) => (
                  <span key={techIndex} className="tech-tag">{tech}</span>
                ))}
              </div>
              <div className="project-links">
                {project.github !== '#' && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    <FaGithub /> Code
                  </a>
                )}
                {project.live !== '#' && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects

