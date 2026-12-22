import { useRef } from "react";
import { motion, MotionConfig, useScroll, useTransform } from "framer-motion";
import photo from "@assets/Ben_1763609736848.jpg";

const interests = ["startups", "acquisitions", "AI", "climate tech", "Ironman", "VO2 max", "surf", "Montreal"];

const projects = [
  {
    title: "AI endurance coach (WIP)",
    description: "An app that gives triathletes training plans that adapt as they go.",
    place: "md:col-span-5 md:-rotate-2",
  },
  {
    title: "The Startup Graveyard",
    description: "Why startups die, and what the rest of us can learn from it.",
    link: "https://www.thestartupgraveyard.com/",
    place: "md:col-span-4 md:col-start-7 md:mt-24 md:rotate-2",
  },
  {
    title: "My Substack",
    description: "Tech, startups and markets, plus my yearly predictions.",
    link: "https://benjamincouture.substack.com/",
    place: "md:col-span-5 md:col-start-3 md:-mt-4 md:rotate-1",
  },
];

const elsewhere = [
  { label: "Email", href: "mailto:mbenjamincouture@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/benjamincout/" },
  { label: "X", href: "https://x.com/BenjaminCout" },
];

function Reveal({ children, className, x = 0 }: { children: React.ReactNode; className?: string; x?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x, y: x ? 0 : 40 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const Mark = ({ children }: { children: React.ReactNode }) => (
  <span className="whitespace-nowrap bg-primary px-2 text-primary-foreground">{children}</span>
);

export default function Home() {
  const hero = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const slide = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <MotionConfig reducedMotion="user">
      <main className="overflow-x-clip">
        <header ref={hero} className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:min-h-[88vh] md:grid-cols-12">
          <div className="md:col-span-8">
            <h1 className="text-[13vw] font-semibold leading-[0.95] md:text-8xl">
              {["Benjamin", "Couture"].map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, x: -60 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, delay: i * 0.15 }}
                  className={`block ${i ? "pl-[1.2em] text-primary" : ""}`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>
            <p className="mt-8 text-lg md:text-xl">Venture Builder at Diagram</p>
          </div>
          <motion.div style={{ y: drift }} className="w-56 justify-self-end md:col-span-4 md:w-full md:max-w-xs">
            <motion.img
              src={photo}
              alt="Benjamin Couture"
              initial={{ opacity: 0, rotate: 0 }}
              animate={{ opacity: 1, rotate: 4 }}
              whileHover={{ rotate: -2, scale: 1.03 }}
              transition={{ duration: 0.6 }}
              className="aspect-[4/5] w-full border-2 border-foreground object-cover shadow-[12px_12px_0_hsl(var(--primary))]"
            />
          </motion.div>
        </header>

        <div aria-hidden="true" className="-rotate-1 overflow-hidden whitespace-nowrap bg-foreground py-4 text-background">
          <motion.div style={{ x: slide }}>
            <div className="ticker flex w-max">
              {[0, 1].map((copy) => (
                <span key={copy} className="flex">
                  {interests.map((word) => (
                    <span key={word} className="px-6 text-lg uppercase">
                      {word} <span className="pl-10 text-primary">✳</span>
                    </span>
                  ))}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        <section className="mx-auto max-w-6xl px-6 py-28 md:py-40">
          <Reveal x={-60} className="md:w-3/4">
            <p className="text-2xl leading-snug md:text-4xl md:leading-snug">
              At Diagram, my job is to help build new startups from the ground up, with a focus on
              climate tech and AI.
            </p>
          </Reveal>
          <Reveal x={60} className="mt-16 md:ml-auto md:w-1/2">
            <p className="border-2 border-foreground p-6 leading-relaxed shadow-[10px_10px_0_hsl(var(--primary))]">
              I'm also looking into entrepreneurship through acquisition (ETA): buying an existing
              business and improving it through an AI lens.
            </p>
          </Reveal>
        </section>

        <section className="border-y-2 border-foreground">
          <Reveal className="mx-auto max-w-5xl px-6 py-24 text-center">
            <p className="text-2xl leading-[1.9] md:text-4xl md:leading-[1.9]">
              Previously, I led growth &amp; operations for two consumer startups, one in
              crypto and one in AI, passing{" "}
              <Mark>500k users</Mark>, cracking the <Mark>App Store Top 100</Mark> and making{" "}
              <Mark>six figures</Mark> a year.
            </p>
            <p className="mt-8 text-muted-foreground">I've spent 5+ years in finance and tech.</p>
          </Reveal>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-28">
          <h2 className="mb-12 text-3xl font-semibold md:text-5xl">Side projects</h2>
          <div className="grid gap-10 md:grid-cols-12">
            {projects.map(({ title, description, link, place }) => {
              const Tag = link ? "a" : "div";
              return (
                <Reveal key={title} className={place}>
                  <Tag
                    {...(link && { href: link, target: "_blank", rel: "noopener noreferrer" })}
                    className="block h-full border-2 border-foreground bg-background p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-[10px_10px_0_hsl(var(--primary))]"
                  >
                    <h3 className="mb-3 text-xl font-semibold">
                      {title} {link && <span className="text-primary">↗</span>}
                    </h3>
                    <p className="leading-relaxed text-muted-foreground">{description}</p>
                  </Tag>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-28">
          <Reveal className="md:ml-auto md:w-2/3">
            <svg viewBox="0 0 400 24" className="mb-6 w-full text-primary" aria-hidden="true">
              <motion.path
                d="M0 12 Q25 0 50 12 T100 12 T150 12 T200 12 T250 12 T300 12 T350 12 T400 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, ease: "easeInOut" }}
              />
            </svg>
            <p className="text-xl leading-relaxed md:text-2xl md:leading-relaxed">
              I live in Montreal. When I'm not on my laptop, I'm probably training for an Ironman or
              chasing waves on some remote beach.
            </p>
          </Reveal>
        </section>

        <footer className="bg-foreground text-background">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-4xl font-semibold md:text-7xl">Get in touch</h2>
            <p className="mt-6 text-lg">Always happy to talk startups, business, VO2 max or surf spots.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              {elsewhere.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                  className="border-2 border-background px-6 py-3 transition-colors hover:border-primary hover:bg-primary"
                >
                  {label}
                </a>
              ))}
            </div>
            <p className="mt-16 text-sm opacity-60">© {new Date().getFullYear()} Benjamin Couture</p>
          </div>
        </footer>
      </main>
    </MotionConfig>
  );
}
