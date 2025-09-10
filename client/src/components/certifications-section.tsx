import { motion } from "framer-motion";
import { Settings, BarChart3, Bot } from "lucide-react";

const certifications = [
  {
    title: "Operations Management",
    year: "2025",
    icon: Settings,
    color: "luxury",
    skills: [
      "Process mapping & bottleneck analysis",
      "Supply chain design & optimization",
      "Quality control & capacity planning"
    ],
    progress: 100
  },
  {
    title: "Business Analysis",
    year: "2023",
    icon: BarChart3,
    color: "accent",
    skills: [
      "Data-driven decision making",
      "Spreadsheet modeling & analysis",
      "Scenario analysis techniques"
    ],
    progress: 100
  },
  {
    title: "Artificial Intelligence",
    year: "2020",
    icon: Bot,
    color: "purple-500",
    skills: [
      "Machine learning fundamentals",
      "Neural networks & algorithms",
      "AI system applications"
    ],
    progress: 100
  }
];

function CertificationCard({ cert, index }: { cert: typeof certifications[0]; index: number }) {
  return (
    <motion.div 
      className="reveal-animation"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.05 }}
    >
      <div className={`bg-background rounded-2xl p-8 border border-border hover:border-${cert.color === 'luxury' ? 'luxury' : cert.color === 'accent' ? 'accent' : 'purple-500'} transition-all duration-300 h-full flex flex-col`} data-testid={`certification-card-${index}`}>
        <div className="text-center mb-6">
          <div className={`w-20 h-20 bg-${cert.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
            <cert.icon className="text-white text-3xl" />
          </div>
          <h3 className={`text-xl font-serif font-bold ${cert.color === 'luxury' ? 'text-luxury' : cert.color === 'accent' ? 'text-accent' : 'text-purple-400'}`} data-testid={`cert-title-${index}`}>
            {cert.title}
          </h3>
          <p className="text-secondary-foreground" data-testid={`cert-year-${index}`}>
            {cert.year}
          </p>
        </div>
        <ul className="space-y-2 text-sm text-secondary-foreground mb-6 flex-grow">
          {cert.skills.map((skill, skillIndex) => (
            <li key={skillIndex} data-testid={`cert-skill-${index}-${skillIndex}`}>
              • {skill}
            </li>
          ))}
        </ul>
        <div className="mt-auto">
          <div className="w-full bg-secondary rounded-full h-2">
            <motion.div 
              className={`bg-${cert.color} h-2 rounded-full`}
              initial={{ width: 0 }}
              whileInView={{ width: `${cert.progress}%` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              viewport={{ once: true }}
            />
          </div>
          <p className={`text-center ${cert.color === 'luxury' ? 'text-luxury' : cert.color === 'accent' ? 'text-accent' : 'text-purple-400'} text-sm mt-2`} data-testid={`cert-status-${index}`}>
            {cert.progress === 100 ? 'Completed' : 'In Progress'}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function CertificationsSection() {
  return (
    <section id="certifications" className="py-20 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 reveal-animation">
          <h2 className="text-4xl md:text-5xl font-serif font-bold gradient-text mb-6" data-testid="certifications-title">
            Certifications & Learning
          </h2>
          <p className="text-xl text-secondary-foreground max-w-3xl mx-auto" data-testid="certifications-subtitle">
            Continuous learning in operations management, data analysis, and emerging technologies
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {certifications.map((cert, index) => (
            <CertificationCard key={index} cert={cert} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
