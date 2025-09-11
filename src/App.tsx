import React, { useState, useEffect } from 'react';
import { ChevronDown, Download, Mail, Phone, MapPin, Github, Linkedin, ExternalLink, Menu, X, Moon, Sun, Trophy, Award, Users, Code, Database, Globe, Zap, Star } from 'lucide-react';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'education', 'projects', 'skills', 'certifications', 'achievements', 'leadership', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (currentSection) {
        setActiveSection(currentSection);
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
    setIsMenuOpen(false);
  };

  const projects = [
    {
      title: "AI-Enhanced Blogging Platform",
      description: "Role-based access control, secure admin features, JWT authentication. Integrated AI-powered assistant for content generation & summarization.",
      image: "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800",
      liveUrl: "https://quick-blog-client-eight.vercel.app/", 
      githubUrl: "https://github.com/lalit-collab/QuickBlog",
      technologies: ["React", "Node.js", "MongoDB", "JWT", "AI Integration", "Tailwind CSS"]
    },
    {
      title: "Real-Time Chat Application",
      description: "MERN full-stack app with one-to-one messaging. User search, Socket.IO real-time messaging, typing indicators. JWT-secured, persistent chat storage.",
      image: "https://images.pexels.com/photos/1181673/pexels-photo-1181673.jpeg?auto=compress&cs=tinysrgb&w=800",
      liveUrl: "https://quick-chat-client-beryl.vercel.app/",
      githubUrl: "https://github.com/lalit-collab/QuickChat",
      technologies: ["React", "Node.js", "Socket.IO", "MongoDB", "Express", "JWT"]
    },
    {
      title: "Full-Stack Grocery Marketplace",
      description: "JWT-secured, role-based access & protected routes. Product filtering, shopping cart, Stripe payment integration. Admin dashboard for products, users, real-time order tracking.",
      image: "https://images.pexels.com/photos/1435904/pexels-photo-1435904.jpeg?auto=compress&cs=tinysrgb&w=800",
      liveUrl: "https://green-cart-3vuw.vercel.app/",
      githubUrl: "https://github.com/lalit-collab/GreenCart",
      technologies: ["React", "Node.js", "Stripe", "MongoDB", "Express", "Redux"]
    },
    {
      title: "Smart Cinema Booking System",
      description: "Seat selection, movie listings, real-time booking confirmations. Admin dashboard for showtimes & bookings. Stripe payments & email notifications. JWT role-based login.",
      image: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=800",
      liveUrl: "https://quickshow-client-nu.vercel.app/",
      githubUrl: "https://github.com/lalit-collab/QuickShow",
      technologies: ["React", "Node.js", "Stripe", "MongoDB", "JWT", "Email API"]
    }
  ];

  const skills = [
    { name: "JavaScript", category: "Language", icon: <Code className="w-8 h-8" /> },
    { name: "React.js", category: "Frontend", icon: <Globe className="w-8 h-8" /> },
    { name: "Node.js", category: "Backend", icon: <Zap className="w-8 h-8" /> },
    { name: "MongoDB", category: "Database", icon: <Database className="w-8 h-8" /> },
    { name: "Python", category: "Language", icon: <Code className="w-8 h-8" /> },
    { name: "Java", category: "Language", icon: <Code className="w-8 h-8" /> }
  ];

  const certifications = [
    {
      title: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
      issuer: "Oracle",
      date: "Aug 2025",
      icon: <Award className="w-6 h-6" />
    },
    {
      title: "SQL for Data Science",
      issuer: "University of California, Davis (Coursera)",
      date: "Sep 2024",
      icon: <Database className="w-6 h-6" />
    },
    {
      title: "Microsoft Azure AI Fundamentals (AI-900)",
      issuer: "Microsoft",
      date: "Jul 2024",
      icon: <Globe className="w-6 h-6" />
    }
  ];

  const achievements = [
    {
      title: "Top 10 @ LIBATHON 2025",
      description: "36-hour hackathon at VIT Chennai → Built & deployed full-stack library assistant web app",
      icon: <Trophy className="w-8 h-8 text-yellow-500" />
    },
    {
      title: "Top 1% in NPTEL",
      description: "IIT Kanpur, 12-week course, scored 100/100",
      icon: <Star className="w-8 h-8 text-purple-500" />
    }
  ];

  return (
    <div className={`min-h-screen transition-all duration-500 ${darkMode ? 'bg-gray-900 text-white' : 'bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 text-gray-900'}`}>
      {/* Floating Navigation */}
      <nav className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-50 px-6 py-3 rounded-full transition-all duration-300 ${darkMode ? 'bg-gray-800/80 backdrop-blur-lg border border-gray-700/50' : 'bg-white/80 backdrop-blur-lg border border-white/50'} shadow-xl`}>
        <div className="flex items-center space-x-8">
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
          
          <div className={`${isMenuOpen ? 'block' : 'hidden'} md:block absolute md:relative top-full md:top-0 left-0 md:left-auto right-0 md:right-auto mt-2 md:mt-0 ${darkMode ? 'bg-gray-800' : 'bg-white'} md:bg-transparent rounded-lg md:rounded-none shadow-lg md:shadow-none p-4 md:p-0`}>
            <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-6">
              {['Home', 'About', 'Education', 'Projects', 'Skills', 'Certifications', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-sm font-medium transition-colors px-3 py-2 rounded-full ${
                    activeSection === item.toLowerCase()
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                      : darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-full transition-colors ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'}`}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <div className="mb-8 animate-fade-in-up">
            <div className={`inline-block p-1 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 mb-6`}>
              <div className={`px-4 py-2 rounded-full ${darkMode ? 'bg-gray-900' : 'bg-white'} text-sm font-medium`}>
                Available for Full-Time Opportunities
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent animate-gradient">
              Lalit Kumar
            </h1>
            
            <p className="text-xl md:text-2xl font-light mb-8 text-gray-600 dark:text-gray-300">
              B.Tech Computer Science & Engineering Student
            </p>
            
            <p className="text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
              VIT Chennai • CGPA: 8.35 • Final Year (2022-2026)
            </p>
            
          </div>
            

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 animate-fade-in-up animation-delay-300">
            <a
              href="mailto:lalitkumar.insights@gmail.com"
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
            >
              <Mail className="w-4 h-4" />
              Get In Touch
            </a>
            
            <a
              href="/Lalit_Resume.pdf"
              download="Lalit_Resume.pdf"
              className={`flex items-center gap-2 px-6 py-3 rounded-full border-2 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1 ${
                darkMode ? 'border-gray-700 hover:bg-gray-800' : 'border-gray-300 hover:bg-white/80'
                }`}
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>

          </div>

          <div className="flex justify-center gap-6 animate-fade-in-up animation-delay-600">
            <a
              href="https://linkedin.com/in/lalit-collab"
              target="_blank"
              rel="noopener noreferrer"
              className={`p-3 rounded-full transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1 ${darkMode ? 'bg-gray-800/50 hover:bg-gray-700' : 'bg-white/50 hover:bg-white'} backdrop-blur-sm`}
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
              href="https://github.com/lalit-collab"
              target="_blank"
              rel="noopener noreferrer"
              className={`p-3 rounded-full transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1 ${darkMode ? 'bg-gray-800/50 hover:bg-gray-700' : 'bg-white/50 hover:bg-white'} backdrop-blur-sm`}
            >
              <Github className="w-6 h-6" />
            </a>
          </div>

          <button
            onClick={() => scrollToSection('about')}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
          >
            <ChevronDown className="w-8 h-8 text-purple-600" />
          </button>
        </div>
      </section>

      {/* Career Objective */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className={`p-8 rounded-3xl backdrop-blur-lg border transition-all duration-300 hover:shadow-2xl ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/50 border-white/50'}`}>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              My Journey
            </h2>
            <p className={`text-lg leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Final-year B.Tech Computer Science student with hands-on experience in full-stack development through academic projects and self-learning. Passionate about software development, problem-solving, and continuous learning, with a strong interest in contributing to impactful technology solutions and collaborating within dynamic teams.
            </p>
          </div>
        </div>
      </section>

      {/* Education Timeline */}
      <section id="education" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Education Timeline
          </h2>
          
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-purple-600 to-pink-600 rounded-full"></div>
            
            <div className="space-y-12">
              {[
                {
                  title: "B.Tech CSE — VIT Chennai",
                  period: "2022–2026",
                  grade: "CGPA: 8.35",
                  icon: "🎓"
                },
                {
                  title: "Senior Secondary — Paramount Academy",
                  period: "2019-2021",
                  grade: "82%",
                  icon: "📚"
                },
                {
                  title: "Secondary — Hellen School",
                  period: "2018-2019",
                  grade: "84%",
                  icon: "🏫"
                }
              ].map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row`}
                >
                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'} ml-12 md:ml-0`}>
                    <div className={`p-6 rounded-2xl backdrop-blur-lg border transition-all duration-300 hover:shadow-xl hover:-translate-y-2 ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/50 border-white/50'}`}>
                      <div className="text-3xl mb-4">{item.icon}</div>
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className={`text-sm mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{item.period}</p>
                      <p className="font-semibold text-purple-600">{item.grade}</p>
                    </div>
                  </div>
                  
                  <div className="absolute left-2 md:left-1/2 transform md:-translate-x-1/2 w-6 h-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full border-4 border-white dark:border-gray-900 shadow-lg"></div>
                  
                  <div className="hidden md:block w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className={`group rounded-3xl backdrop-blur-lg border transition-all duration-500 hover:shadow-2xl hover:-translate-y-4 overflow-hidden ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/50 border-white/50'}`}
              >
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white/30"
                  >
                    <ExternalLink className="w-5 h-5 text-white" />
                  </a>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 group-hover:text-purple-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className={`text-sm mb-4 leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className={`px-3 py-1 text-xs rounded-full ${darkMode ? 'bg-gray-700/50 text-gray-300' : 'bg-gray-100/80 text-gray-700'}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-4 mt-4">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 font-medium"
                    >
                      Live Demo
                      <ExternalLink className="w-4 h-4" />
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 font-medium"
                    >
                      <Github className="w-4 h-4" />
                      GitHub

                    </a>

                  </div>


                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <div
                key={index}
                className={`p-6 rounded-3xl backdrop-blur-lg border transition-all duration-300 hover:shadow-xl hover:-translate-y-2 ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/50 border-white/50'} group`}
              >
                <div className="flex items-center mb-4">
                  <div className="p-3 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white mr-4 group-hover:scale-110 transition-transform">
                    {skill.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{skill.name}</h3>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{skill.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <div className={`inline-block p-6 rounded-3xl backdrop-blur-lg border ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/50 border-white/50'}`}>
              <h3 className="text-lg font-semibold mb-4">Additional Technologies</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {['HTML5', 'CSS3', 'C/C++', 'Express.js', 'Redux Toolkit', 'Tailwind CSS', 'Socket.io', 'Mongoose', 'MongoDB Atlas', 'REST APIs', 'Axios', 'Git', 'GitHub', 'Vercel', 'VS Code'].map((tech) => (
                  <span
                    key={tech}
                    className={`px-4 py-2 rounded-full text-sm transition-all duration-300 hover:scale-105 ${darkMode ? 'bg-gray-700/50 text-gray-300 hover:bg-gray-600/50' : 'bg-gray-100/80 text-gray-700 hover:bg-gray-200/80'}`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Certifications
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className={`p-6 rounded-3xl backdrop-blur-lg border transition-all duration-300 hover:shadow-xl hover:-translate-y-2 ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/50 border-white/50'} group`}
              >
                <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white mb-6 mx-auto group-hover:scale-110 transition-transform">
                  {cert.icon}
                </div>
                
                <h3 className="text-lg font-bold mb-3 text-center">{cert.title}</h3>
                <p className={`text-sm text-center mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {cert.issuer}
                </p>
                <p className="text-center font-medium text-purple-600">{cert.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section id="achievements" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Achievements
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className={`p-8 rounded-3xl backdrop-blur-lg border transition-all duration-300 hover:shadow-xl hover:-translate-y-2 ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/50 border-white/50'} group`}
              >
                <div className="flex items-center mb-6">
                  <div className="mr-4 group-hover:scale-110 transition-transform">
                    {achievement.icon}
                  </div>
                  <h3 className="text-xl font-bold">{achievement.title}</h3>
                </div>
                <p className={`leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {achievement.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section id="leadership" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Positions of Responsibility
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className={`p-8 rounded-3xl backdrop-blur-lg border transition-all duration-300 hover:shadow-xl hover:-translate-y-2 ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/50 border-white/50'} group`}>
              <div className="flex items-center mb-6">
                <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white mr-4 group-hover:scale-110 transition-transform">
                  <Users className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold">NSS Club Lead</h3>
              </div>
              <p className={`leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Led teams, organized social drives, cleanliness campaigns, and community initiatives.
              </p>
            </div>
            
            <div className={`p-8 rounded-3xl backdrop-blur-lg border transition-all duration-300 hover:shadow-xl hover:-translate-y-2 ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/50 border-white/50'} group`}>
              <div className="flex items-center mb-6">
                <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white mr-4 group-hover:scale-110 transition-transform">
                  <Users className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold">Hostel Representative</h3>
              </div>
              <p className={`leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Mediated between students & admin, solved student concerns.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-6">Let's Connect</h3>
              <p className={`mb-8 leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                I'm always open to discussing new opportunities, interesting projects, or just having a chat about technology.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="p-3 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white mr-4">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-medium">Email</p>
                    <a href="mailto:lalitkumar.insights@gmail.com" className="text-purple-600 hover:text-purple-700 transition-colors">
                      lalitkumar.insights@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="p-3 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white mr-4">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-medium">Phone</p>
                    <a href="tel:+916202433746" className="text-purple-600 hover:text-purple-700 transition-colors">
                      +91-6202433746
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-4 mt-8">
                <a
                  href="https://linkedin.com/in/lalit-collab"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-2xl transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1 ${darkMode ? 'bg-gray-800/50 hover:bg-gray-700' : 'bg-white/50 hover:bg-white'} backdrop-blur-sm`}
                >
                  <Linkedin className="w-6 h-6" />
                </a>
                <a
                  href="https://github.com/lalit-collab"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-2xl transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1 ${darkMode ? 'bg-gray-800/50 hover:bg-gray-700' : 'bg-white/50 hover:bg-white'} backdrop-blur-sm`}
                >
                  <Github className="w-6 h-6" />
                </a>
              </div>
            </div>
            
            <form className={`p-8 rounded-3xl backdrop-blur-lg border ${darkMode ? 'bg-gray-800/50 border-gray-700/50' : 'bg-white/50 border-white/50'}`}>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <input
                    type="text"
                    className={`w-full px-4 py-3 rounded-2xl border transition-colors focus:outline-none focus:ring-2 focus:ring-purple-600 ${darkMode ? 'bg-gray-700/50 border-gray-600 text-white' : 'bg-white/50 border-gray-300 text-gray-900'}`}
                    placeholder="Your Name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    className={`w-full px-4 py-3 rounded-2xl border transition-colors focus:outline-none focus:ring-2 focus:ring-purple-600 ${darkMode ? 'bg-gray-700/50 border-gray-600 text-white' : 'bg-white/50 border-gray-300 text-gray-900'}`}
                    placeholder="your@email.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    rows={4}
                    className={`w-full px-4 py-3 rounded-2xl border transition-colors focus:outline-none focus:ring-2 focus:ring-purple-600 resize-none ${darkMode ? 'bg-gray-700/50 border-gray-600 text-white' : 'bg-white/50 border-gray-300 text-gray-900'}`}
                    placeholder="Your message..."
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 font-medium"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-8 text-center border-t ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
        <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          © 2025 Lalit Kumar
        </p>
      </footer>
    </div>
  );
}

export default App;