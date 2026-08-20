import React from 'react';
import './index.css';

const projects = [
  {
    id: 1,
    title: 'Gulberg Islamabad',
    description: 'A premium real estate and city development platform offering detailed property listings and project updates.',
    image: '/gulberg_islamabad.jpg',
    tags: ['Web Development', 'Real Estate', 'UI/UX'],
    link: 'http://www.gulbergislamabad.net',
    linkText: 'Visit Website'
  },
  {
    id: 2,
    title: 'We Pure Water Filter',
    description: 'E-commerce platform for high-quality water filtration systems, ensuring clean and safe drinking water.',
    image: '/pure_water.jpg',
    tags: ['E-Commerce', 'Web App', 'Health'],
    link: 'http://wepurewaterfilter.com',
    linkText: 'Visit Website'
  },
  {
    id: 3,
    title: 'Billing Sys POS',
    description: 'Advanced Point of Sale (POS) and billing system designed for efficient retail management and transaction tracking.',
    image: '/billing_sys.jpg',
    tags: ['Desktop App', 'Python', 'POS', 'Management'],
    link: 'https://github.com/Muhammad-Abubakar18/Billing-Sys-POS.git',
    linkText: 'View Source'
  },
  {
    id: 4,
    title: 'Eco Shield Mobile App',
    description: 'Smart biker companion taking data from sensors. Sends auto alerts with accident location to Rescue 1122. Features real-time weather monitoring, voice alerts, and a smart helmet touch system to attend/reject calls via swiping.',
    image: '/eco_shield.jpg',
    tags: ['IoT', 'Mobile App', 'Safety', 'Sensors'],
    link: '#',
    linkText: 'Case Study'
  }
];

const services = [
  {
    id: 1,
    title: 'Web Development',
    description: 'Fast, Responsive & SEO Friendly Websites',
    icon: '💻'
  },
  {
    id: 2,
    title: 'App Development',
    description: 'iOS & Android Apps that Perform',
    icon: '📱'
  },
  {
    id: 3,
    title: 'Custom AI Chatbots',
    description: 'Smart Conversations, Better Engagement',
    icon: '🤖'
  },
  {
    id: 4,
    title: 'AI Integration',
    description: 'Integrate AI to Automate, Optimize & Scale',
    icon: '🧠'
  },
  {
    id: 5,
    title: 'UI/UX Design',
    description: 'Beautiful Designs, Seamless Experiences',
    icon: '🎨'
  },
  {
    id: 6,
    title: 'Software Development',
    description: 'Custom Software Built for Your Business',
    icon: '⚙️'
  },
  {
    id: 7,
    title: 'Logo Designing',
    description: 'Unique Identity, Lasting Impression',
    icon: '✏️'
  }
];

function App() {
  return (
    <div className="app">
      <nav className="navbar glass">
        <div className="nav-brand">
          <img src="/logo.jpg" alt="Ariesian Tech" className="nav-logo" />
        </div>
        <div className="nav-links">
          <a href="#home" className="nav-link">Home</a>
          <a href="#services" className="nav-link">Services</a>
          <a href="#projects" className="nav-link">Projects</a>
          <a href="#contact" className="nav-link">Contact</a>
        </div>
      </nav>

      <main>
        <section id="home" className="hero">
          <img src="/banner.jpg" alt="Ariesian Tech Banner" className="hero-bg" />
          <div className="hero-content">
            <span className="badge">SECP Registered Company</span>
            <h1 className="hero-title">
              We Build <span className="text-gradient">Digital Solutions</span>
            </h1>
            <p className="hero-subtitle">
              That Help Your Business Grow, Scale & Stand Out. We turn ideas into powerful digital products that deliver real results.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">View Our Work</a>
              <a href="#contact" className="btn btn-outline">Contact Us</a>
            </div>
          </div>
        </section>

        <section id="services" className="services">
          <div className="section-header">
            <h2 className="section-title">Our <span className="text-gradient">Services</span></h2>
            <p className="section-subtitle">
              Turning Ideas Into Impact with comprehensive digital services.
            </p>
          </div>
          
          <div className="services-grid">
            {services.map(service => (
              <div key={service.id} className="service-card glass-card">
                <div className="service-icon">{service.icon}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="projects">
          <div className="section-header">
            <h2 className="section-title">Featured <span className="text-gradient">Projects</span></h2>
            <p className="section-subtitle">
              Discover our latest innovations ranging from real estate platforms to cutting-edge IoT safety apps.
            </p>
          </div>
          
          <div className="projects-grid">
            {projects.map(project => (
              <div key={project.id} className="project-card glass-card">
                <div className="project-img-wrapper">
                  <img src={project.image} alt={project.title} className="project-img" />
                </div>
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <div className="project-tags">
                    {project.tags.map(tag => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                  <p className="project-desc">{project.description}</p>
                  <a href={project.link} target="_blank" rel="noreferrer" className="btn btn-outline">
                    {project.linkText}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="section-header">
            <h2 className="section-title">Get in <span className="text-gradient">Touch</span></h2>
            <p className="section-subtitle">Reach out to us on our social platforms or via WhatsApp.</p>
          </div>
          <div className="contact-info glass-card">
            <div className="contact-item">
              <strong>WhatsApp / Contact:</strong> <a href="tel:03369582175">03369582175</a>
            </div>
            <div className="contact-item">
              <strong>Instagram:</strong> <a href="https://instagram.com/Ariesian_Tech" target="_blank" rel="noreferrer">Ariesian_Tech Official</a>
            </div>
            <div className="contact-item">
              <strong>Facebook:</strong> <a href="https://facebook.com/AriesianTech" target="_blank" rel="noreferrer">Ariesian Tech Pvt Ltd</a>
            </div>
            <div className="contact-item">
              <strong>LinkedIn:</strong> <a href="https://linkedin.com/company/AriesianTech" target="_blank" rel="noreferrer">Ariesian Tech Pvt Ltd</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer glass">
        <div className="footer-content">
          <h3>Ariesian Tech Pvt Ltd</h3>
          <p>Registered with SECP</p>
          <p style={{ marginTop: '1rem', fontSize: '0.875rem' }}>© {new Date().getFullYear()} Ariesian Tech. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
