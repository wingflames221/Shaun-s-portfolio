import React from 'react';
import { FaBriefcase, FaGraduationCap, FaCode } from 'react-icons/fa';

const Resume = () => {
  const experience = [
    {
      title: 'Front-end Developer',
      company: 'Destamus',
      period: 'February 2022 - March 2023',
      location: 'Ocoee, FL',
      description: [
        'Built and optimized web applications using HTML, CSS, JavaScript, and React to enhance user engagement',
        'Collaborated with cross-functional teams to design and implement responsive web solutions',
        'Implemented UI improvements using CSS and JavaScript, enhancing accessibility and usability'
      ]
    },
    {
      title: 'Dillard\'s Associate',
      company: 'Dillard\'s',
      period: 'June 2023 - April 2024',
      location: 'Fort Worth, TX',
      description: [
        'Utilized POS system for managing transactions and generating receipts',
        'Supported process improvements and collaborated across teams to streamline operations',
        'Strengthened attention to detail and problem-solving skills'
      ]
    }
  ];

  const education = [
    {
      degree: 'Bachelor of Science in Information Technology',
      school: 'Florida International University (FIU)',
      period: 'January 2023 - December 2025',
      location: 'Miami, FL',
      gpa: '3.2'
    },
    {
      degree: 'Associate of Science CIS Coursework',
      school: 'Southwestern College',
      period: 'August 2020 - June 2022',
      location: 'Chula Vista, CA',
      gpa: '3.3',
      project: 'Built Pacific Trails Resort website showcasing HTML, CSS, and JavaScript with responsive design'
    }
  ];

  const skills = {
    languages: ['Python', 'JavaScript', 'Java', 'SQL', 'HTML', 'CSS', 'TypeScript'],
    frameworks: ['React.js', 'Vue.js', 'Next.js', 'Node.js'],
    tools: ['Git', 'GitHub', 'VS Code', 'Azure DevOps', 'AWS'],
    databases: ['MySQL', 'MongoDB'],
    other: ['UI/UX Design', 'Responsive Design', 'CI/CD', 'DevSecOps', 'Agile']
  };

  return (
    <section className="resume">
      <h2 className="section-title">Resume</h2>

      {/* Experience */}
      <div className="timeline-section">
        <div className="timeline-header">
          <FaBriefcase className="timeline-icon" />
          <h3>Experience</h3>
        </div>
        
        {experience.map((exp, index) => (
          <div key={index} className="timeline-item">
            <h4 className="timeline-title">{exp.title} - {exp.company}</h4>
            <p className="timeline-period">{exp.period} | {exp.location}</p>
            <ul className="timeline-description">
              {exp.description.map((desc, i) => (
                <li key={i}>{desc}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Education */}
      <div className="timeline-section">
        <div className="timeline-header">
          <FaGraduationCap className="timeline-icon" />
          <h3>Education</h3>
        </div>
        
        {education.map((edu, index) => (
          <div key={index} className="timeline-item">
            <h4 className="timeline-title">{edu.degree}</h4>
            <p className="timeline-period">{edu.school}</p>
            <p className="timeline-period">{edu.period} | {edu.location}</p>
            <div className="timeline-description">
              <p>GPA: {edu.gpa}</p>
              {edu.project && <p><strong>Capstone Project:</strong> {edu.project}</p>}
            </div>
          </div>
        ))}
      </div>

      {/* Skills */}
      <div className="skills-section">
        <div className="timeline-header">
          <FaCode className="timeline-icon" />
          <h3>Technical Skills</h3>
        </div>

        <div className="skills-category">
          <h4>Programming Languages</h4>
          <div className="skills-grid">
            {skills.languages.map((skill, index) => (
              <div key={index} className="skill-item">{skill}</div>
            ))}
          </div>
        </div>

        <div className="skills-category">
          <h4>Frameworks & Libraries</h4>
          <div className="skills-grid">
            {skills.frameworks.map((skill, index) => (
              <div key={index} className="skill-item">{skill}</div>
            ))}
          </div>
        </div>

        <div className="skills-category">
          <h4>Tools & Technologies</h4>
          <div className="skills-grid">
            {skills.tools.map((skill, index) => (
              <div key={index} className="skill-item">{skill}</div>
            ))}
          </div>
        </div>

        <div className="skills-category">
          <h4>Databases</h4>
          <div className="skills-grid">
            {skills.databases.map((skill, index) => (
              <div key={index} className="skill-item">{skill}</div>
            ))}
          </div>
        </div>

        <div className="skills-category">
          <h4>Other Skills</h4>
          <div className="skills-grid">
            {skills.other.map((skill, index) => (
              <div key={index} className="skill-item">{skill}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;