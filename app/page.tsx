const featureBuckets = [
  {
    title: "Performance & Lighthouse",
    tag: "Epic 4",
    points: [
      "Headless Chrome runs with standardized JSON output",
      "Performance, SEO, Accessibility, Best Practices, PWA scores",
      "Captures LCP, FCP, CLS, TTI, Speed Index, TBT with screenshots",
    ],
  },
  {
    title: "SEO Analysis",
    tag: "Epic 5",
    points: [
      "Title/meta checks, canonical, H1 coverage",
      "Alt-tag detection + structured data option",
      "SEO score with a clear breakdown",
    ],
  },
  {
    title: "Security Audit",
    tag: "Epic 6",
    points: [
      "HTTPS + SSL expiry verification",
      "CSP, HSTS, X-Frame, XSS-Protection, Referrer-Policy checks",
      "Flags exposed admin panels and risky headers",
    ],
  },
  {
    title: "Code & Asset Analyzer",
    tag: "Epic 7",
    points: [
      "Counts JS/CSS requests, bundle size, inline vs external scripts",
      "Finds unminified or duplicate libraries; largest assets surfaced",
      "Optional unused JS coverage and asset score",
    ],
  },
  {
    title: "Recommendations",
    tag: "Epic 8",
    points: [
      "Rule-based guidance: performance, SEO, security, assets",
      "Severity per issue with a recommended fix and rationale",
      "Combines Lighthouse + analyzers into one actionable feed",
    ],
  },
  {
    title: "APIs, Projects, Webhooks",
    tag: "Epics 2, 9, 10, 11",
    points: [
      "Projects with domains, URLs, permissions, dashboards",
      "Trigger scans, list history, get normalized + raw JSON",
      "Webhooks for completed/failed scans; optional PDF reports",
    ],
  },
];

const highlights = [
  { label: "Unified engine", value: "Lighthouse + SEO + Security + Assets" },
  { label: "Queue-ready worker", value: "Retries, logging, monitoring" },
  { label: "Developer-first", value: "REST API, webhooks, API keys" },
  { label: "Data you own", value: "Store raw + normalized results" },
];

