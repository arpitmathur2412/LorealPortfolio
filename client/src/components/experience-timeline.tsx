import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown, Zap, Globe, FileText, Users, Trophy, TrendingUp, Award, Settings } from "lucide-react";

export default function ExperienceTimeline() {
  const [showClients, setShowClients] = useState(false);

  const responsibilities = [
    {
      icon: Zap,
      text: "Conducted 8 specialized technical studies on transient voltages and harmonics"
    },
    {
      icon: Globe,
      text: "Collaborated with Saudi Aramco, Saudi Electricity Company & TRANSCO"
    },
    {
      icon: FileText,
      text: "Prepared 4 comprehensive technical documents for bidding processes"
    },
    {
      icon: Users,
      text: "Mentored trainees through technical presentations and sessions"
    }
  ];

  const achievements = [
    {
      icon: Trophy,
      text: "Achieved 8/8 rating during training period"
    },
    {
      icon: TrendingUp,
      text: "Reduced 15% total man-hours in insulation coordination project"
    },
    {
      icon: Award,
      text: "Research published in L&T's annual quality bulletin"
    },
    {
      icon: Settings,
      text: "Conducted 20+ electrical simulations using ETAP and PSCAD"
    }
  ];

  const clients = [
    {
      name: "Saudi Aramco",
      description: "Power system studies and technical documentation"
    },
    {
      name: "Saudi Electricity Company",
      description: "Grid stability and insulation coordination"
    },
    {
      name: "TRANSCO",
      description: "Transmission system analysis"
    }
  ];

  return (
    <section id="experience" className="py-20 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 reveal-animation">
          <h2 className="text-4xl md:text-5xl font-serif font-bold gradient-text mb-6" data-testid="experience-title">
            Professional Journey
          </h2>
          <p className="text-xl text-secondary-foreground max-w-3xl mx-auto" data-testid="experience-subtitle">
            25 months of transformative experience at Larsen & Toubro, working with global clients and cutting-edge power systems
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="reveal-animation"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-background rounded-2xl p-8 border border-border hover:border-luxury transition-all duration-300 relative" data-testid="experience-card">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-luxury mb-2" data-testid="job-title">
                    Engineer, Electrical
                  </h3>
                  <p className="text-lg text-secondary-foreground" data-testid="company-name">
                    Larsen and Toubro Limited, Vadodara
                  </p>
                </div>
                <div className="text-right mt-4 md:mt-0">
                  <p className="text-luxury font-semibold" data-testid="job-duration">July 2022 - July 2024</p>
                  <p className="text-secondary-foreground">25 Months</p>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold text-luxury mb-4">Key Responsibilities</h4>
                  <ul className="space-y-3 text-secondary-foreground">
                    {responsibilities.map((item, index) => (
                      <motion.li 
                        key={index}
                        className="flex items-start"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        data-testid={`responsibility-${index}`}
                      >
                        <item.icon className="text-luxury mr-3 mt-1 flex-shrink-0" size={16} />
                        {item.text}
                      </motion.li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold text-luxury mb-4">Key Achievements</h4>
                  <ul className="space-y-3 text-secondary-foreground">
                    {achievements.map((item, index) => (
                      <motion.li 
                        key={index}
                        className="flex items-start"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        data-testid={`achievement-${index}`}
                      >
                        <item.icon className="text-luxury mr-3 mt-1 flex-shrink-0" size={16} />
                        {item.text}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div className="mt-8 pt-6 border-t border-border">
                <button 
                  className="flex items-center justify-between w-full text-left"
                  onClick={() => setShowClients(!showClients)}
                  data-testid="toggle-clients"
                >
                  <h4 className="text-lg font-semibold text-luxury">International Clients & Projects</h4>
                  <motion.div
                    animate={{ rotate: showClients ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="text-luxury" size={20} />
                  </motion.div>
                </button>
                <motion.div 
                  initial={false}
                  animate={{ 
                    height: showClients ? "auto" : 0,
                    opacity: showClients ? 1 : 0
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="mt-4">
                    <div className="grid md:grid-cols-3 gap-4">
                      {clients.map((client, index) => (
                        <motion.div 
                          key={index}
                          className="bg-secondary p-4 rounded-lg"
                          initial={{ opacity: 0, y: 20 }}
                          animate={showClients ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                          data-testid={`client-${index}`}
                        >
                          <h5 className="font-semibold text-luxury mb-2">{client.name}</h5>
                          <p className="text-sm text-secondary-foreground">{client.description}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
