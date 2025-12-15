import React, { useState, useEffect } from 'react';

const codeSnippets = [
  { lang: 'React', code: 'const Developer = () => {\n  return <Code />;\n};' },
  { lang: 'Python', code: 'def create_solution():\n    return "Innovation"' },
  { lang: 'JavaScript', code: 'const passion = () => {\n  return "Web Dev";\n};' },
  { lang: 'Java', code: 'public class Developer {\n    public String code() {\n        return "Innovation";\n    }\n}' },
];

const Hero = () => {
  const [currentCode, setCurrentCode] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCode((prev) => (prev + 1) % codeSnippets.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const techStack = [
    { icon: 'fab fa-react', name: 'React', color: 'text-blue-400' },
    { icon: 'fab fa-python', name: 'Python', color: 'text-yellow-400' },
    { icon: 'fab fa-js', name: 'JavaScript', color: 'text-yellow-300' },
    { icon: 'fab fa-java', name: 'Java', color: 'text-orange-500' },
    { icon: 'fas fa-database', name: 'MongoDB', color: 'text-green-400' },
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
              Hi, I'm <span className="bg-gradient-accent bg-clip-text text-transparent">Unish</span>
            </h1>
            <p className="text-xl sm:text-2xl text-text-secondary mb-4">
              Web Developer & Creative Problem Solver
            </p>
            <p className="text-lg text-text-secondary mb-8 leading-relaxed">
              I create beautiful, functional, and user-centered digital experiences.
            </p>
            <div className="flex gap-4 mb-8 flex-wrap justify-center lg:justify-start">
              <button
                className="px-8 py-3 rounded-lg text-base font-semibold cursor-pointer transition-all duration-300 bg-gradient-primary text-white hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30"
                onClick={() => scrollToSection('projects')}
              >
                View My Work
              </button>
              <button
                className="px-8 py-3 rounded-lg text-base font-semibold cursor-pointer transition-all duration-300 bg-transparent text-text-primary border-2 border-primary hover:bg-primary hover:-translate-y-0.5"
                onClick={() => scrollToSection('contact')}
              >
                Get In Touch
              </button>
            </div>
            <div className="flex gap-4 justify-center lg:justify-start">
              {[
                { icon: 'fab fa-github', href: 'https://github.com/Unish1122' },
                { icon: 'fab fa-linkedin', href: 'https://linkedin.com' },
                { icon: 'fab fa-twitter', href: 'https://twitter.com' },
                { icon: 'fas fa-envelope', href: 'mailto:unishunish143@gmail.com' },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 flex items-center justify-center rounded-full bg-dark-secondary text-text-primary no-underline transition-all duration-300 text-xl hover:bg-primary hover:-translate-y-1"
                >
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-col items-center justify-center gap-8">
            {/* Code Editor Style Display */}
            <div className="w-full max-w-md bg-dark-secondary rounded-xl border border-border-color overflow-hidden shadow-2xl">
              <div className="flex items-center gap-2 px-4 py-3 bg-dark-bg border-b border-border-color">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <span className="ml-4 text-sm text-text-secondary">{codeSnippets[currentCode].lang}</span>
              </div>
              <div className="p-6 font-mono text-sm">
                <pre className="text-text-primary whitespace-pre-wrap">
                  <code>{codeSnippets[currentCode].code}</code>
                </pre>
              </div>
            </div>
            
            {/* Tech Stack Icons */}
            <div className="flex flex-wrap gap-6 justify-center">
              {techStack.map((tech, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center gap-2 group cursor-pointer"
                >
                  <div className="w-16 h-16 rounded-xl bg-dark-secondary border border-border-color flex items-center justify-center transition-all duration-300 group-hover:border-primary group-hover:-translate-y-2 group-hover:shadow-lg group-hover:shadow-primary/30">
                    <i className={`${tech.icon} text-2xl ${tech.color} transition-transform duration-300 group-hover:scale-110`}></i>
                  </div>
                  <span className="text-xs text-text-secondary group-hover:text-primary transition-colors">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <button
          onClick={() => scrollToSection('about')}
          className="bg-transparent border-none text-text-primary text-2xl cursor-pointer transition-colors duration-300 hover:text-primary"
          aria-label="Scroll down"
        >
          <i className="fas fa-chevron-down"></i>
        </button>
      </div>
    </section>
  );
};

export default Hero;
