import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  Check,
  Download,
  Gauge,
  KeyRound,
  LifeBuoy,
  Lock,
  MoveRight,
  Zap,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/site/Reveal";
import { SignalCanvas } from "@/components/site/SignalCanvas";
import { PLANS } from "@/lib/plans";
import { cn } from "@/lib/utils";
import ribbon from "@/assets/ribbon.jpg";
import fibre from "@/assets/fibre.jpg";
import heroSlab from "@/assets/hero-slab.jpg";

const BENTO_ART = {
  command: "/images/bento/cpanel-command.png",
  ownership: "/images/bento/ownership-vault.svg",
  launch: "/images/bento/instant-launch.png",
  resilience: "/images/bento/resilience-ring.svg",
  orbit: "/images/bento/nagavision-orbit.svg",
  handbook: "/images/bento/free-handbook.png",
};

const HANDBOOK_URL = "/Orchestrating_Digital_Worlds.pdf";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Naga Host Hosting — Fast cPanel Hosting, Live in 60 Seconds" },
      {
        name: "description",
        content:
          "Premium NVMe cPanel hosting for studios and stores. Free migration, daily backups, 24/7 humans. Pay once and your full cPanel login lands in your inbox.",
      },
      { property: "og:title", content: "Naga Host Hosting — Fast cPanel Hosting" },
      {
        property: "og:description",
        content:
          "Premium NVMe cPanel hosting. Free migration, daily backups, 24/7 humans, and your full cPanel login the moment payment clears.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const LOGOS = [
  "NORTHFIELD",
  "STUDIO OAKLEY",
  "PARQUET",
  "MERIDIAN&CO",
  "BLUEHOUSE",
  "AVERY LABS",
  "TIDE",
  "KILN",
];

function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="naga-mark flex h-8 w-8 items-center justify-center rounded-xl text-xs font-black">N</span>
          <span className="font-display text-lg font-bold tracking-tight">Naga Host</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="#plans" className="transition-colors hover:text-foreground">
            Plans
          </a>
          <a href="#handover" className="transition-colors hover:text-foreground">
            How it works
          </a>
          <a href="#reality-sprint" className="transition-colors hover:text-foreground">
            Reality Sprint
          </a>
          <a href="#faq" className="transition-colors hover:text-foreground">
            FAQ
          </a>
        </nav>
        <Link
          to="/checkout"
          search={{ plan: "studio" }}
          className="bg-spectrum inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-flame-foreground shadow-lift transition-transform hover:scale-[1.03]"
        >
          Get hosting <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="naga-hero relative isolate overflow-hidden text-white">
      <div className="naga-hero-grid absolute inset-0" aria-hidden="true" />
      <div className="naga-hero-glow absolute -right-40 top-10 h-[34rem] w-[34rem] rounded-full" aria-hidden="true" />
      <SignalCanvas className="signal-canvas-hero opacity-30" />
      <div className="relative mx-auto grid min-h-[min(850px,calc(100svh-4rem))] max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8 lg:py-28">
        <div className="relative z-10 max-w-3xl">
          <Reveal>
            <p className="naga-kicker mb-7 inline-flex items-center gap-3 text-xs font-bold uppercase">
              <span className="h-2 w-2 rounded-full bg-[var(--flame)] shadow-[0_0_18px_var(--flame)]" />
              Naga Host · Hosting without the handcuffs
            </p>
            <h1 className="max-w-3xl text-[clamp(3.6rem,7.2vw,7.2rem)] leading-[0.86] font-extrabold tracking-[-0.075em]">
              Your website.
              <br />
              Your space.
              <br />
              <span className="text-spectrum">Your rules.</span>
            </h1>
          </Reveal>
          <Reveal delay={100} className="mt-8 max-w-xl">
            <p className="text-base leading-relaxed text-white/70 sm:text-lg">
              Serious hosting for people building something. Fast NVMe storage, full cPanel control,
              free migration and a human team when you need us.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/checkout"
                search={{ plan: "studio" }}
                className="naga-cta group inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm font-bold"
              >
                Find your hosting <MoveRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <a href="#plans" className="text-sm font-semibold text-white/65 underline-offset-8 transition-colors hover:text-white hover:underline">
                Explore the plans
              </a>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-xs font-semibold uppercase tracking-[0.14em] text-white/50">
              <span>NVMe storage</span>
              <span>Full cPanel access</span>
              <span>Free migration</span>
            </div>
          </Reveal>
        </div>
        <Reveal delay={180} className="relative z-10 mx-auto w-full max-w-[620px] lg:ml-auto">
          <div className="naga-hero-art relative overflow-hidden rounded-[2rem]">
            <img src={heroSlab} alt="Sculptural high-performance server hardware" fetchPriority="high" className="aspect-[4/5] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080b08]/75 via-transparent to-white/5" />
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 sm:inset-x-7 sm:bottom-7">
              <div>
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-[#caff3e]">Built for what’s next</p>
                <p className="mt-2 max-w-[16rem] text-xl font-bold leading-tight text-white sm:text-2xl">The foundations behind your next big thing.</p>
              </div>
              <span className="hidden rounded-full border border-white/25 bg-black/25 px-4 py-2 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md sm:inline-flex">Naga infrastructure</span>
            </div>
          </div>
          <div className="naga-orbit-note absolute -left-5 top-12 hidden rounded-2xl border border-white/15 bg-[#11170f]/90 px-5 py-4 shadow-2xl backdrop-blur-xl sm:block">
            <span className="block text-[0.58rem] font-bold uppercase tracking-[0.18em] text-white/45">Your control</span>
            <span className="mt-1 block text-sm font-bold text-white">Your files. Your data.</span>
          </div>
        </Reveal>
      </div>
      <div className="naga-hero-foot relative z-10 mx-auto flex max-w-7xl items-center justify-between border-t border-white/10 px-5 py-4 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-white/35 sm:px-8">
        <span>Making digital space work harder</span><span>01 / Hosting</span>
      </div>
    </section>
  );
}

