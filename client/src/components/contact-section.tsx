import { motion } from "framer-motion";
import { Mail, Phone, IdCard, GraduationCap, Book, Plane } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "placement@mdi.ac.in",
    testId: "contact-email"
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91-124-4560012",
    testId: "contact-phone"
  },
  {
    icon: IdCard,
    label: "Roll Number",
    value: "25P068",
    testId: "contact-roll"
  },
  {
    icon: GraduationCap,
    label: "Program",
    value: "PGDM '25, MDI Gurgaon",
    testId: "contact-program"
  }
];

const interests = [
  {
    icon: Book,
    title: "Reading",
    description: "Non-fiction & self-help",
    testId: "interest-reading"
  },
  {
    icon: Plane,
    title: "Travelling",
    description: "Cultural exploration",
    testId: "interest-travelling"
  }
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 reveal-animation">
          <h2 className="text-4xl md:text-5xl font-serif font-bold gradient-text mb-6" data-testid="contact-title">
            Let's Connect
          </h2>
          <p className="text-xl text-secondary-foreground max-w-3xl mx-auto" data-testid="contact-subtitle">
            Ready to bring technical excellence and innovative thinking to your dynamic team
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div 
              className="reveal-animation"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-serif font-bold text-luxury mb-8" data-testid="contact-info-title">
                Get In Touch
              </h3>
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <motion.div 
                    key={index}
                    className="flex items-center"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    data-testid={item.testId}
                  >
                    <div className="w-12 h-12 bg-luxury rounded-full flex items-center justify-center mr-4">
                      <item.icon className="text-luxury-foreground" size={20} />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{item.label}</p>
                      <p className="text-secondary-foreground">{item.value}</p>
                    </div>
                  </motion.div>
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
              <h4 className="text-2xl font-serif font-bold text-luxury mb-8" data-testid="interests-title">
                Personal Interests
              </h4>
              <div className="grid grid-cols-1 gap-6">
                {interests.map((interest, index) => (
                  <motion.div 
                    key={index}
                    className="bg-secondary p-6 rounded-lg"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    data-testid={interest.testId}
                  >
                    <div className="flex items-center mb-4">
                      <interest.icon className="text-luxury mr-4" size={24} />
                      <h5 className="text-lg font-semibold">{interest.title}</h5>
                    </div>
                    <p className="text-secondary-foreground">{interest.description}</p>
                    {interest.title === "Reading" && (
                      <p className="text-sm text-secondary-foreground mt-2">
                        Explored various non-fiction books to build self-awareness, critical thinking and lifelong learning habits. 
                        Derived practical insights from self-help books, enhancing decision making skills and personal growth.
                      </p>
                    )}
                    {interest.title === "Travelling" && (
                      <p className="text-sm text-secondary-foreground mt-2">
                        Engaged in travelling as a hobby to unwind and explore historical sites and architectural marvels. 
                        Explored diverse regions across India and Europe, gaining cultural awareness and adaptability.
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}