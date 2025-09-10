import { motion } from "framer-motion";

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
          <motion.p 
            className="text-sm text-secondary-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            data-testid="footer-copyright"
          >
            © 2025 Akshit Mathur.
          </motion.p>
        </div>
      </div>
    </footer>
  );
}