function Marquee() {
  return (
    <div className="mt-14 overflow-hidden border-y border-border/60 py-6">
      <div className="marquee-track flex w-max gap-14 pr-14">
        {[...LOGOS, ...LOGOS].map((l, i) => (
          <span
            key={`${l}-${i}`}
            className="font-display text-sm font-semibold tracking-[0.28em] text-muted-foreground/60"
          >
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}

function CardInner({
  it,
  isLink = false,
}: {
  it: {
    icon: typeof KeyRound;
    image: string;
    title: string;
    eyebrow: string;
    body: string;
    href?: string;
    download?: string;
  };
  isLink?: boolean;
}) {
  return (
    <>
      <img
        src={it.image}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,rgba(2,6,23,0.32)_0%,rgba(2,6,23,0.1)_46%,rgba(2,6,23,0.78)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_92%_8%,rgba(255,255,255,0.22),transparent_32%)]" />

      <div className="mt-auto max-w-xl">
        <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/25 bg-white/10 backdrop-blur-md">
          <it.icon className="h-4 w-4 text-cyan-100" />
        </div>
        <p className="mt-3 text-[0.6rem] font-bold tracking-[0.16em] text-cyan-100/80 uppercase">
          {it.eyebrow}
        </p>
        <h3 className="mt-1.5 text-lg font-bold tracking-tight sm:text-xl">{it.title}</h3>
        <p className="mt-2 max-w-lg text-xs leading-relaxed text-slate-100/80 sm:text-sm">
          {it.body}
        </p>
        {isLink && (
          <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-md transition-transform group-hover:scale-[1.03]">
            Get the PDF <Download className="h-3 w-3" />
          </span>
        )}
      </div>
    </>
  );
}

function Pricing() {
  const [annual, setAnnual] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(1);
  const plan = PLANS[selectedPlan] ?? PLANS[1];

  return (
    <section
      id="plans"
      className="mx-auto flex max-w-7xl flex-col justify-center px-5 py-40 sm:px-8 lg:py-[9rem]"
    >
      <Reveal className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.24em] text-muted-foreground uppercase">
            Packages
          </p>
          <h2 className="mt-3 text-[clamp(1.8rem,3.8vw,3.25rem)] leading-[1.02] font-bold">
            Three sizes. One <span className="text-spectrum">very good</span> platform.
          </h2>
        </div>
        <div className="inline-flex shrink-0 items-center rounded-full border border-border bg-card p-1 text-xs font-semibold sm:text-sm">
          {[
            ["Monthly", false],
            ["Annual · save 20%", true],
          ].map(([label, val]) => (
            <button
              key={String(label)}
              onClick={() => setAnnual(val as boolean)}
              className={cn(
                "rounded-full px-4 py-2 transition-all",
                annual === val
                  ? "bg-spectrum text-flame-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mt-7 grid gap-5 lg:grid-cols-[0.78fr_1.22fr] lg:items-stretch">
        <Reveal className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
          {PLANS.map((item, i) => (
            <button
              key={item.id}
              onClick={() => setSelectedPlan(i)}
              className={cn(
                "relative rounded-2xl border p-4 text-left transition-all lg:p-5",
                i === selectedPlan
                  ? "border-flame/50 bg-card shadow-lift ring-1 ring-flame/30"
                  : "border-border bg-card/50 hover:bg-card",
              )}
            >
              {item.highlight && (
                <span className="text-[0.58rem] font-bold tracking-[0.14em] text-flame uppercase">
                  Most chosen
                </span>
              )}
              <div className="mt-1 flex items-end justify-between gap-3">
                <div>
                  <p className="font-display text-lg font-bold">{item.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{item.tagline}</p>
                </div>
                <span className="font-display text-xl font-bold">
                  £{(annual ? item.annual : item.monthly).toFixed(2)}
                </span>
              </div>
            </button>
          ))}
        </Reveal>

        <Reveal delay={120}>
          <article className="relative flex h-full min-h-[25rem] flex-col overflow-hidden rounded-[2rem] border border-border bg-card p-6 shadow-float sm:p-8">
            <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-spectrum opacity-15 blur-3xl" />
            <div className="relative flex items-start justify-between gap-5">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-flame uppercase">
                  Selected package
                </p>
                <h3 className="mt-2 font-display text-3xl font-bold">{plan.name}</h3>
                <p className="mt-2 max-w-xl text-sm text-muted-foreground">{plan.tagline}</p>
              </div>
              <div className="text-right">
                <span className="font-display text-4xl font-extrabold">
                  £{(annual ? plan.annual : plan.monthly).toFixed(2)}
                </span>
                <span className="text-sm text-muted-foreground">/mo</span>
                <p className="mt-1 text-xs text-muted-foreground">
                  {annual ? "billed yearly" : "billed monthly"}
                </p>
              </div>
            </div>

            <dl className="relative mt-6 grid grid-cols-3 gap-3 rounded-2xl bg-sand p-4">
              {plan.specs.map((spec) => (
                <div key={spec.label}>
                  <dt className="text-[0.62rem] leading-tight text-muted-foreground">
                    {spec.label}
                  </dt>
                  <dd className="mt-1 text-sm font-bold">{spec.value}</dd>
                </div>
              ))}
            </dl>

            <div className="relative mt-6 grid gap-x-5 gap-y-2 sm:grid-cols-2">
              {plan.features.map((feature) => (
                <div key={feature} className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-flame" />
                  <span className="text-muted-foreground">{feature}</span>
                </div>
              ))}
            </div>

            <Link
              to="/checkout"
              search={{ plan: plan.id }}
              className="bg-spectrum relative mt-auto inline-flex items-center justify-center gap-2 self-start rounded-full px-6 py-3 text-sm font-semibold text-flame-foreground shadow-lift transition-transform hover:scale-[1.02]"
            >
              Choose {plan.name} <ArrowRight className="h-4 w-4" />
            </Link>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

function Handover() {
  const steps = [
    {
      n: "01",
      t: "Pick your package",
      b: "Monthly or annual. Add a domain, or point one you already own — both take a minute.",
    },
    {
      n: "02",
      t: "Pay securely",
      b: "Card, Apple Pay or Google Pay through an encrypted checkout. No setup fee, ever.",
    },
    {
      n: "03",
      t: "Your cPanel account is created",
      b: "Provisioning fires the moment payment clears: account, SSL, mailboxes, PHP stack.",
    },
    {
      n: "04",
      t: "Credentials land in your inbox",
      b: "Server hostname, cPanel URL, username and a one-time password you set on first login. Full access, no gatekeeping.",
    },
  ];
  return (
    <section
      id="handover"
      className="mx-auto flex max-w-7xl items-center px-5 py-40 sm:px-8 lg:py-[9rem]"
    >
      <div className="grid w-full gap-7 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-10">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.24em] text-muted-foreground uppercase">
            After payment
          </p>
          <h2 className="mt-3 text-[clamp(1.8rem,3.8vw,3.25rem)] leading-[1.03] font-bold">
            You get the whole <span className="text-spectrum">cPanel</span>, not a watered-down
            panel.
          </h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 80}>
                <div className="h-full rounded-2xl border border-border bg-card p-4">
                  <span className="font-display text-xs font-bold text-flame">{s.n}</span>
                  <h3 className="mt-2 text-base font-bold">{s.t}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.b}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Reveal>
        <Reveal delay={140}>
          <figure className="mx-auto max-w-md overflow-hidden rounded-[2rem] bg-sand shadow-float lg:max-w-none">
            <img
              src={ribbon}
              alt="Glossy gradient ribbon sculpture in coral, magenta and blue"
              loading="lazy"
              width={1408}
              height={1408}
              className="h-full w-full object-cover"
            />
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

function RealitySprint() {
  const [selectedOffer, setSelectedOffer] = useState(0);
  const offers = [
    {
      label: "01 · The Reality Sprint",
      title: "Define reality.",
      price: "30 days / £5,000",
      body: "Strategic clarity, creative direction, and technology for founders who need an idea turned into something people can see, touch and believe in.",
      items: [
        "Strategy session",
        "Creative & brand direction",
        "Commercial & funding strategy",
        "Working website, MVP or AI prototype",
      ],
    },
    {
      label: "02 · The Launchpad",
      title: "Idea → market ready.",
      price: "£5,000–£10,000+",
      body: "For founders moving from a promising idea to an investor-ready or market-ready proposition.",
      items: [
        "Full brand identity",
        "Working MVP or prototype",
        "Investor narrative & pitch deck",
        "Go-to-market strategy",
      ],
    },
    {
      label: "03 · Creative & Commercial Retainer",
      title: "Your external innovation department.",
      price: "£1,500–£5,000/mo",
      body: "Ongoing strategic leadership across creative direction, commercial strategy, funding, and technology.",
      items: [
        "Curtis · Creative / product",
        "Dr Jack · Commercial / funding",
        "NagaVision · Tech / AI",
        "Ongoing strategic leadership",
      ],
    },
  ];
  const offer = offers[selectedOffer] ?? offers[0]!;

  return (
    <section
      id="reality-sprint"
      className="flex items-center bg-foreground py-40 text-background lg:py-[9rem]"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.24em] text-background/60 uppercase">
            More than hosting
          </p>
          <h2 className="mt-3 text-[clamp(1.9rem,4vw,3.5rem)] leading-[0.98] font-bold">
            When your site needs a next version, <span className="text-spectrum">build it.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-background/70 sm:text-lg">
            Naga Host keeps your website and data under your control. When the next move is bigger
            than hosting, NagaVision turns the idea into something working.
          </p>
        </Reveal>

        <div className="mt-7 grid gap-5 lg:grid-cols-[0.72fr_1.28fr]">
          <Reveal className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {offers.map((item, i) => (
              <button
                key={item.label}
                onClick={() => setSelectedOffer(i)}
                className={cn(
                  "rounded-2xl border p-4 text-left transition-all",
                  i === selectedOffer
                    ? "border-flame/60 bg-background/12 shadow-lift"
                    : "border-background/15 bg-background/5 hover:bg-background/10",
                )}
              >
                <p className="text-[0.62rem] font-semibold tracking-[0.16em] text-flame uppercase">
                  {item.label}
                </p>
                <p className="mt-1.5 text-base font-bold">{item.title}</p>
                <p className="mt-1 text-xs text-background/60">{item.price}</p>
              </button>
            ))}
          </Reveal>

          <Reveal delay={120}>
            <article className="flex min-h-[24rem] flex-col rounded-[2rem] border border-background/15 bg-background/5 p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.18em] text-flame uppercase">
                {offer.label}
              </p>
              <div className="mt-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <h3 className="text-3xl font-bold">{offer.title}</h3>
                <p className="font-display text-lg text-background/90">{offer.price}</p>
              </div>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-background/65">
                {offer.body}
              </p>
              <ul className="mt-6 grid gap-2 sm:grid-cols-2 text-sm text-background/80">
                {offer.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-flame" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href="https://reality-sprint.lovable.app/"
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-flame px-6 py-3 text-sm font-semibold text-flame-foreground transition-transform hover:scale-[1.02]"
              >
                Explore Reality Sprint <ArrowRight className="h-4 w-4" />
              </a>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const faqs: [string, string][] = [
    [
      "Do I really get a full cPanel account?",
      "Yes. Once payment clears we create a dedicated cPanel account on your allocated server and email you the cPanel URL, username and a one-time password. File Manager, phpMyAdmin, email, cron, SSH and Softaculous are all enabled.",
    ],
    [
      "How fast is provisioning?",
      "Typically under 60 seconds. If a domain registration is part of the order it can take a few minutes longer while the registrar responds.",
    ],
    [
      "Can you move my existing site?",
      "We migrate unlimited sites free of charge on Studio and Foundry, and one site on Launch. We schedule the cutover overnight and verify it before touching DNS.",
    ],
    [
      "What happens at renewal?",
      "You renew at the price you signed up at. No introductory-rate games.",
    ],
    [
      "Is there a refund window?",
      "30 days, no questions. Annual plans are refunded pro-rata after that.",
    ],
    [
      "Can I upgrade later?",
      "Any time, from inside your account. Upgrades are instant and pro-rated; nothing is re-provisioned or moved.",
    ],
    [
      "What do hosting customers get from NagaVision?",
      "Customers get access to upcoming NagaVision AI tools and web apps at no extra charge. We will announce each tool as it becomes available.",
    ],
  ];
  return (
    <section
      id="faq"
      className="flex min-h-screen items-center bg-sand py-32 lg:h-screen lg:min-h-0 lg:py-[7.5rem]"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-7 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.24em] text-muted-foreground uppercase">
            FAQ
          </p>
          <h2 className="mt-3 text-[clamp(2.3rem,4.8vw,4.25rem)] leading-[1.03] font-bold">
            Questions, answered plainly.
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            Tap a question for the detail. Still unsure? Our team replies in about three minutes,
            day or night.
          </p>
        </Reveal>
        <Reveal delay={100}>
          <Accordion type="single" collapsible className="grid w-full gap-x-6 sm:grid-cols-2">
            {faqs.map(([q, a]) => (
              <AccordionItem key={q} value={q} className="border-border">
                <AccordionTrigger className="py-4 text-left text-lg font-semibold hover:no-underline sm:text-xl">
                  {q}
                </AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

function HandbookBanner() {
  return (
    <section className="bg-[oklch(0.972_0.014_250)]">
      <div className="mx-auto max-w-7xl px-5 py-40 sm:px-8 lg:py-[9rem]">
        <Reveal>
          <a
            href={HANDBOOK_URL}
            download="The_Vibecoders_Handbook_Orchestrating_Digital_Worlds.pdf"
            className="group relative isolate flex flex-col overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-950 shadow-float transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_80px_rgba(14,116,144,0.28)] md:flex-row md:items-stretch"
          >
            <div className="relative flex flex-1 flex-col justify-center gap-4 p-8 sm:p-12">
              <p
                className="text-[0.62rem] font-semibold tracking-[0.2em] uppercase"
                style={{ color: "#67e8f9" }}
              >
                Free download
              </p>
              <h2 className="text-[clamp(1.9rem,4vw,3.2rem)] leading-[1.02] font-bold text-white">
                The Vibecoders Handbook
              </h2>
              <p className="max-w-md text-base text-slate-300">
                Orchestrating Digital Worlds — a practical guide to ideas, tools, and AI.
              </p>
              <span className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-spectrum px-7 py-3.5 text-sm font-semibold text-flame-foreground shadow-lift transition-transform group-hover:scale-[1.03]">
                Get the PDF <Download className="h-4 w-4" />
              </span>
            </div>
            <div className="relative min-h-[16rem] flex-1 overflow-hidden">
              <img
                src={BENTO_ART.handbook}
                alt="The Vibecoders Handbook"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/40 to-transparent max-md:bg-gradient-to-t" />
            </div>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-5 py-32 sm:px-8 lg:h-screen lg:min-h-0 lg:py-[7.5rem]">
      <div
        aria-hidden
        className="bg-spectrum pointer-events-none absolute inset-x-0 top-1/3 mx-auto h-[22rem] max-w-5xl rounded-full opacity-25 blur-[130px]"
      />
      <Reveal className="relative mx-auto max-w-4xl text-center">
        <h2 className="text-[clamp(2.9rem,7vw,5.75rem)] leading-[0.95] font-extrabold">
          Move your site to
          <br />
          <span className="text-spectrum">something better.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground sm:text-xl">
          Thirty-day refund. Free migration. Your cPanel login in under a minute.
        </p>
        <Link
          to="/checkout"
          search={{ plan: "studio" }}
          className="bg-spectrum group mt-7 inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-semibold text-flame-foreground shadow-float transition-transform hover:scale-[1.02]"
        >
          Choose your package
          <MoveRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Link>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center">
        <div className="flex items-center gap-2.5">
          <span className="naga-mark flex h-7 w-7 items-center justify-center rounded-lg text-[0.65rem] font-black">N</span>
          <span className="font-display font-bold">NagaVision Hosting</span>
        </div>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} NagaVision LTD · Registered in England
        </p>
      </div>
    </footer>
  );
}

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <Handover />
        <Pricing />
        <RealitySprint />
        <Faq />
        <HandbookBanner />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
