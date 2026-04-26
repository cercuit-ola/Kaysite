import { createFileRoute } from "@tanstack/react-router";
import { Compass, Sparkles, Newspaper, Globe, Mic, Handshake, Lightbulb, Mail, Instagram, Menu } from "lucide-react";
import portrait from "@/assets/founder-portrait.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kay — Entrepreneur. Founder." },
      { name: "description", content: "Kay is an entrepreneur and founder building brands at the intersection of lifestyle, media, and impact." },
    ],
  }),
  component: Index,
});

const navLinks = [
  { href: "#journey", label: "Journey" },
  { href: "#manifesto", label: "Manifesto" },
  { href: "#process", label: "Process" },
  { href: "#work-with-me", label: "Work with me" },
];

const featuredLogos = [
  "Good Morning America",
  "USA Today",
  "Essence",
  "CNBC",
  "People",
  "Travel Noire",
  "Business Insider",
  "Yahoo News",
  "NerdWallet",
];

function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur border-b border-primary/30">
      <nav className="mx-auto max-w-6xl px-6 h-20 flex items-center justify-between">
        <a href="#top" className="font-serif text-xl tracking-[0.25em] text-primary font-semibold">
          KAY
        </a>
        <ul className="hidden md:flex items-center gap-10 text-xs uppercase tracking-[0.25em] text-muted-foreground">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-foreground transition">{l.label}</a>
            </li>
          ))}
        </ul>
        <a href="#connect" className="hidden md:inline-flex items-center justify-center border border-foreground text-foreground px-5 py-2 text-xs uppercase tracking-[0.25em] hover:bg-foreground hover:text-background transition">
          Inquire
        </a>
        <details className="group relative md:hidden">
          <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center border border-primary text-primary transition hover:bg-primary hover:text-primary-foreground [&::-webkit-details-marker]:hidden" aria-label="Open navigation menu">
            <Menu className="h-5 w-5" />
          </summary>
          <div className="absolute right-0 top-14 w-64 border border-primary bg-background p-5 shadow-2xl">
            <ul className="space-y-4 text-xs uppercase tracking-[0.22em] text-muted-foreground">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="block hover:text-primary transition">{l.label}</a>
                </li>
              ))}
            </ul>
            <a href="#connect" className="mt-5 flex items-center justify-center border border-foreground text-foreground px-5 py-3 text-xs uppercase tracking-[0.22em] hover:bg-foreground hover:text-background transition">
              Inquire
            </a>
          </div>
        </details>
      </nav>
    </header>
  );
}

