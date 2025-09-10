import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary to-background"></div>
      <div className="absolute inset-0 opacity-10">
        <motion.div 
          className="absolute top-1/4 left-1/4 w-64 h-64 border border-luxury rounded-full"
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-1/4 right-1/4 w-48 h-48 border border-accent rounded-full"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5
          }}
        />
      </div>
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.div 
          className="reveal-animation"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.h1 
            className="text-5xl md:text-7xl font-serif font-bold mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="gradient-text" data-testid="hero-name">Akshit Mathur</span>
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl text-secondary-foreground mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            data-testid="hero-title"
          >
            Electrical Engineer turned Innovation Catalyst
          </motion.p>
          <motion.p 
            className="text-lg text-secondary-foreground mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            data-testid="hero-description"
          >
            Ex-L&T Engineer | UG Rank 6 Holder | 2x IEEE Published Author
            <br />
            <span className="text-luxury">Transforming Technical Excellence into Creative Solutions</span>
          </motion.p>
          <motion.div 
            className="flex flex-wrap justify-center gap-4 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <span className="px-4 py-2 bg-secondary rounded-full text-sm" data-testid="badge-experience">25 Months L&T Experience</span>
            <span className="px-4 py-2 bg-secondary rounded-full text-sm" data-testid="badge-publications">IEEE Publications</span>
            <span className="px-4 py-2 bg-secondary rounded-full text-sm" data-testid="badge-expertise">Power Systems Expert</span>
          </motion.div>
          <motion.div 
            className="flex justify-center space-x-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <a
              href="/attached_assets/akshit_mathur_resume.pdf"
              download="Akshit_Mathur_Resume.pdf"
              className="bg-luxury text-luxury-foreground px-8 py-3 rounded-full font-semibold hover:bg-opacity-90 transition-all duration-300 inline-block"
              data-testid="button-download-resume"
            >
              Download Resume
            </a>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="border border-luxury text-luxury px-8 py-3 rounded-full font-semibold hover:bg-luxury hover:text-luxury-foreground transition-all duration-300"
              data-testid="button-contact"
            >
              Get In Touch
            </button>
            <button
              onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}
              className="border border-luxury text-luxury px-8 py-3 rounded-full font-semibold hover:bg-luxury hover:text-luxury-foreground transition-all duration-300"
              data-testid="button-experience"
            >
              View Experience
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
