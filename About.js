import React from 'react';
import { FaCode, FaLaptopCode, FaMobile, FaDatabase } from 'react-icons/fa';
import ServiceCard from './ServiceCard';

const About = () => {
  const services = [
    {
      icon: <FaCode />,
      title: 'Web Development',
      description: 'High-quality development of sites at the professional level using modern frameworks like React, Vue, and Next.js.'
    },
    {
      icon: <FaLaptopCode />,
      title: 'Front-End Design',
      description: 'Creating responsive, user-friendly interfaces with HTML, CSS, JavaScript, and modern UI/UX principles.'
    },
    {
      icon: <FaMobile />,
      title: 'Mobile Responsive',
      description: 'Building mobile-first responsive applications that work seamlessly across all devices and screen sizes.'
    },
    {
      icon: <FaDatabase />,
      title: 'Backend Development',
      description: 'Developing robust backend systems using Python, Java, SQL, and MySQL for scalable applications.'
    }
  ];

  return (
    <section className="about">
      <h2 className="section-title">About Me</h2>
      
      <div className="about-text">
        <p>
          I'm a passionate Software Developer and Front-End Engineer from Miami, Florida, currently pursuing my Bachelor's 
          in Information Technology at Florida International University. With 2+ years of experience building responsive 
          web applications, I specialize in creating intuitive, scalable solutions using modern technologies.
        </p>
        <p>
          My journey in tech combines strong technical skills in Python, JavaScript, React, and Vue with a keen eye 
          for design and user experience. I'm particularly interested in full-stack development, cloud platforms, and 
          DevSecOps practices. I thrive in collaborative environments where I can contribute to innovative projects 
          while continuously learning and growing as an engineer.
        </p>
      </div>

      <h3 className="section-subtitle">What I'm Doing</h3>

      <div className="services-grid">
        {services.map((service, index) => (
          <ServiceCard 
            key={index}
            icon={service.icon}
            title={service.title}
            description={service.description}
          />
        ))}
      </div>
    </section>
  );
};

export default About;