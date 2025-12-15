import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-dark-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-12 bg-gradient-accent bg-clip-text text-transparent">
          About Me
        </h2>
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6">
            <p className="text-lg leading-relaxed text-text-secondary">
              I'm an enthusiastic and motivated fresher developer with a strong passion for 
              web development and a keen interest in learning new technologies. I enjoy building 
              interactive and responsive web applications using modern frameworks and tools.
            </p>
            <p className="text-lg leading-relaxed text-text-secondary">
              Currently, I'm focused on honing my skills in React, Python, and Django REST Framework. 
              I'm always eager to take on new challenges, learn from experienced developers, and 
              contribute to meaningful projects. I believe in writing clean, maintainable code and 
              continuously improving my development practices.
            </p>
            <p className="text-lg leading-relaxed text-text-secondary">
              I'm actively seeking opportunities to grow as a developer and make a positive impact 
              through technology. When I'm not coding, I enjoy exploring new technologies, working 
              on personal projects, and staying updated with the latest trends in web development.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-12">
              {[
                { number: '10+', label: 'Projects Completed' },
                { number: 'Fresher', label: 'Experience Level' },
                { number: '100%', label: 'Enthusiasm' },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="text-center p-8 bg-dark-bg rounded-xl border border-border-color transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-lg hover:shadow-primary/20"
                >
                  <h3 className="text-4xl font-bold mb-2 bg-gradient-accent bg-clip-text text-transparent">
                    {stat.number}
                  </h3>
                  <p className="text-text-secondary">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
