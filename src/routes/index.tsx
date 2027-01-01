import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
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
import heroSlab from "@/assets/hero-slab.jpg";
import ribbon from "@/assets/ribbon.jpg";

const HANDBOOK_URL = "/Orchestrating_Digital_Worlds.pdf";
// Set this to /media/naga-host-hero.mp4 once the Google Flow loop is added.
const HERO_VIDEO_SRC: string | null = null;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Naga Host — Premium cPanel Hosting for Business Websites & Online Stores" },
      {
        name: "description",
        content:
          "Premium NVMe cPanel hosting for business websites and online stores. Full cPanel access, daily backups and straightforward support from NagaVision.",
      },
      { property: "og:title", content: "Naga Host Hosting — Fast cPanel Hosting" },
      {
        property: "og:description",
        content:
          "Premium NVMe cPanel hosting for business websites and online stores, backed by NagaVision.",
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
    <header className="nh-nav sticky top-0 z-50">
      <div className="mx-auto flex h-[72px] max-w-[1500px] items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-3">
          <span className="naga-mark flex h-9 w-9 items-center justify-center rounded-xl text-sm font-black">N</span>
          <span className="font-display text-xl font-extrabold tracking-[-0.05em] text-white">Naga Host</span>
          <span className="nh-nav-divider hidden sm:block" />
          <span className="nh-nav-byline hidden sm:block">A NagaVision company</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-white/65 md:flex">
          <a href="#routes" className="transition-colors hover:text-white">Find your route</a>
          <a href="#plans" className="transition-colors hover:text-white">Hosting plans</a>
          <a href="#handover" className="transition-colors hover:text-white">How it works</a>
          <a href="#faq" className="transition-colors hover:text-white">FAQs</a>
        </nav>
        <a href="#plans" className="nh-nav-cta inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold">
          Find your plan <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </header>
  );
}

function NagaSignalScene() {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    const system = new THREE.Group();
    scene.add(system);

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.24, 2),
      new THREE.MeshBasicMaterial({ color: 0xcaff3e, wireframe: true, transparent: true, opacity: 0.22 }),
    );
    system.add(core);

    const innerCore = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.94, 1),
      new THREE.MeshBasicMaterial({ color: 0x8fc52a, wireframe: true, transparent: true, opacity: 0.18 }),
    );
    system.add(innerCore);

    const ringOne = new THREE.Mesh(
      new THREE.TorusGeometry(1.78, 0.009, 6, 180),
      new THREE.MeshBasicMaterial({ color: 0xcaff3e, transparent: true, opacity: 0.42 }),
    );
    ringOne.rotation.set(1.12, 0.26, -0.38);
    system.add(ringOne);

    const ringTwo = new THREE.Mesh(
      new THREE.TorusGeometry(2.12, 0.006, 6, 180),
      new THREE.MeshBasicMaterial({ color: 0x68b9d2, transparent: true, opacity: 0.24 }),
    );
    ringTwo.rotation.set(0.48, -0.72, 0.62);
    system.add(ringTwo);

    const particleCount = window.innerWidth < 700 ? 190 : 420;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      const radius = 2.1 + Math.random() * 2.1;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({ color: 0xb9ed51, size: 0.018, transparent: true, opacity: 0.64, sizeAttenuation: true }),
    );
    system.add(particles);

    const glow = new THREE.PointLight(0xa6ee45, 3.4, 12);
    glow.position.set(1.6, 1.2, 3);
    scene.add(glow);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;

    const resize = () => {
      const width = Math.max(host.clientWidth, 1);
      const height = Math.max(host.clientHeight, 1);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      if (prefersReducedMotion) renderer.render(scene, camera);
    };

    const onPointerMove = (event: PointerEvent) => {
      const bounds = host.getBoundingClientRect();
      targetX = ((event.clientX - bounds.left) / Math.max(bounds.width, 1) - 0.5) * 0.2;
      targetY = ((event.clientY - bounds.top) / Math.max(bounds.height, 1) - 0.5) * 0.15;
    };

    const animate = () => {
      frame = window.requestAnimationFrame(animate);
      pointerX += (targetX - pointerX) * 0.025;
      pointerY += (targetY - pointerY) * 0.025;
      system.rotation.y += 0.0018;
      system.rotation.x += (pointerY - system.rotation.x) * 0.012;
      system.rotation.z += (pointerX - system.rotation.z) * 0.012;
      ringOne.rotation.z += 0.0008;
      ringTwo.rotation.y -= 0.00055;
      particles.rotation.y -= 0.00022;
      renderer.render(scene, camera);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    host.addEventListener("pointermove", onPointerMove);
    if (prefersReducedMotion) renderer.render(scene, camera);
    else animate();

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      host.removeEventListener("pointermove", onPointerMove);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry.dispose();
          const material = object.material;
          if (Array.isArray(material)) material.forEach((item) => item.dispose());
          else material.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={hostRef} className="nh-three-scene" aria-hidden="true" />;
}

