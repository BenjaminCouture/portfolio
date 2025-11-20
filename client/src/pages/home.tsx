import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Linkedin, TrendingUp, Globe, Briefcase, MapPin } from "lucide-react";
import heroImage from "@assets/Ben_1763609736848.jpg";
import { ProjectCard } from "@/components/project-card";

// Custom X (Twitter) Logo component since standard icons might be the old bird
const XLogo = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    aria-hidden="true" 
    className={className} 
    fill="currentColor"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export default function Home() {
  const projects = [
    {
      title: "AI Endurance Coach",
      category: "AI Consumer App",
      description: "Building an AI-powered consumer app that helps triathletes achieve their goals through personalized, adaptive training plans."
    },
    {
      title: "The Startup Graveyard",
      category: "Writing & Research",
      description: "Writing about startup failures, lessons learned, and insights from the entrepreneurial journey to help founders avoid common pitfalls.",
      link: "https://www.thestartupgraveyard.com/"
    },
    {
      title: "Substack",
      category: "Newsletter",
      description: "Writing about tech, startups, and markets. I like making yearly predictions.",
      link: "https://benjamincouture.substack.com/"
    }
  ];

  const expertise = [
    { icon: <TrendingUp className="w-5 h-5" />, label: "Fintech", desc: "Financial Innovation" },
    { icon: <Globe className="w-5 h-5" />, label: "Climatetech", desc: "Sustainable Solutions" },
    { icon: <Briefcase className="w-5 h-5" />, label: "AI", desc: "Applied Machine Learning" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-sm border-b border-white/5">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-serif text-xl tracking-tight">
            benjamin<span className="text-primary">.</span>
          </div>
          <div className="hidden md:flex gap-10 text-sm font-sans tracking-wide uppercase text-muted-foreground/80">
            <a href="#work" className="hover:text-foreground transition-colors">Work</a>
            <a href="#about" className="hover:text-foreground transition-colors">About</a>
            <a href="#connect" className="hover:text-foreground transition-colors">Connect</a>
          </div>
          <Button asChild variant="outline" className="rounded-none border-white/20 hover:bg-white/5 hover:text-primary transition-colors font-sans uppercase text-xs tracking-widest px-6">
            <a href="mailto:mbenjamincouture@gmail.com">Get in touch</a>
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        <div className="container mx-auto px-6 grid md:grid-cols-[1.2fr_0.8fr] gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-10"
          >
            <div className="inline-block border-l-2 border-primary pl-4 py-1">
              <p className="font-sans text-sm uppercase tracking-widest text-muted-foreground">
                Venture Builder & Operator
              </p>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif leading-[1.1]">
              I help build products <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-amber-200 to-primary italic font-light">from 0 to 1.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-xl leading-relaxed">
              Chief of Staff at Diagram. Helping launch startups across fintech, climatetech, and AI. 
              Led growth for an app that hit 500k+ users.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative hidden md:block h-[600px] w-full"
          >
            <div className="absolute inset-0 border border-white/5 z-10" />
            <div className="absolute -inset-4 border border-primary/20 z-0" />
            <img 
              src={heroImage} 
              alt="Benjamin Couture" 
              className="w-full h-full object-cover transition-all duration-1000 ease-in-out"
            />
          </motion.div>
        </div>
      </section>

      {/* Expertise / Focus */}
      <section className="py-24 border-t border-white/5 bg-white/[0.02]">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            {expertise.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="space-y-4 group"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 text-primary group-hover:bg-primary group-hover:text-black transition-colors duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-serif">{item.label}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Works */}
      <section id="work" className="py-32">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Selected Initiatives</h2>
            <p className="text-muted-foreground max-w-lg text-lg">
              Side projects and initiatives I'm passionate about, ranging from consumer apps to industry analysis.
            </p>
          </motion.div>

          <div className="flex flex-col">
            {projects.map((project, index) => (
              <ProjectCard 
                key={index}
                index={index}
                {...project}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 bg-[#080808]">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-serif leading-tight">
              Building ventures while pursuing <span className="text-primary italic">personal passions.</span>
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground font-light leading-relaxed">
              <p>
                I work at the intersection of product strategy, growth, and execution. 
                With 5+ years in finance and tech, I've developed a structured approach to 
                validating and scaling new business ideas.
              </p>
              <p>
                When I'm not working on startups, you'll find me training for half 
                Ironmans or finding balance on the waves. I believe that the discipline 
                of endurance sports translates directly to the persistence needed in venture building.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-6 pt-8">
              <div className="p-6 border border-white/5 bg-white/[0.02]">
                <h4 className="font-serif text-2xl mb-2">500k+</h4>
                <p className="text-sm text-muted-foreground uppercase tracking-wider">Users Acquired</p>
              </div>
              <div className="p-6 border border-white/5 bg-white/[0.02]">
                <h4 className="font-serif text-2xl mb-2">Top 100</h4>
                <p className="text-sm text-muted-foreground uppercase tracking-wider">App Store Rank</p>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-[4/5] bg-neutral-900 border border-white/5 p-8 flex flex-col justify-between">
              <div className="space-y-2">
                <MapPin className="text-primary mb-4" />
                <h3 className="font-serif text-2xl">Based in Canada</h3>
                <p className="text-muted-foreground">Operating Globally</p>
              </div>
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-serif text-lg">Endurance Sports</span>
                  <span className="text-muted-foreground text-sm">1/2 Ironman</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-serif text-lg">Surfing</span>
                  <span className="text-muted-foreground text-sm">Enthusiast</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-serif text-lg">Writing</span>
                  <span className="text-muted-foreground text-sm">Startup Theory</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="connect" className="py-32 border-t border-white/5">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-7xl font-serif mb-8">Let's connect.</h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto font-light">
            Have a project in mind? I'm always open to discussing new opportunities, 
            creative ideas, or just having a chat.
          </p>
          
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <Button asChild size="lg" className="h-16 px-10 text-lg rounded-none bg-white text-black hover:bg-white/90">
              <a href="mailto:mbenjamincouture@gmail.com">
                <Mail className="mr-2 w-5 h-5" /> Send me a message
              </a>
            </Button>
            
            <div className="flex gap-6 px-8">
              <a href="https://www.linkedin.com/in/benjamincout/" target="_blank" rel="noopener noreferrer" className="p-4 border border-white/10 hover:border-primary hover:text-primary transition-all duration-300">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="https://x.com/BenjaminCout" target="_blank" rel="noopener noreferrer" className="p-4 border border-white/10 hover:border-primary hover:text-primary transition-all duration-300">
                <XLogo className="w-6 h-6" />
              </a>
            </div>
          </div>

          <div className="mt-32 text-sm text-muted-foreground/40 font-sans tracking-widest uppercase">
            © 2025 Benjamin Couture. All rights reserved.
          </div>
        </div>
      </section>
    </div>
  );
}
