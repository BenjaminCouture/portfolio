import photo from "@assets/Ben_1763609736848.jpg";

const projects = [
  {
    title: "An AI endurance coach",
    description:
      "An app that gives triathletes training plans that adapt as they go. Building it now.",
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

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="underline decoration-primary/40 decoration-2 underline-offset-4 hover:text-primary hover:decoration-primary"
    >
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16 md:py-24 text-lg leading-relaxed">
      <header className="flex flex-col-reverse gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-4xl md:text-5xl leading-[1.05]">Benjamin Couture</h1>
          <p className="mt-3 text-xl text-muted-foreground">Venture Builder at Diagram</p>
        </div>
        <img
          src={photo}
          alt="Benjamin Couture"
          className="w-40 h-48 object-cover rounded-2xl rotate-2"
        />
      </header>

      <div className="mt-10 space-y-5">
        <p>
          At Diagram, my job is to help build new startups from the ground up, with a
          focus on climate tech and AI.
        </p>
        <p>
          I'm also looking into entrepreneurship through acquisition (ETA): buying an
          existing business and improving it through an AI lens.
        </p>
        <p>
          I've built two consumer tech products, one in crypto and one in AI, passing 500k
          users, cracking the App Store Top 100 and making six figures a year. I've spent
          5+ years in finance and tech.
        </p>
        <p>
          I live in Montreal. When I'm not on my laptop, I'm probably training for an
          Ironman or chasing waves on some remote beach.
        </p>
      </div>

      <section className="mt-16">
        <h2 className="text-2xl mb-6">Side projects</h2>
        <ul className="space-y-6">
          {projects.map((project) => (
            <li key={project.title}>
              <h3 className="text-lg font-semibold">
                {project.link ? (
                  <TextLink href={project.link}>{project.title}</TextLink>
                ) : (
                  project.title
                )}
              </h3>
              <p className="text-muted-foreground">{project.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl mb-4">Get in touch</h2>
        <p>Always happy to talk startups, business, VO2 max or surf spots.</p>
        <p className="mt-4 flex gap-6">
          {elsewhere.map((item) => (
            <TextLink key={item.label} href={item.href}>
              {item.label}
            </TextLink>
          ))}
        </p>
      </section>

      <footer className="mt-20 text-sm text-muted-foreground">
        © {new Date().getFullYear()} Benjamin Couture
      </footer>
    </main>
  );
}
