import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Github, Linkedin, Mail, Phone, MapPin, Calendar, ExternalLink, Download } from 'lucide-react';
import SpaceBackground from '@/components/SpaceBackground';

export default function Index() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'education', 'skills', 'experience', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollPosition >= element.offsetTop) {
          setActiveSection(section);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const skills = {
    languages: ['Java', 'Python', 'JavaScript', 'SQL', 'C/C++'],
    frontend: ['ReactJS', 'Redux', 'ES6+', 'Bootstrap', 'jQuery'],
    backend: ['ExpressJS', 'Spring Boot', 'Spring MVC', 'Node.js'],
    databases: ['MySQL', 'MongoDB', 'Redis'],
    tools: ['Docker', '3-D Modeling']
  };

  const education = [
    {
      institution: 'Birla Institute of Technology Mesra, India',
      degree: 'Information Technology',
      duration: '2020 - 2024',
      grade: 'CGPA: 8.86'
    },
    {
      institution: 'Career Point World School, Bilaspur',
      degree: 'AISSCE (Class XII)',
      duration: '2019 - 2020',
      grade: 'Aggregate: 84%'
    },
    {
      institution: 'HGM JBEM School, Janjgir',
      degree: 'AISSE (Class X)',
      duration: '2017 - 2018',
      grade: 'Aggregate: 89.6%'
    }
  ];

  const experience = [
    {
      company: 'Cyfuture India Private Limited',
      position: 'Associate Software Developer',
      duration: '07/2024 - Current',
      achievements: [
        'Designed and developed a comprehensive Content Management System (CMS) for CSPDCL, featuring multi-role login functionality tailored to diverse user privileges, enhancing operational efficiency and security',
        'Implemented multithreading to optimize the performance of the CRM system for Canara Bank, significantly reducing file transfer protocol (FTP) processing time',
        'Developed a CRM for RDWSD with multi-user roles, approval hierarchy, and precise water quality calculations, enhancing workflow efficiency'
      ]
    },
    {
      company: 'Art Park, Indian Institute of Science, Bangalore',
      position: 'Software Developer Intern',
      duration: '01/2024 - 05/2024',
      achievements: [
        'Designed and developed a user interface (UI) for controlling, manipulating, and monitoring a Quadruped robot',
        'Setting up connection between Frontend, Middleware for robot teleoperation',
        'Established seamless integration between the front-end interface and middleware to enable efficient teleoperation of the robot'
      ]
    },
    {
      company: 'Space Applications Centre, Indian Space Research Organization',
      position: 'Research Intern',
      duration: '05/2023 - 07/2023',
      achievements: [
        'Developed a detailed and intricate 3D visualization of Planet Venus and its satellite, Venus Climate Orbiter',
        'Simulated the rotation and revolution of Earth and Venus using Python, providing accurate planetary motion models',
        'Created a 3D Cartesian visualization of the Akatsuki satellite, showcasing its units, modules, and components with precise detailing'
      ]
    }
  ];

  const projects = [
    {
      title: '3-D Visualization of Akatsuki Satellite around Venus and Its Orbit',
      date: '07/2023',
      description: 'Model developed and written using Python, to analyze the motion, revolution and time-period of Venus Climate Orbiter- "Akatsuki".',
      achievements: [
        'Developed rotational and revolutional visualizations of Venus, Earth, and the Akatsuki satellite for detailed planetary modeling',
        'Conducted a comprehensive study of various components of climate-orbiting satellites to understand their functionality and design',
        'Built the models entirely using Python, leveraging external libraries such as vpython, turtle, and time',
        'Designed an additional model illustrating the satellite\'s signal transmission process to Earth'
      ],
      tech: ['Python', 'vpython', '3D Modeling'],
      github: 'https://github.com/Tan-mayy'
    },
    {
      title: 'Fooder: Food Delivery Website',
      date: '08/2023',
      description: 'Competent web-application using Mongo, React, Express and Node for online food ordering service with attractive interface, resilient and reliable functionalities and encryption on the backend.',
      achievements: [
        'Created a user-friendly and visually appealing interface with CSS, Bootstrap, and React for an enhanced customer experience',
        'Implemented secure and efficient data management with encryption algorithms to ensure password safety and backend reliability',
        'Built a dynamic, single-page application optimized for performance using react-router-dom'
      ],
      tech: ['React.js', 'Node.js', 'MongoDB', 'Express', 'Bootstrap'],
      github: 'https://github.com/Tan-mayy/Food-Delivery-Website'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 relative overflow-hidden">
      {/* Space Background with Falling Stars */}
      <SpaceBackground />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-lg border-b border-blue-500/20 shadow-2xl">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold text-white space-text">The Personal Chronicle</h1>
            <div className="hidden md:flex space-x-6">
              {[
                { id: 'hero', label: 'Home' },
                { id: 'education', label: 'Education' },
                { id: 'skills', label: 'Skills' },
                { id: 'experience', label: 'Experience' },
                { id: 'projects', label: 'Projects' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3 py-2 rounded-md transition-colors text-white space-text ${
                    activeSection === item.id
                      ? 'bg-blue-600/80 text-white backdrop-blur-sm'
                      : 'hover:bg-blue-500/30 hover:backdrop-blur-sm'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="pt-24 pb-16 px-4">
        <div className="container mx-auto text-center">
          <div className="mb-8 animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-bounce-subtle" style={{
  background: 'linear-gradient(45deg, rgb(255, 255, 255), rgb(15, 0, 37), rgb(139, 92, 246))',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  textShadow: '0px 0px 30px rgb(37, 26, 26, 0.9), 0px 0px 60px rgba(59, 130, 246, 0.8)',
  filter: 'drop-shadow(0px 0px 20px rgba(255, 255, 255, 0.8))'
}}>
              Tanmay Shrivastav
            </h1>
            <p className="text-xl md:text-2xl text-white mb-6 space-text always-visible" style={{
              textShadow: '0 0 20px rgba(255, 255, 255, 0.9), 0 0 40px rgba(59, 130, 246, 0.8)',
              opacity: '1 !important',
              visibility: 'visible !important',
              display: 'block !important'
            }}>
              Software Developer & Tech Enthusiast
            </p>
            <p className="text-lg max-w-2xl mx-auto mb-8 text-white animate-fade-in space-text" style={{
              textShadow: '0 0 15px rgba(255, 255, 255, 0.6), 0 0 30px rgba(59, 130, 246, 0.4)'
            }}>
              Passionate software developer with expertise in full-stack development,
              3D visualization, and innovative problem-solving. Currently working as an
              Associate Software Developer at Cyfuture India.
            </p>
          </div>

          <div className="flex justify-center items-center gap-8 mb-8">
            {/* Phone Icon */}
            <button
              onClick={() => window.open('tel:+916263225674', '_self')}
              className="group p-4 rounded-full bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm border border-blue-400/30 hover:border-blue-400 transition-all duration-300 hover:scale-110 hover:rotate-12"
              title="Call +91-6263225674"
            >
              <Phone className="h-6 w-6 text-white group-hover:text-blue-300 transition-colors" />
            </button>

            {/* Email Icon */}
            <button
              onClick={() => window.open('mailto:tanushrivstav@gmail.com', '_self')}
              className="group p-4 rounded-full bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm border border-purple-400/30 hover:border-purple-400 transition-all duration-300 hover:scale-110 hover:rotate-12"
              title="Email tanushrivstav@gmail.com"
            >
              <Mail className="h-6 w-6 text-white group-hover:text-purple-300 transition-colors" />
            </button>

            {/* LinkedIn Icon */}
            <button
              onClick={() => window.open('https://www.linkedin.com/in/tanmay-shrivastav-158144216', '_blank')}
              className="group p-4 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-sm border border-cyan-400/30 hover:border-cyan-400 transition-all duration-300 hover:scale-110 hover:rotate-12"
              title="LinkedIn Profile"
            >
              <Linkedin className="h-6 w-6 text-white group-hover:text-cyan-300 transition-colors" />
            </button>

            {/* GitHub Icon */}
            <button
              onClick={() => window.open('https://github.com/Tan-mayy', '_blank')}
              className="group p-4 rounded-full bg-gradient-to-r from-gray-600/20 to-slate-600/20 backdrop-blur-sm border border-gray-400/30 hover:border-gray-400 transition-all duration-300 hover:scale-110 hover:rotate-12"
              title="GitHub Profile"
            >
              <Github className="h-6 w-6 text-white group-hover:text-gray-300 transition-colors" />
            </button>
          </div>

          <div className="text-center text-sm text-blue-200 space-text">
            <p>Connect with me through any platform above</p>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-16 px-4 bg-slate-900/30 backdrop-blur-sm">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-white space-text constellation">Education</h2>
          <div className="max-w-4xl mx-auto space-y-6">
            {education.map((edu, index) => (
              <Card key={index} className="space-card">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg text-white space-text">{edu.institution}</CardTitle>
                      <CardDescription className="text-base text-blue-200">{edu.degree}</CardDescription>
                    </div>
                    <div className="text-right">
                      <Badge variant="secondary">{edu.duration}</Badge>
                      <p className="text-sm font-semibold mt-1 text-green-300">{edu.grade}</p>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-white space-text constellation">Technical Skills</h2>
          <div className="max-w-4xl mx-auto grid gap-8 md:grid-cols-2">
            {Object.entries(skills).map(([category, skillList]) => (
              <Card key={category} className="space-card">
                <CardHeader>
                  <CardTitle className="capitalize text-white space-text">
                    {category.replace(/([A-Z])/g, ' $1').trim()}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {skillList.map((skill) => (
                      <Badge key={skill} variant="outline" className="skills-badge text-white border-blue-400/50 hover:bg-blue-600/80 hover:text-blue-300 hover:border-blue-300 transition-all duration-300 backdrop-blur-sm">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-16 px-4 bg-slate-900/30 backdrop-blur-sm">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-white space-text constellation">Work Experience</h2>
          <div className="max-w-4xl mx-auto space-y-8">
            {experience.map((exp, index) => (
              <Card key={index} className="space-card">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl text-white space-text">{exp.position}</CardTitle>
                      <CardDescription className="text-lg font-medium text-blue-300">
                        {exp.company}
                      </CardDescription>
                    </div>
                    <Badge variant="secondary">{exp.duration}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx} className="text-sm text-gray-300 flex items-start">
                        <span className="mr-2 mt-2 h-1.5 w-1.5 rounded-full bg-blue-400 flex-shrink-0"></span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-white space-text constellation">Projects</h2>
          <div className="max-w-4xl mx-auto grid gap-8 md:grid-cols-1">
            {projects.map((project, index) => (
              <Card key={index} className="space-card">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <CardTitle className="text-xl text-white space-text">{project.title}</CardTitle>
                      <CardDescription className="mt-2 text-blue-200">{project.description}</CardDescription>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary">{project.date}</Badge>
                      <button
                        onClick={() => window.open(project.github, '_blank')}
                        className="p-2 rounded-full bg-gradient-to-r from-gray-600/20 to-slate-600/20 backdrop-blur-sm border border-gray-400/30 hover:border-gray-400 transition-all duration-300 hover:scale-110 group"
                        title="View on GitHub"
                      >
                        <Github className="h-4 w-4 text-white group-hover:text-gray-300 transition-colors" />
                      </button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-4">
                    {project.achievements.map((achievement, idx) => (
                      <li key={idx} className="text-sm text-gray-300 flex items-start">
                        <span className="mr-2 mt-2 h-1.5 w-1.5 rounded-full bg-blue-400 flex-shrink-0"></span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                  <Separator className="my-4" />
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-white border-blue-400/50 hover:bg-blue-600/30 hover:border-blue-400 transition-colors">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4 bg-slate-900/30 backdrop-blur-sm">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8 text-white space-text constellation">Get In Touch</h2>
          <p className="text-lg text-gray-200 mb-8 max-w-2xl mx-auto space-text">
            I'm always open to discussing new opportunities, interesting projects, 
            or just having a chat about technology and innovation.
          </p>
          
          <div className="flex justify-center gap-6 mb-8">
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => window.open('mailto:tanushrivstav@gmail.com', '_blank')}
              className="group"
            >
              <Mail className="mr-2 h-4 w-4 group-hover:rotate-12 transition-transform" />
              Email Me
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => window.open('https://www.linkedin.com/in/tanmay-shrivastav-158144216', '_blank')}
              className="group"
            >
              <Linkedin className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
              LinkedIn
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => window.open('tel:+916263225674', '_blank')}
              className="group"
            >
              <Phone className="mr-2 h-4 w-4 group-hover:bounce transition-transform" />
              Call Me
            </Button>
          </div>

          <div className="text-sm text-blue-200 space-text">
            <p>&copy; 2025 Tanmay Shrivastav. All rights reserved.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
