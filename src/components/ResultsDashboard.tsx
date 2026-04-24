import { useState } from "react";
import { AlertTriangle, CheckCircle2, ChevronDown, FileText, RotateCcw, ShieldAlert, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScanResult, severityMeta, exportReport } from "@/lib/scanner";
import ScoreGauge from "./ScoreGauge";

interface Props {
  result: ScanResult;
  onReset: () => void;
}

const ResultsDashboard = ({ result, onReset }: Props) => {
  const [openId, setOpenId] = useState<string | null>(result.findings[0]?.id ?? null);
  const meta = severityMeta[result.overall];

  const counts = {
    critical: result.findings.filter((f) => f.severity === "critical").length,
    warning: result.findings.filter((f) => f.severity === "warning").length,
    success: result.findings.filter((f) => f.severity === "success").length,
  };

  const headlineCopy =
    result.overall === "critical"
      ? "Critical risks detected — immediate action required."
      : result.overall === "warning"
      ? "Some warnings found — review recommended."
      : "All systems secure. Keep monitoring.";

  return (
    <section className="mx-auto max-w-6xl px-6 pb-24 animate-fade-up">
      {/* Header card */}
      <div className="rounded-3xl border border-border bg-[image:var(--gradient-card)] p-6 shadow-card sm:p-8">
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-6">
            <ScoreGauge score={result.score} overall={result.overall} />
            <div>
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${meta.dot}`} />
                <span className={`font-mono text-xs uppercase tracking-[0.2em] ${meta.tone}`}>
                  {meta.label} status
                </span>
              </div>
              <h2 className="mt-2 max-w-md text-2xl font-bold leading-tight sm:text-3xl">
                {headlineCopy}
              </h2>
              <p className="mt-2 font-mono text-xs text-muted-foreground">
                target: <span className="text-foreground">{result.target}</span> ·
                scanned {new Date(result.scannedAt).toLocaleTimeString()}
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" onClick={onReset} className="gap-2 rounded-xl">
              <RotateCcw className="h-4 w-4" /> New scan
            </Button>
            <Button 
              onClick={() => exportReport(result)}
              className="gap-2 rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground hover:opacity-90"
            >
              <FileText className="h-4 w-4" /> Export report
            </Button>
          </div>
        </div>

        {/* Stat tiles */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <StatTile
            label="Critical"
            value={counts.critical}
            icon={<ShieldAlert className="h-4 w-4" />}
            severity="critical"
          />
          <StatTile
            label="Warnings"
            value={counts.warning}
            icon={<AlertTriangle className="h-4 w-4" />}
            severity="warning"
          />
          <StatTile
            label="Passing"
            value={counts.success}
            icon={<ShieldCheck className="h-4 w-4" />}
            severity="success"
          />
        </div>
      </div>

      {/* Findings + policy panel */}
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
        {/* Findings */}
        <div className="rounded-3xl border border-border bg-card/70 p-6 shadow-card backdrop-blur">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground">
              Findings &amp; suggested fixes
            </h3>
            <span className="font-mono text-xs text-muted-foreground">
              {result.findings.length} issues
            </span>
          </div>

          <div className="space-y-2">
            {result.findings.map((f, idx) => {
              const m = severityMeta[f.severity];
              const isOpen = openId === f.id;
              return (
                <div
                  key={f.id}
                  className={`overflow-hidden rounded-xl border transition-all ${
                    isOpen ? "border-primary/40 bg-secondary/40" : "border-border bg-secondary/20 hover:border-primary/30"
                  }`}
                  style={{ animationDelay: `${idx * 60}ms` }}
                >
                  <button
                    onClick={() => setOpenId(isOpen ? null : f.id)}
                    className="flex w-full items-center gap-4 p-4 text-left"
                  >
                    <span className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${m.dot}`} />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`rounded-md border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${m.ring} ${m.tone}`}>
                          {m.label}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          {f.engine} · {f.category}
                        </span>
                      </div>
                      <p className="mt-1.5 truncate text-sm font-semibold sm:text-base">{f.title}</p>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-border/60 px-4 pb-5 pt-4 animate-fade-up">
                      <p className="text-sm text-muted-foreground">{f.description}</p>
                      <div className="mt-3 rounded-lg bg-background/60 p-3 font-mono text-xs text-muted-foreground">
                        {f.detail}
                      </div>
                      <div className="mt-3 flex items-start gap-2 rounded-lg border border-primary/30 bg-primary/5 p-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <p className="text-sm">
                          <span className="font-semibold text-primary">Fix: </span>
                          {f.fix}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Policy panel */}
        <aside className="space-y-6">
          <div className="rounded-3xl border border-border bg-card/70 p-6 shadow-card backdrop-blur">
            <h3 className="font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground">
              ArmorIQ policy log
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">Compliance enforcement results</p>

            <ul className="mt-5 space-y-3">
              {result.policies.map((p) => (
                <li key={p.name} className="flex items-start gap-3 text-sm">
                  <span
                    className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                      p.passed ? "bg-success/15 text-success" : "bg-critical/15 text-critical"
                    }`}
                  >
                    {p.passed ? "✓" : "✕"}
                  </span>
                  <span className={p.passed ? "" : "text-foreground/90"}>{p.name}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-border bg-[image:var(--gradient-card)] p-6 shadow-card">
            <h3 className="font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground">
              Audit trail
            </h3>
            <div className="mt-4 space-y-2 font-mono text-[11px] text-muted-foreground">
              <div>› scan.id  <span className="text-foreground">{result.scannedAt.slice(11, 19)}-{result.target.slice(0, 4)}</span></div>
              <div>› engines  <span className="text-foreground">ArmorClaw + ArmorIQ</span></div>
              <div>› status   <span className="text-foreground">SDK v1.8.2-stable</span></div>
              <div>› duration <span className="text-foreground">{result.duration}</span></div>
              <div>› checks   <span className="text-foreground">142 passed / {counts.critical + counts.warning} flagged</span></div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};

const StatTile = ({
  label,
  value,
  icon,
  severity,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
  severity: "critical" | "warning" | "success";
}) => {
  const m = severityMeta[severity];
  return (
    <div className={`flex items-center justify-between rounded-2xl border p-4 ${m.ring}`}>
      <div className="flex items-center gap-3">
        <span className={`grid h-9 w-9 place-items-center rounded-xl bg-background/40 ${m.tone}`}>
          {icon}
        </span>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            {label}
          </div>
          <div className={`font-mono text-2xl font-extrabold ${m.tone}`}>{value}</div>
        </div>
      </div>
      <span className={`h-2.5 w-2.5 rounded-full ${m.dot}`} />
    </div>
  );
};

export default ResultsDashboard;
