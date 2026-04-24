import { Activity, FileSearch, GaugeCircle, Lock, ScrollText, Workflow } from "lucide-react";

const features = [
  {
    icon: Lock,
    title: "TLS / SSL strength",
    desc: "Detects weak ciphers, expired certs, and insecure protocol versions.",
  },
  {
    icon: FileSearch,
    title: "Exposed secrets",
    desc: "Finds leaked API keys, tokens, and credentials in public bundles.",
  },
  {
    icon: Activity,
    title: "Dependency CVEs",
    desc: "Cross-references your stack against the latest vulnerability feeds.",
  },
  {
    icon: Workflow,
    title: "API misconfigurations",
    desc: "Checks CORS, auth, rate limits, and verbose error responses.",
  },
  {
    icon: ScrollText,
    title: "Policy enforcement",
    desc: "ArmorIQ enforces HTTPS-only, no-stale-libs, and your custom rules.",
  },
  {
    icon: GaugeCircle,
    title: "Traffic-light dashboard",
    desc: "Green / yellow / red verdicts anyone in your team can read.",
  },
];

const FeatureGrid = () => (
  <section className="mx-auto max-w-6xl px-6 pb-24">
    <div className="mb-10 flex items-end justify-between">
      <div>
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          // capabilities
        </span>
        <h2 className="mt-2 font-mono text-2xl font-bold sm:text-3xl">
          Built for teams without a CISO.
        </h2>
      </div>
    </div>

    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {features.map(({ icon: Icon, title, desc }) => (
        <div
          key={title}
          className="group relative overflow-hidden rounded-2xl border border-border bg-card/60 p-6 backdrop-blur transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-elegant"
        >
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 text-primary">
            <Icon className="h-5 w-5" />
          </div>
          <h3 className="mt-4 text-base font-semibold">{title}</h3>
          <p className="mt-1.5 text-sm text-muted-foreground">{desc}</p>
          <div className="pointer-events-none absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-primary/10 opacity-0 blur-2xl transition-opacity group-hover:opacity-100" />
        </div>
      ))}
    </div>
  </section>
);

export default FeatureGrid;
