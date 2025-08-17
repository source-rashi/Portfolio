import React, { useState, useEffect } from 'react';
import {
  Menu, X, Github, Linkedin, Mail, Phone, MapPin, Code, Database, Server, Globe, Award,
  BookOpen, Briefcase, ChevronDown, ExternalLink, Star, Users, Trophy, Target, Shield,
  Brain, Cpu, Terminal, GitBranch, Layers, Smartphone, Cloud, BarChart3, FileText,
  CheckCircle, ArrowRight, Sparkles, Rocket, Heart
} from 'lucide-react';

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [currentRole, setCurrentRole] = useState(0);

  const roles = [
    'Full-Stack Developer',
    'Cybersecurity Enthusiast',
    'ML Engineer',
    'Problem Solver'
  ];

  // Typing animation for roles
  useEffect(() => {
    const role = roles[currentRole];
    let index = 0;
    const timer = setInterval(() => {
      if (index <= role.length) {
        setTypedText(role.slice(0, index));
        index++;
      } else {
        setTimeout(() => {
          setCurrentRole((prev) => (prev + 1) % roles.length);
          setTypedText('');
        }, 2000);
        clearInterval(timer);
      }
    }, 100);
    return () => clearInterval(timer);
  }, [currentRole]);

  // Scroll handling for navigation
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const sections = ['home', 'about', 'experience', 'skills', 'projects', 'achievements', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const skills = {
    frontend: [
      { name: 'React.js', level: 90, icon: <Code className="w-5 h-5" /> },
      { name: 'JavaScript', level: 85, icon: <Terminal className="w-5 h-5" /> },
      { name: 'HTML/CSS', level: 95, icon: <Globe className="w-5 h-5" /> },
      { name: 'Tailwind CSS', level: 88, icon: <Layers className="w-5 h-5" /> },
      { name: 'Bootstrap', level: 80, icon: <Smartphone className="w-5 h-5" /> }
    ],
    backend: [
      { name: 'Node.js', level: 85, icon: <Server className="w-5 h-5" /> },
      { name: 'Express.js', level: 82, icon: <Database className="w-5 h-5" /> },
      { name: 'Python', level: 90, icon: <Code className="w-5 h-5" /> },
      { name: 'MongoDB', level: 80, icon: <Database className="w-5 h-5" /> },
      { name: 'REST APIs', level: 85, icon: <Cloud className="w-5 h-5" /> }
    ],
    tools: [
      { name: 'Git/GitHub', level: 88, icon: <GitBranch className="w-5 h-5" /> },
      { name: 'Linux', level: 75, icon: <Terminal className="w-5 h-5" /> },
      { name: 'Postman', level: 85, icon: <Target className="w-5 h-5" /> },
      { name: 'VS Code', level: 95, icon: <Code className="w-5 h-5" /> },
      { name: 'Docker', level: 70, icon: <Layers className="w-5 h-5" /> }
    ],
    ml: [
      { name: 'TensorFlow', level: 80, icon: <Brain className="w-5 h-5" /> },
      { name: 'scikit-learn', level: 85, icon: <BarChart3 className="w-5 h-5" /> },
      { name: 'pandas', level: 88, icon: <FileText className="w-5 h-5" /> },
      { name: 'NumPy', level: 85, icon: <Cpu className="w-5 h-5" /> },
      { name: 'matplotlib', level: 80, icon: <BarChart3 className="w-5 h-5" /> }
    ]
  };

  const projects = [
    {
      title: 'MailGuard',
      subtitle: 'AI-Powered Email Security Platform',
      description: 'Advanced phishing detection system that scans 10,000+ emails using ML-powered keyword classification with Flask-based UI.',
      image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=800',
      tech: ['Python', 'Flask', 'Machine Learning', 'HTML/CSS', 'JavaScript'],
      features: ['Real-time email scanning', 'ML-powered threat detection', 'Bulk email management', 'Intuitive dashboard'],
      github: 'https://github.com/source-rashi/SpamMail-Detection', // TODO: Add GitHub repository link here
      live: '#', // TODO: Add live demo link here
      category: 'Cybersecurity'
    },
    {
      title: 'Vastav AI',
      subtitle: 'Deepfake & Scam Detection Suite',
      description: 'Comprehensive AI platform for detecting deepfake videos and scam content with computer vision and NLP models.',
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
      tech: ['React.js', 'Node.js', 'MongoDB', 'XceptionNet', 'Computer Vision'],
      features: ['Deepfake video detection', 'Scam content analysis', 'Real-time processing', 'Threat scoring system'],
      github: 'https://github.com/source-rashi/Vastav-AI', // TODO: Add GitHub repository link here
      live: '#', // TODO: Add live demo link here
      category: 'AI/ML'
    },
    {
      title: 'ExamZone',
      subtitle: 'Secure Online Exam Management',
      description: 'Complete exam platform with dynamic question generation, secure conduction, and AI-assisted evaluation.',
      image: 'https://images.pexels.com/photos/5428836/pexels-photo-5428836.jpeg?auto=compress&cs=tinysrgb&w=800',
      tech: ['Node.js', 'Express', 'MongoDB', 'React.js', 'WebRTC'],
      features: ['Dynamic question shuffling', 'Secure exam environment', 'Auto-evaluation', 'Real-time monitoring'],
      github: 'https://github.com/source-rashi/ExamZone', // TODO: Add GitHub repository link here
      live: '#', // TODO: Add live demo link here
      category: 'Full-Stack'
    }
  ];

  const achievements = [
    {
      title: 'SecureX Hackathon Winner',
      organization: 'SRM University',
      description: 'First place for MailGuard - solving real cybersecurity challenges',
      icon: <Trophy className="w-8 h-8 text-yellow-500" />,
      date: '2024'
    },
    {
      title: 'Code4Change Champion',
      organization: 'KL University',
      description: 'First place for ExamZone - innovative exam management solution',
      icon: <Award className="w-8 h-8 text-blue-500" />,
      date: '2024'
    },
    {
      title: 'Research Publication',
      organization: 'SRM University',
      description: 'Co-authoring paper on Content-Centric Networks optimization',
      icon: <BookOpen className="w-8 h-8 text-green-500" />,
      date: 'Ongoing'
    },
    {
      title: 'GSSoC Contributor',
      organization: 'GirlScript Summer of Code',
      description: 'Active open-source contributor across multiple repositories',
      icon: <Users className="w-8 h-8 text-purple-500" />,
      date: '2025'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Rashi Agrawal
            </div>
            <div className="hidden md:flex space-x-8">
              {['Home', 'About', 'Experience', 'Skills', 'Projects', 'Achievements', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 hover:text-blue-400 ${activeSection === item.toLowerCase() ? 'text-blue-400 bg-blue-400/10' : 'text-gray-300'}`}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-300 hover:text-white p-2">
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900/95 backdrop-blur-md">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {['Home', 'About', 'Experience', 'Skills', 'Projects', 'Achievements', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-blue-400 w-full text-left"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 p-1">
              <img 
                src="src\RashiPhoto.jpg" 
                alt="Rashi Agrawal" 
                className="w-full h-full rounded-full object-cover"
              />
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Rashi Agrawal
          </h1>
          <div className="text-xl md:text-2xl text-gray-300 mb-8 h-8">
            <span className="text-blue-400">{typedText}</span>
            <span className="animate-pulse">|</span>
          </div>
          <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
            Aspiring Software Engineer specializing in full-stack development, cybersecurity, and machine learning.
            Building innovative solutions that solve real-world problems with cutting-edge technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button
              onClick={() => scrollToSection('projects')}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              <Rocket className="w-5 h-5" />
              View My Work
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 border-2 border-blue-400 rounded-full font-semibold hover:bg-blue-400 hover:text-slate-900 transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
            >
              <Mail className="w-5 h-5" />
              Get In Touch
            </button>
          </div>
          <div className="flex justify-center space-x-6">
            <a href="mailto:rashiagrawal1801@gmail.com" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 transform hover:scale-110">
              <Mail className="w-6 h-6" />
            </a>
            <a href="https://www.linkedin.com/in/rashi-agrawal-b73904289/" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 transform hover:scale-110">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="https://github.com/source-rashi" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 transform hover:scale-110">
              <Github className="w-6 h-6" />
            </a>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-gray-400" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              About Me
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Passionate about creating innovative solutions at the intersection of technology and security
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 p-8 rounded-2xl backdrop-blur-sm border border-blue-500/20">
                <h3 className="text-2xl font-bold mb-4 text-blue-400">My Journey</h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Currently pursuing B.Tech in Computer Science Engineering at SRM University with a stellar CGPA of 9.43/10.
                  My journey in technology began with a curiosity about how systems work and evolved into a passion for building
                  secure, scalable solutions.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  I specialize in full-stack development with expertise in React.js, Node.js, and Python. My experience spans
                  from building enterprise-level applications to developing AI-powered security tools that have won multiple hackathons.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-700/50 p-6 rounded-xl text-center border border-slate-600/50">
                  <div className="text-3xl font-bold text-blue-400 mb-2">8+</div>
                  <div className="text-gray-400">Projects Completed</div>
                </div>
                <div className="bg-slate-700/50 p-6 rounded-xl text-center border border-slate-600/50">
                  <div className="text-3xl font-bold text-purple-400 mb-2">2</div>
                  <div className="text-gray-400">Hackathon Wins</div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 p-8 rounded-2xl backdrop-blur-sm border border-purple-500/20">
                <h3 className="text-2xl font-bold mb-4 text-purple-400">What Drives Me</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Shield className="w-6 h-6 text-blue-400 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-white mb-1">Cybersecurity Focus</h4>
                      <p className="text-gray-300 text-sm">Building secure applications and developing tools to combat digital threats</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Brain className="w-6 h-6 text-purple-400 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-white mb-1">AI & Machine Learning</h4>
                      <p className="text-gray-300 text-sm">Leveraging ML algorithms to solve complex problems and enhance user experiences</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Code className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-white mb-1">Full-Stack Development</h4>
                      <p className="text-gray-300 text-sm">Creating end-to-end solutions with modern technologies and best practices</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Experience & Education
            </h2>
            <p className="text-xl text-gray-400">My professional journey and academic achievements</p>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-8 text-blue-400 flex items-center gap-2">
                <Briefcase className="w-6 h-6" />
                Experience
              </h3>
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-blue-600/10 to-purple-600/10 p-6 rounded-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-xl font-semibold text-white">Student Research Intern & Backend Developer</h4>
                      <p className="text-blue-400 font-medium">SRM University, Andhra Pradesh</p>
                    </div>
                    <span className="text-sm text-gray-400 bg-slate-700/50 px-3 py-1 rounded-full">May 2025 – Present</span>
                  </div>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                      Built a full-stack exam platform using Node.js, Express, and MongoDB
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                      Integrated real-time sync, secure submission, and role-based access
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                      Enabled dynamic test generation, shuffling, and result evaluation
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-8 text-purple-400 flex items-center gap-2">
                <BookOpen className="w-6 h-6" />
                Education
              </h3>
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-purple-600/10 to-pink-600/10 p-6 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-xl font-semibold text-white">B.Tech, Computer Science Engineering</h4>
                      <p className="text-purple-400 font-medium">SRM University, Andhra Pradesh</p>
                      <p className="text-green-400 font-semibold">CGPA: 9.43/10</p>
                    </div>
                    <span className="text-sm text-gray-400 bg-slate-700/50 px-3 py-1 rounded-full">Aug 2023 – Present</span>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-pink-600/10 to-red-600/10 p-6 rounded-xl border border-pink-500/20 hover:border-pink-400/40 transition-all duration-300">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-xl font-semibold text-white">Minor: Japanese Language</h4>
                      <p className="text-pink-400 font-medium">SRM University, Andhra Pradesh</p>
                    </div>
                    <span className="text-sm text-gray-400 bg-slate-700/50 px-3 py-1 rounded-full">Aug 2023 – Present</span>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-green-600/10 to-blue-600/10 p-6 rounded-xl border border-green-500/20 hover:border-green-400/40 transition-all duration-300">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-xl font-semibold text-white">Senior Secondary</h4>
                      <p className="text-green-400 font-medium">Vandana Convent School, MP</p>
                      <p className="text-blue-400 font-semibold">90%</p>
                    </div>
                    <span className="text-sm text-gray-400 bg-slate-700/50 px-3 py-1 rounded-full">Apr 2008 – Mar 2023</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Technical Skills
            </h2>
            <p className="text-xl text-gray-400">Comprehensive expertise across the full technology stack</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Object.entries(skills).map(([category, skillList]) => (
              <div key={category} className="bg-gradient-to-br from-slate-700/50 to-slate-800/50 p-6 rounded-2xl border border-slate-600/50 hover:border-blue-500/50 transition-all duration-300">
                <h3 className="text-xl font-bold mb-6 text-center capitalize text-blue-400">
                  {category === 'ml' ? 'Machine Learning' : category}
                </h3>
                <div className="space-y-4">
                  {skillList.map((skill) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {skill.icon}
                          <span className="text-sm font-medium text-white">{skill.name}</span>
                        </div>
                        <span className="text-xs text-gray-400">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-slate-600/50 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <p className="text-xl text-gray-400">Innovative solutions showcasing full-stack expertise and problem-solving skills</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="group bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl overflow-hidden border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 transform hover:scale-105">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="bg-blue-600/90 text-white px-3 py-1 rounded-full text-xs font-medium">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-blue-400 text-sm font-medium mb-3">{project.subtitle}</p>
                  <p className="text-gray-300 text-sm mb-4 leading-relaxed">{project.description}</p>
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-white mb-2">Key Features:</h4>
                    <ul className="space-y-1">
                      {project.features.map((feature, idx) => (
                        <li key={idx} className="text-xs text-gray-400 flex items-center gap-2">
                          <Sparkles className="w-3 h-3 text-blue-400 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span key={tech} className="bg-slate-700/50 text-blue-400 px-2 py-1 rounded-md text-xs font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <a
                      href={project.github}
                      className="flex-1 bg-slate-700/50 hover:bg-slate-600/50 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-300 flex items-center justify-center gap-2"
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                    {/* <a
                      href={project.live}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a> */}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-20 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Key Achievements
            </h2>
            <p className="text-xl text-gray-400">Recognition for innovation, leadership, and technical excellence</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="bg-gradient-to-br from-slate-700/50 to-slate-800/50 p-8 rounded-2xl border border-slate-600/50 hover:border-blue-500/50 transition-all duration-300 transform hover:scale-105">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">{achievement.icon}</div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-white">{achievement.title}</h3>
                      <span className="text-sm text-gray-400 bg-slate-700/50 px-3 py-1 rounded-full">{achievement.date}</span>
                    </div>
                    <p className="text-blue-400 font-medium mb-3">{achievement.organization}</p>
                    <p className="text-gray-300 leading-relaxed">{achievement.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Let's Connect
            </h2>
            <p className="text-xl text-gray-400">Ready to collaborate on innovative projects and opportunities</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 p-8 rounded-2xl backdrop-blur-sm border border-blue-500/20">
                  <h3 className="text-2xl font-bold mb-6 text-blue-400">Get In Touch</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-600/20 rounded-full flex items-center justify-center">
                        <Mail className="w-6 h-6 text-blue-400" />
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">Email</p>
                        <a href="mailto:rashiagrawal1801@gmail.com" className="text-white font-medium hover:text-blue-400 transition-colors">
                          rashiagrawal1801@gmail.com
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-green-600/20 rounded-full flex items-center justify-center">
                        <Phone className="w-6 h-6 text-green-400" />
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">Phone</p>
                        <a href="tel:+919685267311" className="text-white font-medium hover:text-green-400 transition-colors">
                          +91 9685267311
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-purple-600/20 rounded-full flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-purple-400" />
                      </div>
                      <div>
                        <p className="text-gray-400 text-sm">Location</p>
                        <p className="text-white font-medium">Andhra Pradesh, India</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-8 pt-8 border-t border-slate-600/50">
                    <div className="flex space-x-4">
                      <a href="mailto:rashiagrawal1801@gmail.com" className="w-12 h-12 bg-slate-700/50 rounded-full flex items-center justify-center hover:bg-blue-600/50 transition-all duration-300 transform hover:scale-110">
                        <Mail className="w-5 h-5" />
                      </a>
                      <a href="https://www.linkedin.com/in/rashi-agrawal-b73904289/" className="w-12 h-12 bg-slate-700/50 rounded-full flex items-center justify-center hover:bg-blue-600/50 transition-all duration-300 transform hover:scale-110">
                        <Linkedin className="w-5 h-5" />
                      </a>
                      <a href="https://github.com/source-rashi" className="w-12 h-12 bg-slate-700/50 rounded-full flex items-center justify-center hover:bg-slate-600/50 transition-all duration-300 transform hover:scale-110">
                        {/* TODO: Add GitHub profile link here */}
                        <Github className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-slate-700/50 to-slate-800/50 p-8 rounded-2xl border border-slate-600/50">
                <h3 className="text-2xl font-bold mb-6 text-purple-400">Send a Message</h3>
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-slate-600/50 border border-slate-500/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                      placeholder="Your Name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 bg-slate-600/50 border border-slate-500/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 bg-slate-600/50 border border-slate-500/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                      placeholder="Your message..."
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
                  >
                    <ArrowRight className="w-5 h-5" />
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-900/80 border-t border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
              Rashi Agrawal
            </div>
            <p className="text-gray-400 mb-6">
              Building the future, one line of code at a time
            </p>
            <div className="flex justify-center items-center gap-2 text-gray-500">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500" />
              <span>and lots of</span>
              <Code className="w-4 h-4 text-blue-400" />
            </div>
            <p className="text-gray-500 text-sm mt-4">
              © 2025 Rashi Agrawal. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;