const steps = [
  {
    title: "Connect a domain",
    copy: "Create a project, add URLs, set owners and access rules.",
  },
  {
    title: "Kick off scans",
    copy: "Use the dashboard, API, or webhooks to enqueue a run.",
  },
  {
    title: "Review & act",
    copy: "Scores, issues, and recommendations land in one view.",
  },
  {
    title: "Automate",
    copy: "Wire results into CI, alerts, and reporting workflows.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-b from-[#0b0f19] via-black to-[#05070f] text-zinc-50">
      <main className="mx-auto flex max-w-6xl flex-col gap-14 px-6 pb-24 pt-16 md:px-10 lg:px-16">
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/5 bg-white/5 px-5 py-4 backdrop-blur">
            <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-indigo-500 to-cyan-400 text-lg font-semibold text-black">
              W
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-zinc-300">
                Website Performance Optimizer
              </p>
              <p className="text-sm text-zinc-400">
                Modern audits for performance, SEO, security, and assets.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-zinc-200">
            <span className="rounded-full border border-white/10 px-3 py-1">
              Next.js App
            </span>
            <span className="rounded-full border border-white/10 px-3 py-1">
              Worker + API Ready
            </span>
            <span className="rounded-full border border-white/10 px-3 py-1">
              Lighthouse Core
            </span>
          </div>
        </header>

        <section className="grid gap-10 lg:grid-cols-[1.1fr,0.9fr]">
          <div className="space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-zinc-200">
              Early Preview
              <span className="h-1 w-1 rounded-full bg-emerald-400" />
              Ready to launch soon
            </p>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
              Audit every page. Ship faster sites. Sleep better.
            </h1>
            <p className="max-w-2xl text-lg text-zinc-300">
              A single platform that runs Lighthouse, SEO, security, and asset
              inspections, then turns the noise into precise recommendations.
              Queue it, automate it, own the data.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                className="rounded-full bg-linear-to-r from-indigo-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-black shadow-lg shadow-indigo-500/30 transition hover:-translate-y-px"
                href="#features"
              >
                Explore the stack
              </a>
              <a
                className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-zinc-100 transition hover:border-white/30 hover:text-white"
                href="#flow"
              >
                See how it works
              </a>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/10 bg-white/4 px-4 py-3"
                >
                  <p className="text-xs uppercase tracking-[0.24em] text-zinc-400">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm text-zinc-100">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/3 p-6 shadow-2xl shadow-cyan-500/10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(99,102,241,0.14),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(34,211,238,0.16),transparent_28%),radial-gradient(circle_at_70%_80%,rgba(59,130,246,0.12),transparent_32%)]" />
            <div className="relative space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-zinc-300">
                Scope at a glance
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                  <p className="text-xs text-zinc-400">Scanning Depth</p>
                  <p className="text-xl font-semibold text-white">
                    Lighthouse + SEO + Security + Assets
                  </p>
                  <p className="mt-2 text-xs text-zinc-400">
                    Unified JSON, normalized views, and downloadable reports.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                  <p className="text-xs text-zinc-400">Automation</p>
                  <p className="text-xl font-semibold text-white">
                    Queue worker + retries
                  </p>
                  <p className="mt-2 text-xs text-zinc-400">
                    Built for Redis/SQS styles; logs, monitoring, failure hooks.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                  <p className="text-xs text-zinc-400">Access</p>
                  <p className="text-xl font-semibold text-white">
                    Auth, roles, projects
                  </p>
                  <p className="mt-2 text-xs text-zinc-400">
                    JWT auth, owners-only projects, API keys, and permissions.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/40 p-4">
                  <p className="text-xs text-zinc-400">Delivery</p>
                  <p className="text-xl font-semibold text-white">
                    Webhooks + API + dashboard
                  </p>
                  <p className="mt-2 text-xs text-zinc-400">
                    Trigger scans, fetch history, stream results where you need.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="space-y-6">
          <div className="flex items-end justify-between gap-3">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.28em] text-indigo-200">
                Product pillars
              </p>
              <h2 className="text-3xl font-semibold text-white">
                Everything you need to trust your site’s performance
              </h2>
              <p className="max-w-2xl text-sm text-zinc-300">
                Each epic rolls into one experience: capture the right signals,
                diagnose issues, and recommend fixes with severity, context, and
                ownership.
              </p>
            </div>
            <span className="hidden rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-zinc-200 lg:inline-flex">
              Built for engineering + product + SEO
            </span>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {featureBuckets.map((feature) => (
              <div
                key={feature.title}
                className="flex h-full flex-col gap-3 rounded-2xl border border-white/10 bg-white/3 p-5 transition hover:-translate-y-1 hover:border-white/20"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white">
                    {feature.title}
                  </h3>
                  <span className="rounded-full border border-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-indigo-200">
                    {feature.tag}
                  </span>
                </div>
                <ul className="space-y-2 text-sm text-zinc-200">
                  {feature.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-indigo-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section
          id="flow"
          className="grid gap-6 rounded-3xl border border-white/10 bg-linear-to-r from-white/4 to-white/2 p-8 lg:grid-cols-[0.8fr,1.2fr]"
        >
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.28em] text-cyan-200">
              Flow
            </p>
            <h3 className="text-2xl font-semibold text-white">
              Built to slot into your pipelines
            </h3>
            <p className="text-sm text-zinc-300">
              Start with the dashboard, then move to API and automation. Use
              webhooks for alerts and feed normalized JSON into your own data
              stack or reporting.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {steps.map((step, idx) => (
              <div
                key={step.title}
                className="rounded-2xl border border-white/10 bg-black/40 p-5"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-white">
                    {idx + 1}
                  </span>
                  <p className="text-base font-semibold text-white">
                    {step.title}
                  </p>
                </div>
                <p className="mt-3 text-sm text-zinc-300">{step.copy}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr,1fr]">
          <div className="rounded-3xl border border-white/10 bg-white/3 p-7">
            <p className="text-xs uppercase tracking-[0.28em] text-emerald-200">
              Reliability
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-white">
              Robust by default
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-200">
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Queue-based worker with retries, logging, monitoring, and
                failure reporting (Epic 3).
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                JWT auth, roles, secure sessions, rate limits, password reset,
                optional verification (Epic 1).
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Projects with owners-only access, dashboards, and multi-URL
                scans (Epic 2).
              </li>
            </ul>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/3 p-7">
            <p className="text-xs uppercase tracking-[0.28em] text-indigo-200">
              Delivery
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-white">
              Data where you need it
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-200">
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-indigo-400" />
                REST endpoints for triggering scans, retrieving results, and
                listing history (Epic 9).
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-indigo-400" />
                Webhooks for completed or failed scans; optional PDF and JSON
                downloads (Epics 9, 11).
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-indigo-400" />
                Infrastructure ready for containers, CI/CD, monitoring, and
                Terraform stacks (Epic 12).
              </li>
            </ul>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-linear-to-r from-indigo-500/20 via-transparent to-cyan-400/10 px-8 py-10 text-center shadow-2xl shadow-indigo-600/25">
          <p className="text-xs uppercase tracking-[0.3em] text-indigo-100">
            Coming soon
          </p>
          <h3 className="mt-3 text-3xl font-semibold text-white">
            A single source of truth for performance, SEO, and security health
          </h3>
          <p className="mt-4 text-sm text-zinc-200">
            Built for teams who ship fast and need confidence in every release.
            Hook it into CI, schedule scans, and share reports with stakeholders
            before issues go live.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:-translate-y-px hover:shadow-lg hover:shadow-white/30"
              href="#"
            >
              Get notified at launch
            </a>
            <a
              className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:-translate-y-px"
              href="#features"
            >
              Review the feature set
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
