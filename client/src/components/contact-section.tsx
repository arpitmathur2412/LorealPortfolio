import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Phone, IdCard, GraduationCap, Book, Plane } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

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
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "L'Oréal Opportunity Discussion",
    message: "I'm interested in discussing opportunities at L'Oréal..."
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    toast({
      title: "Message Sent!",
      description: "Thank you for your interest. I'll get back to you soon.",
    });

    setFormData({
      name: "",
      email: "",
      subject: "L'Oréal Opportunity Discussion",
      message: "I'm interested in discussing opportunities at L'Oréal..."
    });

    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 reveal-animation">
          <h2 className="text-4xl md:text-5xl font-serif font-bold gradient-text mb-6" data-testid="contact-title">
            Let's Connect
          </h2>
          <p className="text-xl text-secondary-foreground max-w-3xl mx-auto" data-testid="contact-subtitle">
            Ready to bring technical excellence and innovative thinking to L'Oréal's dynamic team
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
              
              <div className="mt-12">
                <h4 className="text-lg font-serif font-bold text-luxury mb-4" data-testid="interests-title">
                  Personal Interests
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  {interests.map((interest, index) => (
                    <motion.div 
                      key={index}
                      className="bg-secondary p-4 rounded-lg"
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      data-testid={interest.testId}
                    >
                      <interest.icon className="text-luxury mb-2" size={20} />
                      <p className="text-sm font-semibold">{interest.title}</p>
                      <p className="text-xs text-secondary-foreground">{interest.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              className="reveal-animation"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-secondary rounded-2xl p-8 border border-border">
                <h3 className="text-2xl font-serif font-bold text-luxury mb-6" data-testid="contact-form-title">
                  Send a Message
                </h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                      Your Name
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your name"
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:border-luxury focus:outline-none transition-colors duration-300"
                      required
                      data-testid="input-name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your.email@company.com"
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:border-luxury focus:outline-none transition-colors duration-300"
                      required
                      data-testid="input-email"
                    />
                  </div>
                  <div>
                    <Label htmlFor="subject" className="block text-sm font-semibold text-foreground mb-2">
                      Subject
                    </Label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:border-luxury focus:outline-none transition-colors duration-300"
                      required
                      data-testid="input-subject"
                    />
                  </div>
                  <div>
                    <Label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:border-luxury focus:outline-none transition-colors duration-300 resize-none"
                      required
                      data-testid="textarea-message"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-luxury text-luxury-foreground py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-300 disabled:opacity-50"
                    data-testid="button-submit"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
