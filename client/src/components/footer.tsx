import { motion } from "framer-motion";
import { Linkedin, Github, Mail } from "lucide-react";

const socialLinks = [
  {
    icon: Linkedin,
    href: "#",
    bgColor: "bg-luxury",
    hoverColor: "hover:bg-opacity-80",
    testId: "social-linkedin"
  },
  {
    icon: Github,
    href: "#",
    bgColor: "bg-accent",
    hoverColor: "hover:bg-opacity-80",
    testId: "social-github"
  },
  {
    icon: Mail,
    href: "#",
    bgColor: "bg-green-500",
    hoverColor: "hover:bg-opacity-80",
    testId: "social-email"
  }
];

export default function Footer() {
  return (
    <footer className="bg-secondary py-12 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <motion.h3 
            className="text-2xl font-serif font-bold gradient-text mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            data-testid="footer-name"
          >
            Akshit Mathur
          </motion.h3>
          <motion.p 
            className="text-secondary-foreground mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            data-testid="footer-tagline"
          >
            Transforming Technical Excellence into Creative Solutions
          </motion.p>
          <motion.div 
            className="flex justify-center space-x-6 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            {socialLinks.map((link, index) => (
              <motion.a 
                key={index}
                href={link.href}
                className={`w-12 h-12 ${link.bgColor} rounded-full flex items-center justify-center ${link.hoverColor} transition-all duration-300`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                data-testid={link.testId}
              >
                <link.icon className="text-white" size={20} />
              </motion.a>
            ))}
          </motion.div>
          <motion.p 
            className="text-sm text-secondary-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            data-testid="footer-copyright"
          >
            © 2025 Akshit Mathur. Designed for L'Oréal Application.
          </motion.p>
        </div>
      </div>
    </footer>
  );
}
