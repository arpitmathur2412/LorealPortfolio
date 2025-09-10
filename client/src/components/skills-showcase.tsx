import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const technicalSkills = [
  { name: "Power Systems Analysis", percentage: 95 },
  { name: "ETAP & PSCAD Software", percentage: 90 },
  { name: "Grid Stability Studies", percentage: 85 },
  { name: "Python Programming", percentage: 80 },
  { name: "Technical Documentation", percentage: 92 },
];

const businessSkills = [
  { name: "Operations Management", percentage: 85 },
  { name: "Supply Chain Management", percentage: 78 },
  { name: "Data Analysis", percentage: 82 },
  { name: "Agile Methodologies", percentage: 75 },
  { name: "Project Management", percentage: 88 },
];

function SkillBar({ name, percentage, delay }: { name: string; percentage: number; delay: number }) {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="skill-item" data-testid={`skill-${name.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex justify-between mb-2">
        <span className="font-semibold">{name}</span>
        <span className="text-luxury">{percentage}%</span>
      </div>
      <div className="w-full bg-secondary rounded-full h-3">
        <motion.div 
          className="skill-bar bg-gradient-to-r from-luxury to-accent h-3 rounded-full"
          initial={{ width: 0 }}
          animate={inView ? { width: `${percentage}%` } : { width: 0 }}
          transition={{ duration: 2, delay, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}

export default function SkillsShowcase() {
  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 reveal-animation">
          <h2 className="text-4xl md:text-5xl font-serif font-bold gradient-text mb-6" data-testid="skills-title">
            Technical Expertise
          </h2>
          <p className="text-xl text-secondary-foreground max-w-3xl mx-auto" data-testid="skills-subtitle">
            Bridging electrical engineering excellence with modern business acumen
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <motion.div 
            className="reveal-animation"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-serif font-bold text-luxury mb-8" data-testid="technical-skills-title">
              Technical Proficiency
            </h3>
            <div className="space-y-6">
              {technicalSkills.map((skill, index) => (
                <SkillBar 
                  key={skill.name}
                  name={skill.name}
                  percentage={skill.percentage}
                  delay={index * 0.2}
                />
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            className="reveal-animation"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-serif font-bold text-luxury mb-8" data-testid="business-skills-title">
              Business Acumen
            </h3>
            <div className="space-y-6">
              {businessSkills.map((skill, index) => (
                <SkillBar 
                  key={skill.name}
                  name={skill.name}
                  percentage={skill.percentage}
                  delay={index * 0.2}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
