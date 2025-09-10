import { motion } from "framer-motion";
import { GraduationCap, School, FileText, Cpu } from "lucide-react";

const educationData = [
  {
    degree: "B.Tech Electrical Engineering",
    institution: "Pandit Deendayal Energy University",
    grade: "9.22/10",
    year: "2022",
    icon: GraduationCap,
    color: "luxury",
    achievement: "🏆 UG Rank 6 out of 110 students",
    description: "Merit holder in Electrical Engineering cohort"
  },
  {
    degree: "XII CBSE",
    institution: "Delhi Public School, Ahmedabad",
    grade: "79.20%",
    year: "2018",
    icon: School,
    color: "accent",
    achievement: "",
    description: ""
  }
];

const publications = [
  {
    title: "IEEE Research Paper",
    description: "Line Reactor Placement in EHV Lines",
    year: "2023",
    icon: FileText,
    color: "luxury"
  },
  {
    title: "VLSI Research",
    description: "Research on VLSI Applications",
    year: "2025",
    icon: Cpu,
    color: "luxury"
  }
];

export default function EducationSection() {
  return (
    <section id="education" className="py-20 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 reveal-animation">
          <h2 className="text-4xl md:text-5xl font-serif font-bold gradient-text mb-6" data-testid="education-title">
            Academic Excellence
          </h2>
          <p className="text-xl text-secondary-foreground max-w-3xl mx-auto" data-testid="education-subtitle">
            Distinguished academic record with research publications and top rankings
          </p>
        </div>
        
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {educationData.map((edu, index) => (
              <motion.div 
                key={index}
                className="reveal-animation"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="bg-background rounded-2xl p-8 border border-border hover:border-luxury transition-all duration-300" data-testid={`education-card-${index}`}>
                  <div className="flex items-center mb-6">
                    <div className={`w-16 h-16 bg-${edu.color} rounded-full flex items-center justify-center mr-4`}>
                      <edu.icon className={`text-${edu.color}-foreground text-2xl`} />
                    </div>
                    <div>
                      <h3 className={`text-xl font-serif font-bold text-${edu.color}`} data-testid={`degree-${index}`}>
                        {edu.degree}
                      </h3>
                      <p className="text-secondary-foreground" data-testid={`institution-${index}`}>
                        {edu.institution}
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mb-4">
                    <span className={`text-3xl font-bold text-${edu.color}`} data-testid={`grade-${index}`}>
                      {edu.grade}
                    </span>
                    <span className="text-secondary-foreground" data-testid={`year-${index}`}>
                      {edu.year}
                    </span>
                  </div>
                  {edu.achievement && (
                    <div className="bg-secondary p-4 rounded-lg">
                      <p className={`text-sm text-${edu.color} font-semibold mb-2`} data-testid={`achievement-${index}`}>
                        {edu.achievement}
                      </p>
                      <p className="text-sm text-secondary-foreground">{edu.description}</p>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            className="reveal-animation"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-serif font-bold text-luxury mb-8 text-center" data-testid="publications-title">
              Research Publications & Achievements
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {publications.map((pub, index) => (
                <motion.div 
                  key={index}
                  className="bg-background rounded-xl p-6 border border-border"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  data-testid={`publication-${index}`}
                >
                  <div className="flex items-center mb-4">
                    <pub.icon className={`text-${pub.color} text-2xl mr-4`} />
                    <h4 className={`font-semibold text-${pub.color}`} data-testid={`pub-title-${index}`}>
                      {pub.title}
                    </h4>
                  </div>
                  <p className="text-secondary-foreground mb-2" data-testid={`pub-description-${index}`}>
                    {pub.description}
                  </p>
                  <span className={`text-sm bg-${pub.color} text-${pub.color}-foreground px-2 py-1 rounded-full`} data-testid={`pub-year-${index}`}>
                    {pub.year}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
