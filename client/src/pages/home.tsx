import { motion, MotionConfig } from "framer-motion";
import photo from "@assets/Ben_1763609736848.jpg";

const projects = [
  {
    title: "AI endurance coach (WIP)",
    description: "An app that gives triathletes training plans that adapt as they go.",
  },
  {
    title: "The Startup Graveyard",
    description: "Why startups die, and what the rest of us can learn from it.",
    link: "https://www.thestartupgraveyard.com/",
  },
  {
    title: "My Substack",
    description: "Tech, startups and markets, plus my yearly predictions.",
    link: "https://benjamincouture.substack.com/",
  },
];

const elsewhere = [
  { label: "Email", href: "mailto:mbenjamincouture@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/benjamincout/" },
  { label: "X", href: "https://x.com/BenjaminCout" },
];

function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const linkStyle = "underline decoration-primary/40 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="mx-auto max-w-4xl px-6 py-16 text-[15px] leading-7 md:py-28">
        <header className="flex items-start justify-between gap-6">
          <Reveal>
            <h1 className="text-3xl md:text-4xl">Benjamin Couture</h1>
            <p className="mt-2 text-muted-foreground">Venture Builder at Diagram</p>
          </Reveal>
          <Reveal delay={0.15} className="shrink-0">
            <img src={photo} alt="Benjamin Couture" className="h-32 w-28 rounded-lg object-cover md:h-48 md:w-40" />
          </Reveal>
        </header>

        <div className="mt-16 space-y-8 md:mt-24">
          <Reveal className="md:w-3/5">
            <p>
              At Diagram, my job is to help build new startups from the ground up, with a focus on
              climate tech and AI.
            </p>
          </Reveal>
          <Reveal className="md:ml-auto md:w-3/5">
            <p>
              I'm also looking into entrepreneurship through acquisition (ETA): buying an existing
              business and improving it through an AI lens.
            </p>
          </Reveal>
          <Reveal className="md:w-3/5">
            <p>
              Previously, I led growth &amp; operations for two consumer startups, one in crypto and
              one in AI, passing 500k users, cracking the App Store Top 100 and making six figures a
              year. I've spent 5+ years in finance and tech.
            </p>
          </Reveal>
        </div>

        <section className="mt-24 md:mt-32">
          <h2 className="mb-8 text-muted-foreground">Side projects</h2>
          <ul className="grid gap-8 md:grid-cols-3">
            {projects.map(({ title, description, link }, i) => (
              <li key={title}>
                <Reveal delay={i * 0.12} className="h-full border-t border-border pt-4">
                  <h3 className="mb-2 font-semibold">
                    {link ? (
                      <a href={link} target="_blank" rel="noopener noreferrer" className={linkStyle}>
                        {title}
                      </a>
                    ) : (
                      title
                    )}
                  </h3>
                  <p className="text-muted-foreground">{description}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        <Reveal className="mt-24 md:ml-auto md:mt-32 md:w-3/5">
          <svg viewBox="0 0 64 12" className="mb-4 w-16 text-primary" aria-hidden="true">
            <motion.path
              d="M0 6 Q8 0 16 6 T32 6 T48 6 T64 6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
            />
          </svg>
          <p>
            I live in Montreal. When I'm not on my laptop, I'm probably training for an Ironman or
            chasing waves on some remote beach.
          </p>
        </Reveal>

        <footer className="mt-24 md:mt-32">
          <h2 className="mb-2 text-muted-foreground">Get in touch</h2>
          <p>Always happy to talk startups, business, VO2 max or surf spots.</p>
          <p className="mt-4 flex gap-6">
            {elsewhere.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                className={linkStyle}
              >
                {label}
              </a>
            ))}
          </p>
          <p className="mt-16 text-xs text-muted-foreground">© {new Date().getFullYear()} Benjamin Couture</p>
        </footer>
      </main>
    </MotionConfig>
  );
}
