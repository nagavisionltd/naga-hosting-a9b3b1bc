import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { ArrowLeft, Check, CreditCard, KeyRound, Lock, ShieldCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PLANS, getPlan } from "@/lib/plans";
import { cn } from "@/lib/utils";

const searchSchema = z.object({
  plan: z.enum(["launch", "studio", "foundry"]).catch("studio"),
});

export const Route = createFileRoute("/checkout")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Checkout — Naga Host Hosting" },
      {
        name: "description",
        content:
          "Complete your Naga Host hosting order. Pick a package, pay securely, and receive your full cPanel account login by email.",
      },
      { property: "og:title", content: "Checkout — Naga Host Hosting" },
      {
        property: "og:description",
        content: "Pay securely and receive your full cPanel account login by email.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Checkout,
});

const STEPS = ["Your account", "Payment", "cPanel handover"];

function Checkout() {
  const { plan: planId } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [step, setStep] = useState(0);
  const [annual, setAnnual] = useState(false);
  const [domainMode, setDomainMode] = useState<"have" | "need" | null>(null);
  const [domainQuery, setDomainQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const [results, setResults] = useState<{ domain: string; price: number }[]>([]);
  const [chosenDomain, setChosenDomain] = useState<{ domain: string; price: number } | null>(null);
  const [haveDomain, setHaveDomain] = useState("");
  const plan = getPlan(planId);
  const price = annual ? plan.annual : plan.monthly;

  async function searchDomains(q: string) {
    if (q.trim().length < 3) return;
    setSearching(true);
    setResults([]);
    try {
      const r = await fetch(
        `https://hosting.nagavision.uk/domain-search.php?q=${encodeURIComponent(q.trim())}`,
      );
      const data = await r.json();
      setResults(data.results ?? []);
    } catch {
      setResults([]);
    } finally {
      setSearching(false);
    }
  }

  const domainTotal = chosenDomain?.price ?? 0;
  const dueToday = (annual ? price * 12 : price) + domainTotal;

  return (
    <div className="min-h-screen bg-sand text-foreground">
      <header className="border-b border-border bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="naga-mark flex h-8 w-8 items-center justify-center rounded-xl text-xs font-black">N</span>
            <span className="font-display text-lg font-bold">Naga Host</span>
          </Link>
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground">
            <Lock className="h-3.5 w-3.5" /> Secure checkout
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to packages
        </Link>
        <h1 className="mt-6 text-[clamp(2rem,5vw,3.25rem)] leading-[1.02] font-bold">
          Complete your <span className="text-spectrum">{plan.name}</span> order
        </h1>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
          <div className="rounded-[1.75rem] border border-border bg-card p-6 shadow-lift sm:p-9">
            <ol className="flex flex-wrap items-center gap-3 text-sm">
              {STEPS.map((s, i) => (
                <li key={s} className="flex items-center gap-3">
                  <span
                    className={cn(
                      "flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold",
                      i <= step
                        ? "bg-spectrum text-flame-foreground"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    {i < step ? <Check className="h-3.5 w-3.5" /> : i + 1}
                  </span>
                  <span className={cn(i === step ? "font-semibold" : "text-muted-foreground")}>
                    {s}
                  </span>
                  {i < STEPS.length - 1 && <span className="h-px w-6 bg-border" />}
                </li>
              ))}
            </ol>

            <div className="mt-9">
              {step === 0 && (
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="name" label="Full name" placeholder="Alex Marsden" />
                  <Field id="email" label="Email" placeholder="alex@studio.co.uk" type="email" />

                  {/* Domain chooser */}
                  <div className="sm:col-span-2 space-y-3">
                    <Label>Domain</Label>
                    <div className="grid grid-cols-2 gap-3">
                      {(
                        [
                          ["have", "I have a domain"],
                          ["need", "I need a domain"],
                        ] as const
                      ).map(([mode, label]) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => {
                            setDomainMode(mode);
                            setChosenDomain(null);
                          }}
                          className={cn(
                            "rounded-xl border px-4 py-3 text-sm font-semibold transition-colors",
                            domainMode === mode
                              ? "border-flame/50 bg-sand"
                              : "border-border hover:bg-muted",
                          )}
                        >
                          {label}
                        </button>
                      ))}
                    </div>

                    {domainMode === "have" && (
                      <div className="space-y-2">
                        <Input
                          id="domain"
                          placeholder="studio.co.uk"
                          className="h-12 rounded-xl"
                          value={haveDomain}
                          onChange={(e) => setHaveDomain(e.target.value)}
                        />
                        <p className="text-xs text-muted-foreground">
                          You'll point it at ns0/ns1.thundercloud.uk after setup — we'll walk you
                          through it.
                        </p>
                      </div>
                    )}

                    {domainMode === "need" && (
                      <div className="space-y-3">
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            searchDomains(domainQuery);
                          }}
                          className="flex gap-2"
                        >
                          <Input
                            placeholder="Search a name, e.g. mybrand"
                            className="h-12 flex-1 rounded-xl"
                            value={domainQuery}
                            onChange={(e) => setDomainQuery(e.target.value)}
                          />
                          <button
                            type="submit"
                            className="rounded-xl border border-border px-5 text-sm font-semibold hover:bg-muted"
                          >
                            {searching ? "…" : "Search"}
                          </button>
                        </form>
                        {results.length > 0 && (
                          <div className="space-y-1.5 rounded-xl border border-border p-2">
                            {results.map((r) => (
                              <button
                                key={r.domain}
                                type="button"
                                onClick={() => setChosenDomain(r)}
                                className={cn(
                                  "flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors",
                                  chosenDomain?.domain === r.domain
                                    ? "bg-sand font-semibold"
                                    : "hover:bg-muted",
                                )}
                              >
                                <span>{r.domain}</span>
                                <span>£{r.price.toFixed(2)}/yr</span>
                              </button>
                            ))}
                          </div>
                        )}
                        {chosenDomain && (
                          <p className="text-xs text-muted-foreground">
                            <strong className="text-foreground">{chosenDomain.domain}</strong> will
                            be registered for you at checkout — renewals billed yearly, reminders
                            sent before every expiry.
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <Field
                    id="username"
                    label="Preferred cPanel username"
                    placeholder="studioco"
                    className="sm:col-span-2"
                  />
                </div>
              )}

              {step === 1 && (
                <div className="grid gap-5 sm:grid-cols-2">
                  <p className="flex items-start gap-2.5 rounded-2xl bg-sand p-4 text-xs text-muted-foreground sm:col-span-2">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-flame" />
                    You'll pay securely on Stripe — card details are handled entirely by Stripe, never
                    by us. You'll be redirected to Stripe to complete payment, then returned here.
                  </p>
                </div>
              )}

              {step === 2 && (
                <div className="rounded-2xl border border-border p-6">
                  <KeyRound className="h-6 w-6 text-flame" />
                  <h2 className="mt-4 text-xl font-bold">What lands in your inbox</h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Within about 60 seconds of a successful payment you receive your full cPanel
                    account — nothing withheld:
                  </p>
                  <dl className="mt-6 space-y-3 font-mono text-sm">
                    {[
                      ["cPanel URL", "https://cloud789.thundercloud.uk:2083"],
                      ["Username", "your chosen username"],
                      ["Password", "one-time link, you set it on first login"],
                      ["Nameservers", "ns0.thundercloud.uk / ns1.thundercloud.uk"],
                      ["FTP + SSH", "enabled"],
                    ].map(([k, v]) => (
                      <div
                        key={k}
                        className="flex flex-wrap justify-between gap-2 border-b border-border/60 pb-2"
                      >
                        <dt className="text-muted-foreground">{k}</dt>
                        <dd className="font-semibold">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              {step > 0 && (
                <button
                  onClick={() => setStep((s) => s - 1)}
                  className="rounded-full border border-border px-6 py-3 text-sm font-semibold transition-colors hover:bg-muted"
                >
                  Back
                </button>
              )}
              {step < 2 ? (
                step === 1 ? (
                  <a
                    href={`/checkout.php?plan=${planId}&cycle=${annual ? "annual" : "monthly"}${chosenDomain ? `&domain=${encodeURIComponent(chosenDomain.domain)}` : ""}`}
                    className="bg-spectrum inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-flame-foreground shadow-lift transition-transform hover:scale-[1.02]"
                  >
                    <CreditCard className="h-4 w-4" /> Pay with card
                  </a>
                ) : (
                  <button
                    onClick={() => setStep((s) => s + 1)}
                    className="bg-spectrum inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-flame-foreground shadow-lift transition-transform hover:scale-[1.02]"
                  >
                    Continue to payment
                  </button>
                )
              ) : (
                <span className="text-sm text-muted-foreground">
                  Connect payments and provisioning to make this order live.
                </span>
              )}
            </div>
          </div>

          <aside className="rounded-[1.75rem] border border-border bg-card p-6 sm:p-8">
            <h2 className="font-display text-lg font-bold">Order summary</h2>
            <div className="mt-5 flex gap-2 rounded-full bg-muted p-1 text-xs font-semibold">
              {[
                ["Monthly", false],
                ["Annual billing", true],
              ].map(([label, val]) => (
                <button
                  key={String(label)}
                  onClick={() => setAnnual(val as boolean)}
                  className={cn(
                    "flex-1 rounded-full px-3 py-2 transition-all",
                    annual === val
                      ? "bg-spectrum text-flame-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="mt-6 space-y-2">
              {PLANS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => navigate({ search: { plan: p.id } })}
                  className={cn(
                    "flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm transition-colors",
                    p.id === plan.id
                      ? "border-flame/50 bg-sand font-semibold"
                      : "border-border hover:bg-muted",
                  )}
                >
                  <span>{p.name}</span>
                  <span>£{(annual ? p.annual : p.monthly).toFixed(2)}/mo</span>
                </button>
              ))}
            </div>
            <div className="mt-6 space-y-2 border-t border-border pt-5 text-sm">
              <Row label={`${plan.name} hosting`} value={`£${price.toFixed(2)}/mo`} />
              {chosenDomain && (
                <Row label={`Domain — ${chosenDomain.domain}`} value={`£${domainTotal.toFixed(2)}/yr`} />
              )}
              <Row label="Setup fee" value="£0.00" />
              <Row label="Migration" value="Included" />
              <div className="flex justify-between pt-3 text-base font-bold">
                <span>Due today</span>
                <span>£{dueToday.toFixed(2)}</span>
              </div>
            </div>
            <ul className="mt-6 space-y-2 text-xs text-muted-foreground">
              {[
                "Full cPanel account after payment",
                "30-day money-back guarantee",
                "Cancel or upgrade at any time",
              ].map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-flame" />
                  {f}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </main>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-muted-foreground">
      <span>{label}</span>
      <span className="text-foreground">{value}</span>
    </div>
  );
}

function Field({
  id,
  label,
  placeholder,
  type = "text",
  className,
}: {
  id: string;
  label: string;
  placeholder: string;
  type?: string;
  className?: string;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} type={type} placeholder={placeholder} className="h-12 rounded-xl" />
    </div>
  );
}
