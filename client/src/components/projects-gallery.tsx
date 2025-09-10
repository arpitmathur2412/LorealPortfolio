import { motion } from "framer-motion";
import { Code, Zap, Heart, CheckCircle } from "lucide-react";

const projects = [
  {
    title: "Programmer Analyst",
    company: "Cognizant Technology Solutions",
    duration: "26 Weeks | 2022",
    icon: Code,
    color: "accent",
    technologies: "Python, Web Development, Agile",
    responsibilities: [
      "Agile methodologies: Kaizen, Kanban, Six-Sigma",
      "Python-based generator synchronization system",
      "Website development using HTML, CSS, JavaScript, SQL"
    ]
  },
  {
    title: "Summer Intern",
    company: "Adani Renewables Limited",
    duration: "8 Weeks | 2021",
    icon: Zap,
    color: "green-500",
    technologies: "Renewable Energy, Power Generation",
    responsibilities: [
      "Thermal power plant O&M studies",
      "Solar panel manufacturing plant design",
      "Wind-solar integration analysis"
    ]
  },
  {
    title: "Volunteer",
    company: "Visamo Kids Foundation",
    duration: "3 Weeks | 2019",
    icon: Heart,
    color: "pink-500",
    technologies: "Education, Social Development",
    responsibilities: [
      "Academic support for underprivileged children",
      "Coordinated assessment preparation",
      "Designed collaborative learning activities"
    ]
  }
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  return (
    <motion.div 
      className="reveal-animation"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
    >
      <div className="project-card bg-secondary rounded-2xl p-8 border border-border transition-all duration-300 h-full" data-testid={`project-card-${index}`}>
        <div className="flex items-center mb-6">
          <div className={`w-16 h-16 bg-${project.color} rounded-full flex items-center justify-center mr-4`}>
            <project.icon className="text-white text-2xl" />
          </div>
          <div>
            <h3 className={`text-xl font-serif font-bold text-${project.color === 'accent' ? 'accent' : project.color === 'green-500' ? 'green-400' : 'pink-400'}`} data-testid={`project-title-${index}`}>
              {project.title}
            </h3>
            <p className="text-secondary-foreground" data-testid={`project-company-${index}`}>
              {project.company}
            </p>
          </div>
        </div>
        
        <div className="mb-6">
          <span className={`text-sm bg-${project.color} text-white px-3 py-1 rounded-full`} data-testid={`project-duration-${index}`}>
            {project.duration}
          </span>
        </div>
        
        <ul className="space-y-3 text-secondary-foreground mb-6">
          {project.responsibilities.map((responsibility, respIndex) => (
            <motion.li 
              key={respIndex}
              className="flex items-start"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: respIndex * 0.1 }}
              viewport={{ once: true }}
              data-testid={`project-responsibility-${index}-${respIndex}`}
            >
              <CheckCircle className={`${project.color === 'accent' ? 'text-accent' : project.color === 'green-500' ? 'text-green-400' : 'text-pink-400'} mr-3 mt-1 flex-shrink-0`} size={16} />
              {responsibility}
            </motion.li>
          ))}
        </ul>
        
        <div className="mt-auto">
          <span className={`text-sm ${project.color === 'accent' ? 'text-accent' : project.color === 'green-500' ? 'text-green-400' : 'text-pink-400'} font-semibold`} data-testid={`project-technologies-${index}`}>
            {project.technologies.includes(':') ? project.technologies : `Technologies: ${project.technologies}`}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsGallery() {
  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 reveal-animation">
          <h2 className="text-4xl md:text-5xl font-serif font-bold gradient-text mb-6" data-testid="projects-title">
            Projects & Internships
          </h2>
          <p className="text-xl text-secondary-foreground max-w-3xl mx-auto" data-testid="projects-subtitle">
            Diverse experience across technology, renewable energy, and social impact
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
