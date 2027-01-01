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
import { PLANS } from "@/lib/plans";
import { cn } from "@/lib/utils";
import fibre from "@/assets/fibre.jpg";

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
          <a href="#faq" className="transition-colors hover:text-foreground">
            FAQ
          </a>
        </nav>
        <a href="#plans" className="naga-cta inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold">
          View plans <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="naga-light-hero relative isolate overflow-hidden bg-[#f7f8f3] text-[#11140f]">
      <div className="naga-hero-grain absolute inset-0 pointer-events-none" aria-hidden="true" />
      <div className="relative mx-auto grid min-h-[min(820px,calc(100svh-4rem))] max-w-[1500px] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-6 lg:py-24">
        <div className="relative z-10 max-w-3xl">
          <Reveal>
            <p className="mb-8 inline-flex items-center gap-3 text-[0.68rem] font-extrabold uppercase tracking-[0.22em] text-[#526044]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#b6ef36]" />
              NagaVision presents · Naga Host
            </p>
            <h1 className="max-w-[12ch] font-display text-[clamp(3.8rem,7.2vw,7.6rem)] leading-[0.82] font-extrabold tracking-[-0.085em]">
              GET ONLINE.
              <br />
              <span className="text-[#7da91d]">STAY</span> ONLINE.
              <br />
              <span className="text-[#a8b0a0]">GROW BIGGER.</span>
            </h1>
          </Reveal>
          <Reveal delay={120} className="mt-8 max-w-xl">
            <p className="text-base leading-relaxed text-[#53594f] sm:text-lg">
              Launch a business website, keep an existing site running, or power your own ecommerce store. Straightforward hosting with the control and support to grow.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#plans" className="naga-light-cta group inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm font-extrabold">
                Find your plan <MoveRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
              <span className="text-sm font-semibold text-[#73796e]">From £10 / month</span>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#d9ded2] pt-6 text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-[#747b6d]">
              <span>Business websites</span>
              <span>Online stores</span>
              <span>Free migration</span>
            </div>
          </Reveal>
        </div>
        <Reveal delay={180} className="relative z-10 mx-auto w-full max-w-[760px] lg:ml-auto">
          <div className="naga-hero-stage relative min-h-[480px] overflow-hidden rounded-[2rem] sm:min-h-[590px]">
            <div className="naga-stage-grid absolute inset-0" aria-hidden="true" />
            <div className="naga-stage-halo absolute left-1/2 top-1/2 h-[25rem] w-[25rem] -translate-x-1/2 -translate-y-1/2 rounded-full" aria-hidden="true" />
            <div className="naga-stage-orbit naga-stage-orbit-one" aria-hidden="true" />
            <div className="naga-stage-orbit naga-stage-orbit-two" aria-hidden="true" />
            <div className="naga-stage-core absolute left-1/2 top-1/2 z-10 flex h-40 w-40 -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:h-52 sm:w-52">
              <div className="naga-core-inner flex h-[76%] w-[76%] items-center justify-center">
                <span className="font-display text-5xl font-black tracking-[-0.12em] text-[#10150b] sm:text-6xl">N.</span>
              </div>
            </div>
            <div className="naga-float-window naga-window-one">
              <span className="naga-window-dots">● ● ●</span><span className="naga-window-title">YOUR WEBSITE</span>
              <div className="naga-window-image" /><div className="naga-window-lines"><i /><i /><i /></div>
            </div>
            <div className="naga-float-window naga-window-two">
              <span className="naga-window-dots">● ● ●</span><span className="naga-window-title">CONTROL PANEL</span>
              <div className="naga-window-meter"><i /><i /><i /></div><strong>100%</strong><small>YOUR SPACE</small>
            </div>
            <div className="naga-float-window naga-window-three">
              <span className="naga-window-title">READY TO GROW</span><div className="naga-window-chart"><i /><i /><i /><i /><i /><i /></div>
            </div>
            <div className="naga-stage-label absolute bottom-6 left-6 right-6 z-20 flex items-end justify-between gap-4 sm:bottom-8 sm:left-8 sm:right-8">
              <div><p className="text-[0.6rem] font-extrabold uppercase tracking-[0.2em] text-[#caff3e]">Built by NagaVision</p><p className="mt-2 max-w-[17rem] text-xl font-bold leading-tight text-white sm:text-2xl">A stronger foundation for whatever comes next.</p></div>
              <span className="hidden rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[0.58rem] font-bold uppercase tracking-[0.15em] text-white/75 backdrop-blur sm:inline-flex">HOSTING / 001</span>
            </div>
          </div>
        </Reveal>
      </div>
      <div className="mx-auto flex max-w-[1500px] items-center justify-between border-t border-[#d9ded2] px-5 py-4 text-[0.6rem] font-extrabold uppercase tracking-[0.18em] text-[#8a9083] sm:px-8">
        <span>Making digital space work harder</span><span>01 / Naga Host</span>
      </div>
    </section>
  );
}