function Index() {
  return (
    <div id="top" className="min-h-screen bg-background text-foreground scroll-smooth">
      <Nav />
      {/* HERO */}
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16 items-center">
          <div>
            <h1 className="font-serif text-4xl md:text-6xl font-semibold leading-[1.05] text-primary tracking-tight">
              Kay.<br />Entrepreneur.<br />Founder.
            </h1>
              <div className="mt-8 max-w-xl space-y-5 text-base leading-relaxed text-muted-foreground">
                <p>
                  I build and lead businesses across travel, media, and impact — creating experiences, platforms, and opportunities that connect people, culture, and possibility around the world.
                </p>
                <p>
                  I don’t just talk about living differently — I’ve built a life and business around it.
                </p>
              </div>
          </div>
          <div className="relative">
            <div
              className="relative overflow-hidden bg-foreground shadow-2xl"
              style={{ borderRadius: "2.5rem 0.5rem 2.5rem 0.5rem" }}
            >
              <img
                src={portrait}
                alt="Kay, entrepreneur and founder, portrait"
                width={896}
                height={1024}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* THE JOURNEY */}
      <section id="journey" className="mx-auto max-w-6xl px-6 py-20 scroll-mt-24">
        <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
          <h2 className="font-serif text-3xl text-primary">The Journey</h2>
          <div className="space-y-6 text-base leading-relaxed text-muted-foreground max-w-2xl">
            <p>
              I’m Kay, an entrepreneur, founder, and philanthropist building across travel, media, and impact.
            </p>
            <p>
              After traveling to over 70 countries with kids in tow, I turned lived experience into a global ecosystem, building businesses, platforms, and experiences that help people live with intention, build freedom, and see the world differently.
            </p>
            <p>
              My journey wasn’t mapped out, it was shaped through experience, perspective, and a decision to live life on my own terms. Over time, that became more than just a lifestyle, it became the foundation for everything I build.
            </p>
            <p>
              Today, my work sits at the intersection of travel, lifestyle, and global experiences — creating opportunities for people to explore more, think differently, and expand how they see the world.
            </p>
            <p>
              As the founder of multiple brands, I focus on building platforms and experiences that connect people, culture, and possibility across the world.
            </p>
          </div>
        </div>
      </section>

      <Divider />

      {/* FEATURED IN */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-center text-xs uppercase tracking-[0.3em] text-muted-foreground mb-8">Featured in</p>
        <div className="overflow-hidden border-y border-primary/30 py-6" aria-label="Featured publications">
          <div className="featured-marquee-track flex w-max items-center gap-10 font-serif text-xl text-foreground/70">
            {[...featuredLogos, ...featuredLogos].map((logo, index) => (
              <span key={`${logo}-${index}`} className="flex items-center gap-10 whitespace-nowrap">
                <span>{logo}</span>
                <span className="text-primary" aria-hidden="true">•</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* FOCUS AREAS */}
      <section id="focus" className="mx-auto max-w-6xl px-6 py-20 scroll-mt-24">
        <h2 className="font-serif text-3xl text-primary mb-12 text-center">What I do</h2>
        <div className="grid gap-8 sm:grid-cols-2">
          <FocusItem icon={<Compass className="h-5 w-5" />} title="Travel" desc="Curating global experiences that redefine modern exploration." />
          <FocusItem icon={<Sparkles className="h-5 w-5" />} title="Lifestyle" desc="Building brands that elevate everyday routines into intentional rituals." />
          <FocusItem icon={<Newspaper className="h-5 w-5" />} title="Media" desc="Creating compelling narratives that inspire and educate audiences worldwide." />
          <FocusItem icon={<Globe className="h-5 w-5" />} title="Impact" desc="Driving philanthropic initiatives that create sustainable community change." />
        </div>
        <div className="mt-12 flex justify-center">
          <a href="#process" className="inline-flex items-center justify-center bg-primary text-primary-foreground px-7 py-3 text-sm tracking-wide uppercase hover:bg-primary/90 transition">
            Explore my work
          </a>
        </div>
      </section>

      {/* PHILOSOPHY BAND */}
      <section id="manifesto" className="bg-primary text-primary-foreground py-24 scroll-mt-24">
        <div className="mx-auto max-w-6xl px-6 grid gap-12 md:grid-cols-2 items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] opacity-80 mb-6">Philosophy</p>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight">
              I believe life is meant to be experienced, not followed.
            </h2>
            <p className="mt-10 text-xs uppercase tracking-[0.25em] opacity-70">
              Expertise · Lifestyle · Roster · Media · Belief
            </p>
          </div>
          <ul className="space-y-5 md:pt-4">
            <Belief text="That education goes beyond classrooms." />
            <Belief text="That freedom is something you build." />
            <Belief text="That exposure changes everything." />
          </ul>
        </div>
      </section>

      {/* CREDENTIALS GRID */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4 border border-border">
          <Stat title="Bachelor's & Master's" body="Background in education." />
          <Stat title="70+ Countries" body="Traveled to 70+ countries and counting — still curious." />
          <Stat title="Intentional Living" body="Built a life centered around freedom and intentional living." />
          <Stat title="Founder & CEO" body="Building a global ecosystem across travel, media, and impact." />
          <Stat title="Multiple Brands" body="Built and scaled multiple brands across lifestyle, travel, and digital media." />
          <Stat title="$200,000+ Debt Paid" body="Paid off and freed for a freedom-based lifestyle." />
          <Stat title="Community Impact" body="Creator of global travel experiences, coach programs, and community initiatives." />
          <Stat title="Global Media" body="Featured in Good Morning America, USA Today, Forbes, GMA, and Vogue." />
        </div>
      </section>

      {/* PROCESS / WORK */}
      <section id="process" className="mx-auto max-w-6xl px-6 py-20 scroll-mt-24">
        <div className="mb-12 border-b border-border pb-8">
          <h2 className="font-serif text-center md:text-left text-4xl md:text-5xl font-semibold tracking-tight text-foreground">
            Engage <span className="italic text-primary">Services</span>
          </h2>
        </div>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-serif text-3xl text-primary">Work With Me</h2>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground leading-relaxed">
            Let's build something. Collaborations with brands, organizations, and individuals where there's genuine alignment, not just visibility.
          </p>
        </div>
        <div id="work-with-me" className="grid gap-8 md:grid-cols-3 scroll-mt-24">
          <Service icon={<Handshake className="h-5 w-5" />} title="Brand Partnerships" desc="Strategic collaborations and paid campaigns with global audiences." />
          <Service icon={<Mic className="h-5 w-5" />} title="Speaking Engagements" desc="Talks on entrepreneurship, travel, lifestyle, and building unconventional paths." />
          <Service icon={<Lightbulb className="h-5 w-5" />} title="Consultations" desc="Personal guidance for those looking to build a freedom-based and intentional lifestyle." />
        </div>
      </section>

      <Divider />

      {/* CONNECT */}
      <section id="connect" className="mx-auto max-w-6xl px-6 py-24 text-center scroll-mt-24">
        <p className="text-xs uppercase tracking-[0.3em] text-primary mb-6">Connect</p>
        <h2 className="font-serif italic text-3xl md:text-4xl leading-snug max-w-2xl mx-auto">
          If you're looking to build, explore, or move differently, let's connect.
        </h2>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
          <a href="mailto:hello@kay.co" className="inline-flex items-center gap-2 hover:text-primary transition">
            <Mail className="h-4 w-4" /><span>hello@kay.co</span>
          </a>
          <a href="#" className="inline-flex items-center gap-2 hover:text-primary transition">
            <Instagram className="h-4 w-4" /><span>@kay</span>
          </a>
        </div>
      </section>
    </div>
  );
}

function Divider() {
  return <div className="mx-auto max-w-6xl px-6"><div className="h-px bg-primary/40" /></div>;
}

function FocusItem({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="border border-primary bg-background p-6 transition hover:bg-primary/5">
      <div className="text-primary mb-3">{icon}</div>
      <h3 className="font-serif text-xl text-primary mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
    </div>
  );
}

function Belief({ text }: { text: string }) {
  return (
    <li className="border-l-2 border-primary-foreground/60 pl-4 text-base">{text}</li>
  );
}

function Stat({ title, body }: { title: string; body: string }) {
  return (
    <div className="bg-background p-6">
      <h3 className="font-serif text-base text-primary mb-2">{title}</h3>
      <p className="text-xs text-muted-foreground leading-relaxed">{body}</p>
    </div>
  );
}

function Service({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="border border-primary p-6 transition hover:bg-primary/5">
      <div className="text-primary mb-3">{icon}</div>
      <h3 className="font-serif text-xl text-primary mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
    </div>
  );
}