function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const context = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(".nh-hero-copy > *", { autoAlpha: 0, y: 24 }, {
        autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.12, ease: "power3.out", delay: 0.12,
      });
      gsap.fromTo(".nh-float-panel", { autoAlpha: 0, y: 34, rotate: 0 }, {
        autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.16, ease: "power4.out", delay: 0.35,
      });
      gsap.to(".nh-hero-ring-one", { rotation: 360, duration: 48, repeat: -1, ease: "none" });
      gsap.to(".nh-hero-ring-two", { rotation: -360, duration: 64, repeat: -1, ease: "none" });
    }, heroRef);

    return () => context.revert();
  }, []);

  return (
    <section id="top" ref={heroRef} className="nh-hero relative isolate overflow-hidden">
      <div className="nh-hero-backdrop" style={{ backgroundImage: "url(" + heroSlab + ")" }} aria-hidden="true" />
      {HERO_VIDEO_SRC && <video className="nh-hero-video" autoPlay muted loop playsInline poster={heroSlab} aria-hidden="true"><source src={HERO_VIDEO_SRC} type="video/mp4" /></video>}
      <div className="nh-hero-vignette" aria-hidden="true" />
      <div className="nh-hero-grid" aria-hidden="true" />
      <div className="nh-hero-shell relative z-10 mx-auto grid max-w-[1500px] items-center px-5 sm:px-8">
        <div className="nh-hero-copy relative z-20">
          <p className="nh-eyebrow mb-7 inline-flex items-center gap-3">
            <span className="nh-live-dot" />
            NagaVision hosting
          </p>
          <h1 className="nh-hero-title font-display">
            Hosting that
            <br />
            moves with
            <br />
            <span>you.</span>
          </h1>
          <p className="nh-hero-intro mt-7 max-w-[34rem] text-base leading-relaxed text-white/70 sm:text-lg">
            Your first business website, the site you already run, or the online store you're growing.
            Get a solid home online — with the control to take it further.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#plans" className="nh-primary-cta group inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm font-extrabold">
              Find your hosting plan <MoveRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <span className="text-sm font-semibold text-white/55">From £10 / month</span>
          </div>
          <div className="nh-hero-benefits mt-10 flex flex-wrap gap-x-6 gap-y-3 pt-5">
            <span>Full cPanel access</span>
            <span>NVMe storage</span>
            <span>Daily backups</span>
          </div>
        </div>

        <div className="nh-hero-art relative" aria-label="Illustration of a website and hosting control panel">
          <div className="nh-hero-ring nh-hero-ring-one" aria-hidden="true" />
          <div className="nh-hero-ring nh-hero-ring-two" aria-hidden="true" />
          <NagaSignalScene />

          <div className="nh-float-panel nh-browser-panel">
            <div className="nh-window-chrome">
              <span className="nh-window-lights"><i /><i /><i /></span>
              <span>YOUR WEBSITE</span>
              <span className="nh-window-secure">SECURE</span>
            </div>
            <div className="nh-web-preview">
              <div className="nh-web-copy">
                <span className="nh-preview-kicker">YOUR NEXT CHAPTER</span>
                <strong>Make room<br />to grow.</strong>
                <span className="nh-preview-line" />
                <span className="nh-preview-line short" />
                <span className="nh-preview-button">Explore</span>
              </div>
              <div className="nh-web-image" />
            </div>
            <div className="nh-window-foot">
              <span>DOMAIN CONNECTED</span>
              <span>YOUR BRAND · YOUR SPACE</span>
            </div>
          </div>

          <div className="nh-float-panel nh-control-panel">
            <div className="nh-control-heading">
              <span className="nh-control-mark">N</span>
              <span><small>YOUR HOSTING</small><strong>Control panel</strong></span>
              <span className="nh-control-menu">•••</span>
            </div>
            <div className="nh-control-tools">
              <span><i>⌘</i>Files</span>
              <span><i>✉</i>Email</span>
              <span><i>▦</i>Databases</span>
              <span><i>↻</i>Backups</span>
            </div>
            <div className="nh-control-foot"><span>Full access</span><span>cPanel</span></div>
          </div>

          <div className="nh-float-panel nh-growth-panel">
            <span className="nh-growth-eyebrow">BUILT TO GROW</span>
            <strong>One home.<br />More possibilities.</strong>
            <div className="nh-growth-bars"><i /><i /><i /><i /><i /><i /><i /></div>
          </div>

          <div className="nh-art-caption">
            <span>01 / YOUR DIGITAL SPACE</span>
            <span>MADE TO MOVE WITH YOU</span>
          </div>
        </div>
      </div>
      <div className="nh-hero-bottom relative z-10 mx-auto flex max-w-[1500px] items-center justify-between px-5 pb-6 sm:px-8">
        <span>Making digital space work harder.</span>
        <span>Scroll to find your route <span aria-hidden="true">↓</span></span>
      </div>
    </section>
  );
}

