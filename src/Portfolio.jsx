import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, ExternalLink, ChevronDown } from 'lucide-react';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalScroll) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      title: "React News App",
      date: "December 2024",
      description: "Developed a dynamic news application using React.js and the News API, allowing users to stay updated with real-time news. The app includes features like category selection and search functionality for a personalized experience.",
      tech: ["React.js", "News API", "JavaScript"]
    },
    {
      title: "Hospital Landing Page",
      date: "November 2024",
      description: "Designed and developed a responsive hospital landing page using HTML, CSS, and JavaScript. The page features a modern UI with an intuitive layout, providing essential information about services, doctors, and contact details.",
      tech: ["HTML", "CSS", "JavaScript"]
    }
  ];

  const skills = {
    technical: {
      "Programming Languages": ["JavaScript", "C++"],
      "Frontend": ["React.js", "HTML", "CSS", "Tailwind CSS"],
      "Backend": ["Node.js", "Express.js", "MongoDB"],
      "CS Fundamentals": ["OOP", "DBMS", "SQL", "DSA"]
    },
    soft: ["Teamwork", "Time Management", "Problem-Solving"]
  };

  const education = [
    {
      degree: "Bachelor of Technology - Computer Science",
      institution: "Sandip University, Madhubani",
      period: "2022-2026"
    },
    {
      degree: "Senior Secondary",
      institution: "R.R. SAH COLLEGE, RAXAUL",
      period: "2017-2019"
    }
  ];

  return (
    <div className="min-h-screen bg-white text-black font-sans">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-200 z-50">
        <div 
          className="h-full bg-black transition-all duration-300"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Navigation */}
      <nav className="fixed top-4 right-4 z-40 bg-white border-2 border-black p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex flex-col gap-3 text-sm uppercase tracking-widest font-bold">
          {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="hover:translate-x-2 transition-transform duration-300 cursor-pointer"
            >
              {item}
            </a>
          ))}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 md:px-8">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-96 h-96 border-2 border-black transform rotate-45" />
          <div className="absolute bottom-20 right-10 w-96 h-96 border-2 border-black" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border-2 border-black rounded-full" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="mb-8 overflow-hidden">
            <h1 className="text-7xl md:text-9xl font-black leading-none tracking-tighter uppercase animate-[slideUp_1s_ease-out]">
              Rahul
              <br />
              Kumar
              <br />
              Pathak
            </h1>
          </div>
          
          <div className="border-l-4 border-black pl-8 mb-12 animate-[slideLeft_1s_ease-out_0.3s_both]">
            <p className="text-2xl md:text-3xl font-bold mb-4">Full-Stack Developer</p>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl leading-relaxed">
              B.Tech CSE student specializing in MERN stack development. Creating dynamic web applications with modern technologies and responsive design.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 animate-[fadeIn_1s_ease-out_0.6s_both]">
            <a 
              href="mailto:rahulkumarpathak919928@gmail.com"
              className="bg-black text-white px-8 py-4 font-bold uppercase tracking-wider hover:bg-white hover:text-black border-2 border-black transition-all duration-300 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-4px] hover:translate-y-[-4px]"
            >
              Get in Touch
            </a>
            <a 
              href="#projects"
              className="bg-white text-black px-8 py-4 font-bold uppercase tracking-wider border-2 border-black hover:bg-black hover:text-white transition-all duration-300 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-4px] hover:translate-y-[-4px]"
            >
              View Work
            </a>
          </div>
        </div>

        <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown size={40} className="text-black" />
        </a>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-4 md:px-8 bg-black text-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-6xl md:text-8xl font-black mb-16 uppercase tracking-tighter">
            About Me
          </h2>
          
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h3 className="text-3xl font-bold mb-6 border-b-4 border-white pb-4 inline-block">Education</h3>
              <div className="space-y-8">
                {education.map((edu, index) => (
                  <div key={index} className="border-l-4 border-white pl-6 hover:pl-8 transition-all duration-300">
                    <p className="text-xl font-bold mb-2">{edu.degree}</p>
                    <p className="text-gray-300 mb-1">{edu.institution}</p>
                    <p className="text-sm text-gray-400 font-mono">{edu.period}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-3xl font-bold mb-6 border-b-4 border-white pb-4 inline-block">Certifications</h3>
              <div className="border-l-4 border-white pl-6 hover:pl-8 transition-all duration-300">
                <p className="text-xl font-bold mb-2">Decode Full Stack Web Dev 1.0</p>
                <p className="text-gray-300 mb-2">October 2024</p>
                <p className="text-gray-400 leading-relaxed">
                  Gained hands-on experience in MERN stack (MongoDB, Express.js, React.js, Node.js). 
                  Learned front-end and back-end development, including UI/UX principles and API integration.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 px-4 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-6xl md:text-8xl font-black mb-16 uppercase tracking-tighter">
            Skills
          </h2>

          <div className="mb-16">
            <h3 className="text-3xl font-bold mb-8 border-b-4 border-black pb-4 inline-block">Technical</h3>
            <div className="grid md:grid-cols-2 gap-8">
              {Object.entries(skills.technical).map(([category, items]) => (
                <div key={category} className="border-2 border-black p-6 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all duration-300 hover:translate-x-[-4px] hover:translate-y-[-4px]">
                  <h4 className="text-xl font-bold mb-4 uppercase tracking-wider">{category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span 
                        key={skill}
                        className="bg-black text-white px-4 py-2 text-sm font-bold uppercase tracking-wide"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-3xl font-bold mb-8 border-b-4 border-black pb-4 inline-block">Soft Skills</h3>
            <div className="flex flex-wrap gap-4">
              {skills.soft.map((skill) => (
                <div 
                  key={skill}
                  className="border-2 border-black px-8 py-4 text-xl font-bold hover:bg-black hover:text-white transition-all duration-300 cursor-default"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-4 md:px-8 bg-black text-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-6xl md:text-8xl font-black mb-16 uppercase tracking-tighter">
            Projects
          </h2>

          <div className="space-y-12">
            {projects.map((project, index) => (
              <div 
                key={index}
                className="border-4 border-white p-8 md:p-12 hover:shadow-[12px_12px_0px_0px_rgba(255,255,255,1)] transition-all duration-300 hover:translate-x-[-6px] hover:translate-y-[-6px] group"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
                  <h3 className="text-3xl md:text-4xl font-black mb-2 md:mb-0 group-hover:underline">
                    {project.title}
                  </h3>
                  <span className="text-sm font-mono text-gray-400">{project.date}</span>
                </div>

                <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3">
                  {project.tech.map((tech) => (
                    <span 
                      key={tech}
                      className="bg-white text-black px-4 py-2 text-sm font-bold uppercase tracking-wide"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-4 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-6xl md:text-8xl font-black mb-16 uppercase tracking-tighter">
            Let's Connect
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-2xl md:text-3xl font-bold mb-8 leading-relaxed">
                Interested in collaborating or have a project in mind? 
                <br />
                <span className="border-b-4 border-black">Get in touch!</span>
              </p>

              <div className="space-y-6">
                <a 
                  href="mailto:rahulkumarpathak919928@gmail.com"
                  className="flex items-center gap-4 text-lg hover:translate-x-4 transition-transform duration-300 group"
                >
                  <Mail className="group-hover:scale-110 transition-transform" />
                  <span className="font-mono">rahulkumarpathak919928@gmail.com</span>
                </a>

                <a 
                  href="tel:9199389984"
                  className="flex items-center gap-4 text-lg hover:translate-x-4 transition-transform duration-300 group"
                >
                  <Phone className="group-hover:scale-110 transition-transform" />
                  <span className="font-mono">+91 9199389984</span>
                </a>

                <a 
                  href="https://linkedin.com/in/rahul-kumar-pathak-b2451827b"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-lg hover:translate-x-4 transition-transform duration-300 group"
                >
                  <Linkedin className="group-hover:scale-110 transition-transform" />
                  <span className="font-mono">LinkedIn Profile</span>
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>

            <div className="border-4 border-black p-8 md:p-12 bg-black text-white">
              <h3 className="text-3xl font-bold mb-6">Currently Open To</h3>
              <ul className="space-y-4 text-lg">
                <li className="flex items-start gap-3">
                  <span className="text-2xl">▪</span>
                  <span>Full-Stack Development Opportunities</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">▪</span>
                  <span>MERN Stack Projects</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">▪</span>
                  <span>Freelance Collaborations</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">▪</span>
                  <span>Internship Positions</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12 px-4 md:px-8 border-t-4 border-white">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-xl font-bold mb-4 uppercase tracking-widest">Rahul Kumar Pathak</p>
          <p className="text-gray-400 font-mono">© 2026 · Built with React.js & Tailwind CSS</p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes slideUp {
          from {
            transform: translateY(100px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes slideLeft {
          from {
            transform: translateX(-50px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        * {
          scroll-behavior: smooth;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
        }
      `}</style>
    </div>
  );
}