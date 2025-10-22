import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Portfolio = () => {
  const projects = [
    {
      title: 'Pacific Trails Resort',
      description: 'A responsive resort website showcasing HTML, CSS, and JavaScript with modern design principles and user-friendly layouts.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      icon: '🏖️',
      github: '#',
      live: '#'
    },
    {
      title: 'Educational Website',
      description: 'Modern educational platform developed using Java, HTML, and CSS. Features interactive elements and improved user accessibility.',
      tech: ['Java', 'HTML', 'CSS'],
      icon: '🎓',
      github: '#',
      live: '#'
    },
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with React front-end and backend API integration for product management and checkout.',
      tech: ['React', 'Node.js', 'MySQL'],
      icon: '🛒',
      github: 'https://github.com/wingflames221',
      live: '#'
    },
    {
      title: 'Task Management App',
      description: 'Responsive task manager with real-time updates, user authentication, and cloud deployment on Azure.',
      tech: ['Vue.js', 'Firebase', 'Azure'],
      icon: '✅',
      github: 'https://github.com/wingflames221',
      live: '#'
    },
    {
      title: 'Weather Dashboard',
      description: 'Interactive weather application using OpenWeather API with location-based forecasts and data visualization.',
      tech: ['JavaScript', 'API', 'CSS'],
      icon: '🌤️',
      github: 'https://github.com/wingflames221',
      live: '#'
    },
    {
      title: 'Portfolio Website',
      description: 'Personal portfolio website showcasing projects and skills with modern design and smooth animations.',
      tech: ['React', 'CSS', 'JavaScript'],
      icon: '💼',
      github: 'https://github.com/wingflames221',
      live: '#'
    }
  ];

  return (
    <section className="portfolio">
      <h2 className="section-title">Portfolio</h2>
      
      <p className="portfolio-description">
        Here are some of my recent projects. Visit my{' '}
        <a href="https://github.com/wingflames221?tab=repositories" target="_blank" rel="noopener noreferrer" className="github-link">
          GitHub
        </a>
        {' '}to see more!
      </p>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-image">
              {project.icon}
            </div>
            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              
              <div className="project-tech">
                {project.tech.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>

              <div className="project-links">
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  <FaGithub /> GitHub
                </a>
                <a 
                  href={project.live} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  <FaExternalLinkAlt /> Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;