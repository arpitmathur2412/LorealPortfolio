import { useEffect } from "react";
import FloatingNavigation from "@/components/floating-navigation";
import HeroSection from "@/components/hero-section";
import ExperienceTimeline from "@/components/experience-timeline";
import SkillsShowcase from "@/components/skills-showcase";
import EducationSection from "@/components/education-section";
import ProjectsGallery from "@/components/projects-gallery";
import CertificationsSection from "@/components/certifications-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

export default function Home() {
  useEffect(() => {
    // Initialize reveal animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, observerOptions);

    // Observe all reveal elements
    document.querySelectorAll('.reveal-animation').forEach(el => {
      observer.observe(el);
    });

    // Initialize animations on load
    setTimeout(() => {
      document.querySelectorAll('.reveal-animation').forEach((el, index) => {
        setTimeout(() => {
          if (el.getBoundingClientRect().top < window.innerHeight) {
            el.classList.add('revealed');
          }
        }, index * 100);
      });
    }, 300);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="bg-background text-foreground font-sans min-h-screen">
      <FloatingNavigation />
      <HeroSection />
      <ExperienceTimeline />
      <SkillsShowcase />
      <EducationSection />
      <ProjectsGallery />
      <CertificationsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
