import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Linkedin, Twitter, Github, ChevronDown } from "lucide-react";
import avatarImage from "@assets/generated_images/Stylized_3D_abstract_avatar_for_a_developer_portfolio._30c25510.png";
import { ProjectCard as ProjectCardComponent } from "@/components/project-card";

export default function Home() {
  const projects = [
    {
      title: "Nebula Dashboard",
      description: "A high-performance analytics platform visualizing real-time data streams with WebGL.",
      tags: ["React", "Three.js", "Node.js", "WebSockets"],
      link: "#",
      github: "#"
    },
    {
      title: "Vortex UI",
      description: "An open-source component library focused on glassmorphism and fluid animations.",
      tags: ["TypeScript", "Tailwind CSS", "Framer Motion"],
      link: "#",
      github: "#"
    },
    {
      title: "Echo Chat",
      description: "End-to-end encrypted messaging application with decentralized storage.",
      tags: ["Rust", "React Native", "IPFS"],
      link: "#",
      github: "#"
    },
    {
      title: "Lumina CMS",
      description: "Headless CMS built for static site generators with live visual editing.",
      tags: ["Next.js", "GraphQL", "PostgreSQL"],
      link: "#",
      github: "#"
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-display text-xl font-bold tracking-tighter">
            benjamin<span className="text-primary">.dev</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-muted-foreground">
            <a href="#about" className="hover:text-foreground transition-colors">About</a>
            <a href="#projects" className="hover:text-foreground transition-colors">Projects</a>
            <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
          </div>
          <Button variant="outline" className="border-white/10 hover:bg-white/5">
            Download CV
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background to-background opacity-50 z-0" />
        
        <div className="container mx-auto px-6 z-10 grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm mb-6 text-primary-foreground">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
              Available for freelance
            </div>
            <h1 className="text-5xl md:text-7xl font-bold font-display leading-tight mb-6">
              Building digital <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-400 glow-text">
                experiences
              </span>
              <br /> that matter.
            </h1>
            <p className="text-xl text-muted-foreground max-w-lg mb-8 leading-relaxed">
              I'm Benjamin, a Full Stack Developer specializing in building exceptional digital experiences. I merge technical expertise with design sensibilities.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8">
                View Work <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10 rounded-full">
                Contact Me
              </Button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center"
          >
            <div className="relative w-80 h-80 md:w-96 md:h-96">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary to-cyan-400 rounded-full blur-3xl opacity-20 animate-pulse" />
              <img 
                src={avatarImage} 
                alt="Benjamin's Avatar" 
                className="relative w-full h-full object-cover rounded-3xl border border-white/10 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500"
              />
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-muted-foreground"
        >
          <ChevronDown />
        </motion.div>
      </section>

      {/* About / Skills Section */}
      <section id="about" className="py-24 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Tech Stack & Tools</h2>
            <p className="text-muted-foreground">
              I work with a modern suite of tools to bring creative visions to life. 
              Focusing on performance, accessibility, and scalability.
            </p>
          </div>
          
          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 text-center"
          >
            {["React", "TypeScript", "Node.js", "Next.js", "Tailwind", "PostgreSQL", "AWS", "Framer Motion"].map((skill) => (
              <motion.div 
                key={skill}
                variants={item}
                className="p-4 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 transition-colors"
              >
                <h3 className="font-semibold text-lg">{skill}</h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Featured Projects</h2>
              <p className="text-muted-foreground max-w-xl">
                A selection of projects that showcase my passion for building clean, 
                efficient, and user-centric solutions.
              </p>
            </div>
            <Button variant="ghost" className="hidden md:flex">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <ProjectCardComponent 
                key={index}
                index={index}
                {...project}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 z-0" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-bold font-display mb-8">Let's work together.</h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Have a project in mind? I'm always open to discussing new opportunities, 
            creative ideas, or just having a chat.
          </p>
          <Button size="lg" className="h-16 px-8 text-lg rounded-full bg-foreground text-background hover:bg-foreground/90">
            <Mail className="mr-2" /> Get in Touch
          </Button>

          <div className="mt-20 flex justify-center gap-8 text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors"><Github size={24} /></a>
            <a href="#" className="hover:text-foreground transition-colors"><Linkedin size={24} /></a>
            <a href="#" className="hover:text-foreground transition-colors"><Twitter size={24} /></a>
          </div>
          
          <div className="mt-12 text-sm text-muted-foreground/50">
            © 2025 Benjamin Couture. All rights reserved.
          </div>
        </div>
      </section>
    </div>
  );
}
