/*
 * THESIS: A personal collection of software samples, held by the Z·365 clip.
 * OWN-WORLD: White paper, vermilion, Instrument Serif, Manrope, real project images.
 * STORY: Meet zjy365, browse samples, explore the collection, and get in touch.
 * FIRST VIEWPORT: Approved Paper A at 1440px, with the zjy365 masthead and full tab strip.
 * FORM: User-approved A / Fold; Paper p-4-0, artboard QS-0.
 */
import type { Metadata } from "next";
import { DATA } from "@/data/resume";
import { FeaturedWork, type ProjectSample } from "./project-samples";
import styles from "./page.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "https://zjy365.dev/" },
};

const captions = [
  ["Aster", "Kubernetes, closer to home."],
  ["vfx-ui", "A little atmosphere for the web."],
  ["ReplyWink", "Thoughtful replies, in your voice."],
] as const;

const samples: ProjectSample[] = captions.map(([title, caption]) => {
  const project = DATA.projects.find((item) => item.title === title);
  if (!project || !("href" in project)) throw new Error(`Missing featured project: ${title}`);
  const sourceHref = project.links.find((link) => link.type === "Source")?.href;
  return {
    title,
    caption,
    href: project.href,
    sourceHref,
    image: project.image,
    year: project.dates,
    description: project.description,
  };
});

const otherProjects = DATA.projects.filter(
  (project) => !samples.some((sample) => sample.title === project.title),
);

const techStack = ["React", "TypeScript", "Next.js", "Electron", "Expo", "Agent Harness", "MCP"];

function ExternalLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      data-rybbit-event="outbound_click"
      data-rybbit-prop-destination={new URL(href).hostname}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.externalLink} ${className}`}
    >
      {children}
    </a>
  );
}

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: DATA.name,
  url: DATA.url,
  jobTitle: "Full-stack Developer",
  worksFor: {
    "@type": "Organization",
    name: "Sealos",
    url: "https://sealos.io",
  },
  sameAs: [DATA.contact.social.GitHub.url, DATA.contact.social.X.url],
};

export default function Page() {
  return (
    <div className={styles.portfolio} id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <a className={styles.skipLink} href="#intro-title">
        Skip to content
      </a>
      <header className={styles.navigation}>
        <a href="#top" className={styles.wordmark} aria-label="zjy365 home">
          zjy365
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a data-rybbit-event="contact_section_click" href="#contact" className={styles.sayHello}>
            Say hello
          </a>
        </nav>
      </header>
      <main>
        <section className={styles.masthead} aria-labelledby="intro-title">
          <h1 id="intro-title" tabIndex={-1}>
            zjy365<span>.</span>
          </h1>
          <div className={styles.mastheadNote}>
            <p>
              Developer at Sealos.
              <br /> Desktop apps, developer tools,
              <br /> and a few curious experiments.
            </p>
            <p className={styles.alias}>Full-stack · AI Tools</p>
          </div>
        </section>

        <section id="work" className={styles.featured} aria-labelledby="work-title">
          <FeaturedWork projects={samples} avatarUrl={DATA.avatarUrl} />
        </section>

        <section className={styles.benchInvitation} aria-label="Explore more work">
          <p>There’s more on the bench.</p>
          <nav aria-label="More work and social links">
            <a href="#projects">All projects</a>
            <ExternalLink href={DATA.contact.social.GitHub.url}>GitHub</ExternalLink>
            <ExternalLink href={DATA.contact.social.X.url}>X</ExternalLink>
          </nav>
        </section>

        <section id="projects" className={styles.workbench} aria-labelledby="projects-title">
          <div className={styles.sectionHeading}>
            <h2 id="projects-title">Tools, ideas, and other things.</h2>
            <p>A few more entries in the collection.</p>
          </div>
          <ul className={styles.projectIndex}>
            {otherProjects.map((project) => (
              <li key={project.title} className={styles.projectRow}>
                <h3>
                  {"href" in project ? (
                    <ExternalLink href={project.href} className={styles.projectLink}>
                      {project.title}
                    </ExternalLink>
                  ) : (
                    project.title
                  )}
                  {!project.active && <span className={styles.projectStatus}>Archive</span>}
                </h3>
                <p>{project.description}</p>
                <time>{project.dates}</time>
              </li>
            ))}
          </ul>
        </section>

        <section id="about" className={styles.about} aria-labelledby="about-title">
          <div>
            <h2 id="about-title">Behind the things.</h2>
            <p className={styles.aboutSignature}>zjy365 · Sealos</p>
          </div>
          <div className={styles.aboutDetails}>
            <p>
              I’m a full-stack developer and core contributor to{" "}
              <ExternalLink href="https://github.com/labring/sealos" className={styles.inlineLink}>
                Sealos
              </ExternalLink>
              , an open-source cloud OS on Kubernetes, working on the cloud desktop and core console apps. I build web, desktop, and mobile tools, and the harnesses that help AI agents get work done.
            </p>
            <ul className={styles.techStack} aria-label="Technology stack">
              {techStack.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className={styles.contact} aria-labelledby="contact-title">
          <h2 id="contact-title">Have something in mind?</h2>
          <div className={styles.contactMethods}>
            <a
              data-rybbit-event="contact_click"
              data-rybbit-prop-method="email"
              href={DATA.contact.social.email.url}
              className={styles.email}
            >
              {DATA.contact.email}
            </a>
            <div className={styles.socials}>
              <ExternalLink href={DATA.contact.social.GitHub.url}>GitHub</ExternalLink>
              <ExternalLink href={DATA.contact.social.X.url}>X</ExternalLink>
            </div>
          </div>
        </section>
      </main>
      <footer className={styles.footer}>
        <p>zjy365 / Developer at Sealos</p>
        <a href="#top">Back to top</a>
      </footer>
    </div>
  );
}
