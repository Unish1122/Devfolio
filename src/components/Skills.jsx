import React, { useState, useEffect, useRef, useMemo } from 'react';

const Skills = () => {
  const [animatedLevels, setAnimatedLevels] = useState({});
  const sectionRef = useRef(null);
  const hasAnimatedRef = useRef(false);

  const skills = useMemo(() => ({
    frontend: [
      { name: 'HTML/CSS', level: 90 },
      { name: 'JavaScript', level: 85 },
      { name: 'React', level: 80 }
    ],
    backend: [
      { name:'Java',level: 75},
      { name: 'Python', level: 80 },
      { name: 'Django REST Framework', level: 75 },
      { name: 'MongoDB', level: 75 },
      { name: 'PostgreSQL', level: 70 }
    ],
    tools: [
      { name: 'Git', level: 90 }
    ]
  }), []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimatedRef.current) {
            hasAnimatedRef.current = true;
            // Animate each skill bar progressively
            const allSkills = [
              ...skills.frontend,
              ...skills.backend,
              ...skills.tools
            ];
            
            allSkills.forEach((skill, index) => {
              setTimeout(() => {
                setAnimatedLevels((prev) => ({
                  ...prev,
                  [skill.name]: skill.level
                }));
              }, index * 100); // Stagger animation by 100ms per skill
            });
          }
        });
      },
      {
        threshold: 0.2, // Trigger when 20% of the section is visible
        rootMargin: '0px'
      }
    );

    const currentSection = sectionRef.current;
    if (currentSection) {
      observer.observe(currentSection);
    }

    return () => {
      if (currentSection) {
        observer.unobserve(currentSection);
      }
    };
  }, [skills]);

  const getAnimatedWidth = (skillName, level) => {
    return animatedLevels[skillName] || 0;
  };

  return (
    <section id="skills" className="py-20" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-12 bg-gradient-accent bg-clip-text text-transparent">
          Skills
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(skills).map(([category, items], catIndex) => (
            <div
              key={catIndex}
              className="bg-dark-secondary p-8 rounded-xl border border-border-color transition-all duration-300 hover:border-primary hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20"
            >
              <h3 className="text-2xl mb-6 text-text-primary flex items-center gap-2">
                <i className={`fas ${
                  category === 'frontend' ? 'fa-code' :
                  category === 'backend' ? 'fa-server' : 'fa-tools'
                } text-primary`}></i>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </h3>
              <div className="space-y-6">
                {items.map((skill, index) => {
                  const animatedWidth = getAnimatedWidth(skill.name, skill.level);
                  return (
                    <div key={index} className="w-full">
                      <div className="flex justify-between mb-2 font-medium">
                        <span className="text-text-primary">{skill.name}</span>
                        <span className="text-primary transition-all duration-1000">
                          {animatedWidth}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-dark-bg rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-accent rounded-full transition-all duration-1000 ease-out"
                          style={{ 
                            width: `${animatedWidth}%`,
                            transition: 'width 1s ease-out'
                          }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