function AudiencePaths() {
  const paths = [
    {
      number: "01",
      title: "Get online",
      hook: "Starting a business?",
      body: "Give your idea a proper home with website hosting, professional email and the tools to get moving.",
      image: ribbon,
      alt: "Abstract flowing light ribbon representing a new digital beginning",
      position: "center",
      price: "From £10 / month",
      plan: "launch",
      planName: "Starter",
      action: "Start with Starter",
    },
    {
      number: "02",
      title: "Stay online",
      hook: "Already have a website?",
      body: "Move your existing site to Naga. Keep control with full cPanel access and get help making the switch.",
      image: fibre,
      alt: "Fibre optic connections representing a website hosting network",
      position: "center",
      price: "From £10 / month",
      plan: "launch",
      planName: "Starter",
      action: "Move to Naga",
    },
    {
      number: "03",
      title: "Power your store",
      hook: "Selling online?",
      body: "Give your ecommerce business more room with multiple websites, more storage and dedicated resources.",
      image: heroSlab,
      alt: "Cinematic digital environment representing an online store",
      position: "center",
      price: "From £25 / month",
      plan: "studio",
      planName: "Founder Pro",
      action: "Explore Founder Pro",
    },
  ];

  return (
    <section id="routes" className="nh-routes relative overflow-hidden">
      <div className="nh-routes-atmosphere" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-[1500px] px-5 py-24 sm:px-8 lg:py-32">
        <Reveal className="nh-routes-heading mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="nh-eyebrow"><span className="nh-live-dot" /> Choose your starting point</p>
            <h2 className="mt-5 max-w-4xl font-display text-[clamp(2.8rem,6vw,6rem)] font-extrabold leading-[0.88] tracking-[-0.075em] text-white">
              What are you<br /><span>here to do?</span>
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-white/55 sm:text-lg">
            Three clear ways in. Choose yours and go straight to the hosting that fits.
          </p>
        </Reveal>

        <div className="nh-path-grid grid gap-4 lg:grid-cols-3">
          {paths.map((path, index) => (
            <Reveal key={path.number} delay={index * 100}>
              <a href={"/checkout?plan=" + path.plan} className="nh-path-card group relative flex min-h-[440px] flex-col overflow-hidden rounded-[1.65rem]">
                <img src={path.image} alt={path.alt} loading="lazy" className="nh-path-image absolute inset-0 h-full w-full object-cover" style={{ objectPosition: path.position }} />
                <div className="nh-path-shade absolute inset-0" />
                <div className="nh-path-top relative z-10 flex items-start justify-between p-6 sm:p-7">
                  <span className="nh-path-index">{path.number} / NAGA HOST</span>
                  <span className="nh-path-arrow flex h-11 w-11 items-center justify-center rounded-full"><ArrowRight className="h-5 w-5" /></span>
                </div>
                <div className="nh-path-content relative z-10 mt-auto p-6 sm:p-7">
                  <p className="nh-path-hook">{path.hook}</p>
                  <h3 className="mt-3 font-display text-[clamp(2rem,3vw,3rem)] font-extrabold leading-[0.92] tracking-[-0.06em] text-white">{path.title}</h3>
                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/72">{path.body}</p>
                  <div className="nh-path-price mt-7 flex items-end justify-between gap-3 border-t border-white/20 pt-5">
                    <div>
                      <span>STARTING POINT</span>
                      <strong>{path.price}</strong>
                      <small>{path.planName}</small>
                    </div>
                    <span className="nh-path-action">{path.action} <MoveRight className="h-4 w-4" /></span>
                  </div>
                </div>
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
      className="naga-pricing nh-pricing mx-auto flex max-w-7xl flex-col justify-center px-5 py-28 sm:px-8 lg:py-36"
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
    { n: "01", t: "Choose your package", b: "Pick monthly or annual billing. Add a domain, or connect one you already own." },
    { n: "02", t: "Check out securely", b: "Complete your order through the secure checkout. No setup fee." },
    { n: "03", t: "Your account is created", b: "Provisioning creates your hosting account, SSL, mailboxes and PHP stack." },
    { n: "04", t: "Take the keys", b: "Your cPanel URL, username and first-login details land in your inbox." },
  ];

  return (
    <section id="handover" className="nh-handover relative isolate overflow-hidden">
      <div className="nh-handover-glow" aria-hidden="true" />
      <div className="nh-handover-grid" aria-hidden="true" />
      <div className="relative z-10 mx-auto grid max-w-[1400px] items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.86fr_1.14fr] lg:gap-16 lg:py-32">
        <div className="nh-handover-copy">
          <p className="nh-eyebrow"><span className="nh-live-dot" /> From checkout to control</p>
          <h2 className="mt-6 font-display text-[clamp(2.8rem,5.5vw,5.5rem)] font-extrabold leading-[0.9] tracking-[-0.075em] text-white">
            Your hosting.<br />Your <span>control.</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/62 sm:text-lg">
            No maze of settings. No locked-down dashboard. Your own cPanel account, with the tools to manage your website and hosting.
          </p>
          <ol className="nh-steps mt-10 grid gap-x-7 gap-y-7 sm:grid-cols-2">
            {steps.map((step, index) => (
              <Reveal key={step.n} delay={index * 80} as="li" className="nh-step relative list-none">
                <span className="nh-step-number">{step.n}</span>
                <h3 className="mt-3 text-base font-bold text-white">{step.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{step.b}</p>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal delay={160} className="nh-control-art-wrap relative">
          <div className="nh-control-art relative overflow-hidden rounded-[2rem]">
            <div className="nh-control-art-halo" aria-hidden="true" />
            <div className="nh-control-art-orbit nh-control-art-orbit-one" aria-hidden="true" />
            <div className="nh-control-art-orbit nh-control-art-orbit-two" aria-hidden="true" />
            <div className="nh-console-window relative z-10">
              <div className="nh-console-top">
                <span className="nh-window-lights"><i /><i /><i /></span>
                <span>NAGA HOST / YOUR SPACE</span>
                <span className="nh-console-secure"><Lock className="h-3 w-3" /> PRIVATE</span>
              </div>
              <div className="nh-console-main">
                <div className="nh-console-aside">
                  <span className="nh-console-brand">N.</span>
                  <i /><i /><i /><i /><i />
                </div>
                <div className="nh-console-content">
                  <p className="nh-console-kicker">CONTROL PANEL</p>
                  <h3>Your website.<br /><span>Your rules.</span></h3>
                  <p className="nh-console-sub">Everything you need to manage your hosting.</p>
                  <div className="nh-console-tools">
                    <div><span>⌘</span><strong>Files</strong><small>Manage your site</small></div>
                    <div><span>✉</span><strong>Email</strong><small>Manage mailboxes</small></div>
                    <div><span>▦</span><strong>Databases</strong><small>Manage data</small></div>
                    <div><span>↻</span><strong>Backups</strong><small>Restore points</small></div>
                  </div>
                </div>
              </div>
              <div className="nh-console-bottom"><span>FULL CPANEL ACCESS</span><span>YOUR ACCOUNT · YOUR CONTROL</span></div>
            </div>
            <div className="nh-control-stamp"><span className="nh-stamp-dot" /> NO GATEKEEPING</div>
          </div>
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
      "Yes. Once payment clears we create a cPanel account on your allocated server and email you the cPanel URL, username and a one-time password. File Manager, phpMyAdmin, email, cron, SSH and Softaculous are enabled.",
    ],
    [
      "How fast is provisioning?",
      "Typically under 60 seconds. If a domain registration is part of the order it can take a few minutes longer while the registrar responds.",
    ],
    [
      "Can you move my existing site?",
      "We migrate one site free of charge on Starter, and unlimited sites on Founder Pro and Agency. We schedule the cutover and verify it before changing DNS.",
    ],
    [
      "What happens at renewal?",
      "Your plan renews at the price shown when you sign up. There are no introductory-rate games.",
    ],
    [
      "Is there a refund window?",
      "There is a 30-day refund window. Annual plans are refunded pro-rata after that.",
    ],
    [
      "Can I upgrade later?",
      "Yes. You can upgrade your plan as your needs change. The account team can help you choose the right next package.",
    ],
    [
      "What do hosting customers get from NagaVision?",
      "NagaVision is developing additional AI tools and web apps for hosting customers. These will be announced as each tool becomes available.",
    ],
  ];

  return (
    <section id="faq" className="nh-faq relative">
      <div className="mx-auto grid max-w-[1300px] items-start gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20 lg:py-32">
        <Reveal>
          <p className="nh-eyebrow nh-eyebrow-light">The useful details</p>
          <h2 className="mt-5 font-display text-[clamp(2.8rem,5vw,5rem)] font-extrabold leading-[0.9] tracking-[-0.075em] text-[#151a17]">
            Questions,<br /><span>answered.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-[#657067] sm:text-lg">
            Clear answers before you commit. Need a hand choosing? Speak to the team before you sign up.
          </p>
          <a href="#plans" className="nh-text-link mt-7 inline-flex items-center gap-2 text-sm font-bold">
            Compare the plans <ArrowRight className="h-4 w-4" />
          </a>
        </Reveal>
        <Reveal delay={100}>
          <Accordion type="single" collapsible className="nh-faq-list grid w-full gap-x-8 sm:grid-cols-2">
            {faqs.map(([question, answer]) => (
              <AccordionItem key={question} value={question} className="nh-faq-item">
                <AccordionTrigger className="py-5 text-left text-base font-bold text-[#151a17] hover:no-underline sm:text-lg">
                  {question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-[#667168] sm:text-base">
                  {answer}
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
    <section className="nh-final-cta relative isolate flex min-h-[620px] items-center overflow-hidden px-5 py-28 sm:px-8">
      <div className="nh-final-image" style={{ backgroundImage: "url(" + fibre + ")" }} aria-hidden="true" />
      <div className="nh-final-glow" aria-hidden="true" />
      <div className="nh-final-grid" aria-hidden="true" />
      <Reveal className="relative z-10 mx-auto max-w-5xl text-center">
        <p className="nh-eyebrow justify-center"><span className="nh-live-dot" /> Make your next move</p>
        <h2 className="mt-7 font-display text-[clamp(3.1rem,7vw,7rem)] font-extrabold leading-[0.87] tracking-[-0.08em] text-white">
          Give your website<br /><span>a better home.</span>
        </h2>
        <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-white/65 sm:text-xl">
          Straightforward hosting, proper control and a team that understands what you're building.
        </p>
        <a href="#plans" className="nh-primary-cta group mt-9 inline-flex items-center gap-3 rounded-full px-8 py-4 text-sm font-extrabold">
          Explore hosting plans <MoveRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </a>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="nh-footer">
      <div className="mx-auto flex max-w-[1500px] flex-col items-start justify-between gap-6 px-5 py-9 sm:px-8 md:flex-row md:items-center">
        <a href="#top" className="flex items-center gap-3">
          <span className="naga-mark flex h-8 w-8 items-center justify-center rounded-lg text-xs font-black">N</span>
          <span className="font-display text-lg font-extrabold tracking-[-0.04em] text-white">Naga Host</span>
        </a>
        <p className="text-sm text-white/42">© {new Date().getFullYear()} NagaVision Ltd · Registered in England</p>
        <a href="#top" className="text-xs font-bold uppercase tracking-[0.15em] text-white/55 transition-colors hover:text-white">Back to top ↑</a>
      </div>
    </footer>
  );
}

function Landing() {
  return (
    <div className="nh-page min-h-screen bg-background text-foreground">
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
