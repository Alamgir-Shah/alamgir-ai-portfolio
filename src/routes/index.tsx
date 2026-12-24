import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, Bot, Braces, Code2, Globe, Mail } from "lucide-react";

import { ContactForm } from "@/components/ContactForm";
import { Button } from "@/components/ui/button";

// Placeholder until the real address is provided.
const EMAIL = "your-email@example.com";

const TITLE = "Alamgir Shah — AI Automation & Chatbot Developer";
const DESCRIPTION =
  "Portfolio of Alamgir Shah, a Computer Science student and AI Automation & Chatbot Developer working with Python, C++, AI chatbots and web coding.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const skills = [
  {
    icon: Code2,
    name: "Python",
    text: "Scripts, automations and the logic behind AI-powered tools.",
  },
  {
    icon: Braces,
    name: "C++",
    text: "Solid programming fundamentals, data structures and problem solving.",
  },
  {
    icon: Bot,
    name: "AI Chatbots",
    text: "Conversational assistants that answer questions and automate routine work.",
  },
  {
    icon: Globe,
    name: "Web Coding",
    text: "Clean, responsive pages that work well on any screen.",
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-10 border-b border-border/60 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <a href="#top" className="font-display text-lg font-semibold tracking-tight">
            Alamgir Shah
          </a>
          <nav aria-label="Sections" className="flex items-center gap-5 text-sm sm:gap-8">
            <a href="#skills" className="text-muted-foreground transition-colors hover:text-foreground">
              Skills
            </a>
            <a href="#contact" className="text-muted-foreground transition-colors hover:text-foreground">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto max-w-5xl px-6 pt-20 pb-24 sm:pt-32 sm:pb-36">
          <p className="font-mono text-xs tracking-[0.2em] text-primary uppercase sm:text-sm">
            Computer Science Student
          </p>
          <h1 className="mt-5 font-display text-5xl leading-[1.05] font-bold tracking-tight sm:text-7xl md:text-8xl">
            Alamgir Shah
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            I'm a Computer Science student and{" "}
            <span className="font-medium text-foreground">AI Automation &amp; Chatbot Developer</span>
            . I build chatbots and automations that take repetitive work off people's hands.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href="#contact">Get in touch</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#skills">
                View skills <ArrowDown className="size-4" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </section>

        <section id="skills" className="scroll-mt-16 border-y border-border bg-muted/60">
          <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
            <p className="font-mono text-xs tracking-[0.2em] text-primary uppercase">Skills</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              What I work with
            </h2>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {skills.map(({ icon: Icon, name, text }) => (
                <li
                  key={name}
                  className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50"
                >
                  <span className="flex size-10 items-center justify-center rounded-lg bg-secondary text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold">{name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="scroll-mt-16">
          <div className="mx-auto grid max-w-5xl gap-12 px-6 py-20 sm:py-24 md:grid-cols-[1fr_1.3fr]">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-primary uppercase">Contact</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Let's talk
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Have a project or a question? Send a message with the form, or email me directly.
              </p>
              <a
                href={`mailto:${EMAIL}`}
                className="mt-6 inline-flex max-w-full items-center gap-2 font-medium text-primary underline-offset-4 hover:underline"
              >
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{EMAIL}</span>
              </a>
            </div>
            <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-5xl px-6 py-8 text-sm text-muted-foreground">
          © {new Date().getFullYear()} Alamgir Shah
        </div>
      </footer>
    </div>
  );
}