function AudiencePaths() {
  const paths = [
    { number: "01", title: "Get Online", hook: "Starting a business website?", body: "Get your business online with reliable hosting, professional email and the tools to build your presence.", price: "Plans from £10 / month", plan: "launch", planName: "Starter" },
    { number: "02", title: "Stay Online", hook: "Already have a website?", body: "Keep your existing website running. Move your hosting to Naga with free migration and full cPanel control.", price: "Plans from £10 / month", plan: "launch" },
    { number: "03", title: "Power Your Store", hook: "Running an ecommerce business?", body: "Give your online shop room to grow with more storage, multiple websites and resources for a busier business.", price: "Growing plans from £25 / month", plan: "studio", planName: "Founder Pro" },
  ];
  return (
    <section className="naga-audience-paths bg-[#f7f8f3] px-5 py-20 text-[#11140f] sm:px-8 lg:py-28">
      <div className="mx-auto max-w-[1500px]">
        <Reveal className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><p className="text-[0.65rem] font-extrabold uppercase tracking-[0.2em] text-[#71834a]">What do you need?</p><h2 className="mt-3 max-w-3xl font-display text-[clamp(2.5rem,5vw,5rem)] font-extrabold leading-[0.9] tracking-[-0.07em]">YOUR NEXT MOVE<span className="block text-[#7da91d]">STARTS HERE.</span></h2></div>
          <p className="max-w-sm text-base leading-relaxed text-[#62695c]">Choose what you are here to do. We will get you to the right hosting option and price, fast.</p>
        </Reveal>
        <div className="grid gap-4 lg:grid-cols-3">
          {paths.map((path, i) => (
            <Reveal key={path.number} delay={i * 90}>
              <a href={"/checkout?plan=" + path.plan} className="naga-audience-card group flex h-full min-h-[330px] flex-col rounded-[1.6rem] border border-[#dfe4d8] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#a8cf4a] hover:shadow-[0_24px_60px_-35px_rgba(36,54,14,.35)] sm:p-8">
                <span className="text-[0.62rem] font-extrabold tracking-[0.18em] text-[#8a9380]">{path.number} / NAGA HOST</span>
                <h3 className="mt-8 font-display text-3xl font-extrabold tracking-[-0.05em]">{path.title}</h3>
                <p className="mt-2 text-sm font-bold text-[#7da91d]">{path.hook}</p>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#62695c]">{path.body}</p>
                <div className="mt-auto flex items-end justify-between gap-3 border-t border-[#e8ebe4] pt-6"><div><p className="text-[0.58rem] font-extrabold uppercase tracking-[0.13em] text-[#899080]">Starting point</p><p className="mt-1 text-sm font-extrabold">{path.price}</p><p className="mt-2 text-[0.65rem] font-bold text-[#7da91d]">Choose {path.planName} →</p></div><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#b8ed3b] text-[#11140f] transition-transform group-hover:translate-x-1"><MoveRight className="h-5 w-5" /></span></div>
              </a>
            </Reveal>
          ))}
        </div>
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
      className="naga-pricing mx-auto flex max-w-7xl flex-col justify-center px-5 py-28 sm:px-8 lg:py-36"
    >
      <Reveal className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.24em] text-muted-foreground uppercase">
            Hosting packages · no surprises
          </p>
          <h2 className="mt-3 text-[clamp(1.8rem,3.8vw,3.25rem)] leading-[1.02] font-bold">
            Find the right <span className="text-spectrum">space to grow.</span>
          </h2>
        </div>
        <div className="inline-flex shrink-0 items-center rounded-full border border-border bg-card p-1 text-xs font-semibold sm:text-sm">
          {[
            ["Monthly", false],
            ["Annual billing", true],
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
              id={"plans-" + item.id}
              key={item.id}
              onClick={() => setSelectedPlan(i)}
              className={cn(
                "naga-plan-choice relative rounded-2xl border p-4 text-left transition-all lg:p-5",
                i === selectedPlan
                  ? "is-selected border-flame/50 bg-card shadow-lift ring-1 ring-flame/30"
                  : "border-border bg-card/50 hover:bg-card",
              )}
            >
              {item.highlight && (
                <span className="text-[0.58rem] font-bold tracking-[0.14em] text-flame uppercase">
                  Recommended
                </span>
              )}
              <div className="mt-1 flex items-end justify-between gap-3">
                <div>
                  <p className="font-display text-lg font-bold">{item.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{item.tagline}</p>
                </div>
                <div className="text-right">
                  <span className="font-display text-xl font-bold">£{(annual ? item.annual : item.monthly).toFixed(2)}</span>
                  <span className="mt-0.5 block text-[0.58rem] font-medium text-muted-foreground">{annual ? "per month · billed yearly" : "per month"}</span>
                </div>
              </div>
            </button>
          ))}
        </Reveal>

        <Reveal delay={120}>
          <article className="naga-plan-detail relative flex h-full min-h-[25rem] flex-col overflow-hidden rounded-[2rem] border border-border bg-card p-6 shadow-float sm:p-8">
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
              src={fibre}
              alt="Fibre optic light trails representing connected infrastructure"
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
            Tap a question for the detail. Still unsure? Send us a message and we’ll help you
            choose the right package before you sign up.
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
    <section className="naga-handbook bg-background">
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
                style={{ color: "#caff3e" }}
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
                src={fibre}
                alt="The Vibecoders Handbook"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0b0f0a] via-[#0b0f0a]/40 to-transparent max-md:bg-gradient-to-t" />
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
        <a href="#plans" className="naga-cta group mt-7 inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-bold">
          Compare hosting plans
          <MoveRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </a>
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
          <span className="font-display font-bold">Naga Host</span>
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
        <AudiencePaths />
        <Pricing />
        <Handover />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
