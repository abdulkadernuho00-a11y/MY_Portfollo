import React, { useState } from 'react';
import { Mail, Linkedin, Github, Menu, X, Award, Briefcase, Code, Zap, Cpu, Radio, Battery, Globe, ChevronDown } from 'lucide-react';

export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const [contactInfo, setContactInfo] = useState({
    email: '',
    linkedin: '',
    github: ''
  });
  const [isEditing, setIsEditing] = useState(false);
  const [tempContact, setTempContact] = useState({...contactInfo});

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => setProfileImage(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleContactSave = () => {
    setContactInfo({...tempContact});
    setIsEditing(false);
  };

  const skills = [
    { name: 'Power Electronics & Drives', icon: Zap, level: 85 },
    { name: 'Embedded Systems (Arduino/ESP32)', icon: Cpu, level: 80 },
    { name: 'Industrial Automation & PLC', icon: Briefcase, level: 75 },
    { name: 'PCB Design & Circuit Analysis', icon: Radio, level: 80 },
    { name: 'Renewable Energy Systems', icon: Battery, level: 70 },
    { name: 'IoT & Wireless Communication', icon: Globe, level: 75 },
    { name: 'Robotics & Control Systems', icon: Code, level: 82 }
  ];

  const projects = [
    {
      title: 'Autonomous Line Following Robot',
      description: 'Engineered an autonomous navigation system using Arduino with IR sensor array and implemented PID control algorithm for precision tracking. Features obstacle detection and adaptive speed control.',
      tech: ['Arduino', 'C/C++', 'PID Control', 'Sensor Integration'],
      impact: '2nd Place - Inter-Institute Robotics Competition 2024',
      category: 'Robotics'
    },
    {
      title: 'Smart Home Automation System',
      description: 'Developed IoT-based home automation with ESP32, featuring real-time monitoring via mobile app. Integrated temperature, motion, and light sensors with automated control logic.',
      tech: ['ESP32', 'IoT Protocols', 'Mobile App', 'Circuit Design'],
      impact: '30% energy reduction in test deployment',
      category: 'IoT/Automation'
    },
    {
      title: 'Solar MPPT Charge Controller',
      description: 'Designed intelligent Maximum Power Point Tracking solar charger with battery management system. Custom PCB design with protection circuits and real-time power monitoring.',
      tech: ['Power Electronics', 'MPPT Algorithm', 'PCB Design', 'Battery Management'],
      impact: '92% charging efficiency achieved',
      category: 'Power Systems'
    }
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 w-full bg-slate-800 z-50 border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-xl text-white">AN</div>
              <div>
                <div className="font-bold text-lg text-white">Abdul Kader Nuho</div>
                <div className="text-xs text-slate-400">EEE Student</div>
              </div>
            </div>
            
            <div className="hidden lg:flex items-center space-x-2">
              <button onClick={() => scrollToSection('home')} className="px-6 py-2 text-slate-300 font-medium hover:text-white transition-colors relative group">
                Home
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
              </button>
              <button onClick={() => scrollToSection('about')} className="px-6 py-2 text-slate-300 font-medium hover:text-white transition-colors relative group">
                About
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
              </button>
              <button onClick={() => scrollToSection('skills')} className="px-6 py-2 text-slate-300 font-medium hover:text-white transition-colors relative group">
                Skills
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
              </button>
              <button onClick={() => scrollToSection('projects')} className="px-6 py-2 text-slate-300 font-medium hover:text-white transition-colors relative group">
                Projects
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
              </button>
              <button onClick={() => scrollToSection('contact')} className="px-6 py-2 text-slate-300 font-medium hover:text-white transition-colors relative group">
                Contact
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
              </button>
              <button onClick={() => scrollToSection('contact')} className="ml-4 px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors">Hire Me</button>
            </div>

            <button className="lg:hidden p-2 text-white hover:bg-slate-700 rounded-lg transition-colors" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="lg:hidden pb-4 space-y-2 border-t border-slate-700 pt-4">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left px-4 py-3 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors font-medium">Home</button>
              <button onClick={() => scrollToSection('about')} className="block w-full text-left px-4 py-3 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors font-medium">About</button>
              <button onClick={() => scrollToSection('skills')} className="block w-full text-left px-4 py-3 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors font-medium">Skills</button>
              <button onClick={() => scrollToSection('projects')} className="block w-full text-left px-4 py-3 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors font-medium">Projects</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-4 py-3 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors font-medium">Contact</button>
              <button onClick={() => scrollToSection('contact')} className="w-full mt-2 px-4 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors">Hire Me</button>
            </div>
          )}
        </div>
      </nav>

      {/* HOME */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-4 bg-slate-800">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8 relative inline-block">
            <input type="file" id="imageUpload" accept="image/*" onChange={handleImageUpload} className="hidden" />
            <label htmlFor="imageUpload" className="cursor-pointer group">
              <div className="w-48 h-48 mx-auto rounded-full bg-blue-600 p-1">
                <div className="w-full h-full rounded-full bg-slate-700 flex items-center justify-center overflow-hidden">
                  {profileImage ? (
                    <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <svg className="w-24 h-24 text-slate-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                    </svg>
                  )}
                </div>
              </div>
              <div className="mt-3 text-sm text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity font-medium">Click to upload photo</div>
            </label>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 text-white">MD Abdul Kader Nuho</h1>
          <p className="text-2xl md:text-3xl text-blue-400 mb-3 font-semibold">Electrical & Electronic Engineering</p>
          <p className="text-lg text-slate-400 mb-8">2nd Year Student | Lakshmipur Polytechnic Institute</p>
          
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            <span className="px-5 py-2 bg-slate-700 rounded-full border border-slate-600 text-slate-200 font-medium text-sm">Power Electronics</span>
            <span className="px-5 py-2 bg-slate-700 rounded-full border border-slate-600 text-slate-200 font-medium text-sm">Embedded Systems</span>
            <span className="px-5 py-2 bg-slate-700 rounded-full border border-slate-600 text-slate-200 font-medium text-sm">Robotics</span>
            <span className="px-5 py-2 bg-slate-700 rounded-full border border-slate-600 text-slate-200 font-medium text-sm">Industrial Automation</span>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button onClick={() => scrollToSection('projects')} className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors text-lg">View Projects</button>
            <button onClick={() => scrollToSection('contact')} className="px-8 py-4 bg-slate-700 border-2 border-slate-600 text-slate-200 rounded-lg font-semibold hover:border-blue-600 hover:text-blue-400 transition-colors text-lg">Get in Touch</button>
          </div>

          <div className="mt-16 animate-bounce">
            <ChevronDown className="mx-auto text-slate-600" size={32} />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 px-4 bg-slate-900">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">About Me</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="bg-slate-800 rounded-2xl p-8 md:p-12 border border-slate-700">
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              I'm a passionate Electronics Engineering student at Lakshmipur Polytechnic Institute, currently in my 2nd year. My focus lies in cutting-edge technologies that drive modern industry: <span className="text-blue-400 font-semibold">power electronics, embedded systems, and industrial automation</span>.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              As an active member of our institute's <span className="text-blue-400 font-semibold">Robotics Club</span>, I bridge theory with practice by developing intelligent systems and automation solutions. My hands-on experience spans circuit design, microcontroller programming, PCB development, and control systems implementation.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed mb-8">
              I maintain <span className="text-blue-400 font-semibold">strong academic performance</span> across all semesters while actively pursuing projects that solve real-world engineering challenges. My goal is to contribute to the growing fields of automation, renewable energy, and smart systems.
            </p>
            
            <div className="grid sm:grid-cols-3 gap-6 mt-10">
              <div className="text-center p-6 bg-slate-700 rounded-xl border border-slate-600">
                <Award className="w-10 h-10 mx-auto mb-3 text-blue-400" />
                <div className="text-3xl font-bold text-blue-400 mb-1">Excellent</div>
                <div className="text-sm text-slate-400 font-medium">Academic Record</div>
              </div>
              <div className="text-center p-6 bg-slate-700 rounded-xl border border-slate-600">
                <Code className="w-10 h-10 mx-auto mb-3 text-blue-400" />
                <div className="text-3xl font-bold text-blue-400 mb-1">7+</div>
                <div className="text-sm text-slate-400 font-medium">Technical Skills</div>
              </div>
              <div className="text-center p-6 bg-slate-700 rounded-xl border border-slate-600">
                <Briefcase className="w-10 h-10 mx-auto mb-3 text-blue-400" />
                <div className="text-3xl font-bold text-blue-400 mb-1">3+</div>
                <div className="text-sm text-slate-400 font-medium">Major Projects</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-24 px-4 bg-slate-800">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Technical Expertise</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full mb-4"></div>
            <p className="text-slate-400 max-w-2xl mx-auto">Industry-relevant skills in high-demand areas of electrical and electronic engineering</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div key={index} className="bg-slate-700 rounded-xl p-6 border border-slate-600 hover:border-blue-600 transition-colors">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-slate-600 rounded-lg flex items-center justify-center mr-4 border border-slate-500">
                      <Icon className="w-6 h-6 text-blue-400" />
                    </div>
                    <span className="text-lg font-semibold text-white">{skill.name}</span>
                  </div>
                  <div className="w-full bg-slate-600 rounded-full h-3 overflow-hidden">
                    <div className="bg-blue-600 h-3 rounded-full transition-all duration-1000" style={{ width: `${skill.level}%` }}></div>
                  </div>
                  <div className="text-right mt-2 text-sm text-slate-400 font-medium">{skill.level}%</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-24 px-4 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Featured Projects</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full mb-4"></div>
            <p className="text-slate-400 max-w-2xl mx-auto">Real-world applications demonstrating technical skills and problem-solving abilities</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:border-blue-600 transition-colors">
                <div className="mb-4">
                  <span className="text-xs font-semibold px-3 py-1 bg-slate-700 text-blue-400 rounded-full border border-slate-600">{project.category}</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{project.title}</h3>
                <p className="text-slate-400 mb-5 text-sm leading-relaxed">{project.description}</p>
                <div className="mb-5">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="text-xs px-3 py-1 bg-slate-700 text-slate-300 rounded-lg border border-slate-600">{tech}</span>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t border-slate-700">
                  <p className="text-sm text-blue-400 font-semibold flex items-center">
                    <Award className="w-4 h-4 mr-2" />
                    {project.impact}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-4 bg-slate-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Let's Connect</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full mb-4"></div>
            <p className="text-slate-400 max-w-2xl mx-auto">Open to internship opportunities, collaborations, and engineering projects</p>
          </div>
          
          <div className="bg-slate-700 rounded-2xl p-8 md:p-12 border border-slate-600">
            {!isEditing ? (
              <>
                <div className="grid sm:grid-cols-3 gap-6 mb-8">
                  <a href={contactInfo.email ? `mailto:${contactInfo.email}` : '#'} onClick={(e) => !contactInfo.email && e.preventDefault()} className={`flex flex-col items-center p-6 bg-slate-600 rounded-xl border border-slate-500 transition-colors ${contactInfo.email ? 'hover:border-blue-600 cursor-pointer' : 'opacity-50'}`}>
                    <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
                      <Mail className="w-8 h-8 text-white" />
                    </div>
                    <span className="text-sm font-semibold text-white mb-1">Email</span>
                    <span className="text-xs text-slate-400 text-center">{contactInfo.email || 'Not added yet'}</span>
                  </a>

                  <a href={contactInfo.linkedin || '#'} target={contactInfo.linkedin ? "_blank" : ""} rel="noopener noreferrer" onClick={(e) => !contactInfo.linkedin && e.preventDefault()} className={`flex flex-col items-center p-6 bg-slate-600 rounded-xl border border-slate-500 transition-colors ${contactInfo.linkedin ? 'hover:border-blue-600 cursor-pointer' : 'opacity-50'}`}>
                    <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
                      <Linkedin className="w-8 h-8 text-white" />
                    </div>
                    <span className="text-sm font-semibold text-white mb-1">LinkedIn</span>
                    <span className="text-xs text-slate-400 text-center">{contactInfo.linkedin ? 'View Profile' : 'Not added yet'}</span>
                  </a>

                  <a href={contactInfo.github || '#'} target={contactInfo.github ? "_blank" : ""} rel="noopener noreferrer" onClick={(e) => !contactInfo.github && e.preventDefault()} className={`flex flex-col items-center p-6 bg-slate-600 rounded-xl border border-slate-500 transition-colors ${contactInfo.github ? 'hover:border-blue-600 cursor-pointer' : 'opacity-50'}`}>
                    <div className="w-16 h-16 bg-slate-900 rounded-xl flex items-center justify-center mb-4">
                      <Github className="w-8 h-8 text-white" />
                    </div>
                    <span className="text-sm font-semibold text-white mb-1">GitHub</span>
                    <span className="text-xs text-slate-400 text-center">{contactInfo.github ? 'View Profile' : 'Not added yet'}</span>
                  </a>
                </div>

                <button onClick={() => { setIsEditing(true); setTempContact({...contactInfo}); }} className="w-full px-6 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                  Update Contact Information
                </button>
              </>
            ) : (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-3 text-white flex items-center">
                    <Mail className="w-4 h-4 mr-2 text-blue-400" />
                    Email Address
                  </label>
                  <input type="email" value={tempContact.email} onChange={(e) => setTempContact({...tempContact, email: e.target.value})} placeholder="your.email@example.com" className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-600 text-white placeholder-slate-500 transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-3 text-white flex items-center">
                    <Linkedin className="w-4 h-4 mr-2 text-blue-400" />
                    LinkedIn Profile URL
                  </label>
                  <input type="url" value={tempContact.linkedin} onChange={(e) => setTempContact({...tempContact, linkedin: e.target.value})} placeholder="https://linkedin.com/in/yourprofile" className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-600 text-white placeholder-slate-500 transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-3 text-white flex items-center">
                    <Github className="w-4 h-4 mr-2 text-slate-400" />
                    GitHub Profile URL
                  </label>
                  <input type="url" value={tempContact.github} onChange={(e) => setTempContact({...tempContact, github: e.target.value})} placeholder="https://github.com/yourusername" className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-600 text-white placeholder-slate-500 transition-colors" />
                </div>
                <div className="flex gap-4 pt-4">
                  <button onClick={handleContactSave} className="flex-1 px-6 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors">Save Changes</button>
                  <button onClick={() => { setIsEditing(false); setTempContact({...contactInfo}); }} className="flex-1 px-6 py-4 bg-slate-800 border-2 border-slate-600 text-slate-300 rounded-lg font-semibold hover:border-blue-600 hover:text-blue-400 transition-colors">Cancel</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 px-4 text-center text-slate-500 border-t border-slate-800 bg-slate-900">
        <p className="text-sm">© 2025 MD Abdul Kader Nuho. All Rights Reserved.</p>
        <p className="text-xs mt-2 text-slate-600">Built for professional opportunities in Electrical & Electronic Engineering</p>
      </footer>
    </div>
  );
}
