import { useState } from "react";
import { ArrowRight, Globe, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { runScan, ScanResult } from "@/lib/scanner";
import { toast } from "sonner";

interface Props {
  onResult: (r: ScanResult) => void;
}

const ScannerHero = ({ onResult }: Props) => {
  const [target, setTarget] = useState("demo-business.com");
  const [scanning, setScanning] = useState(false);
  const [phase, setPhase] = useState("");

  const phases = [
    "Resolving DNS records…",
    "Probing TLS / SSL handshake…",
    "Inspecting HTTP headers…",
    "Crawling exposed endpoints…",
    "Auditing dependencies (ArmorClaw)…",
    "Enforcing policy graph (ArmorIQ)…",
    "Compiling compliance report…",
  ];

  const handleScan = async () => {
    const cleaned = target.trim().replace(/^https?:\/\//, "").replace(/\/$/, "");
    if (!cleaned || cleaned.length < 3) {
      toast.error("Please enter a valid domain or API endpoint.");
      return;
    }
    setScanning(true);
    for (let i = 0; i < phases.length; i++) {
      setPhase(phases[i]);
      await new Promise((r) => setTimeout(r, 380));
    }
    const result = runScan(cleaned);
    setScanning(false);
    setPhase("");
    onResult(result);
  };

  return (
    <section className="relative mx-auto max-w-5xl px-6 pt-16 pb-12 text-center sm:pt-24">
      <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 backdrop-blur">
        <Sparkles className="h-3.5 w-3.5 text-primary" />
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
          Powered by ArmorClaw + ArmorIQ
        </span>
      </div>

      <h1 className="mt-6 font-mono text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
        Your business's
        <br />
        <span className="text-gradient-primary">digital first aid kit.</span>
      </h1>

      <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
        Run a one-click cybersecurity health check on any website or API.
        Get a traffic-light verdict, plain-English fixes, and a compliance log —
        no security team required.
      </p>

      {/* Scanner input */}
      <div className="mx-auto mt-10 max-w-2xl">
        <div className="group relative flex items-center gap-2 rounded-2xl border border-border bg-card/80 p-2 shadow-card backdrop-blur transition-all focus-within:border-primary/60 focus-within:shadow-elegant">
          <div className="flex h-12 items-center pl-3 text-muted-foreground">
            <Globe className="h-5 w-5" />
          </div>
          <input
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !scanning && handleScan()}
            disabled={scanning}
            placeholder="enter domain or API endpoint…"
            className="h-12 flex-1 bg-transparent font-mono text-sm outline-none placeholder:text-muted-foreground sm:text-base"
          />
          <Button
            onClick={handleScan}
            disabled={scanning}
            size="lg"
            className="h-12 gap-2 rounded-xl bg-gradient-to-r from-primary to-accent font-semibold text-primary-foreground hover:opacity-90"
          >
            {scanning ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                Run Scan <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>
        </div>

        <div className="mt-4 flex h-6 items-center justify-center gap-2 font-mono text-xs text-muted-foreground">
          {scanning && (
            <>
              <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
              <span className="animate-fade-up">{phase}</span>
            </>
          )}
          {!scanning && (
            <span className="opacity-60">
              try: <button onClick={() => setTarget("demo-business.com")} className="underline-offset-4 hover:text-primary hover:underline">demo-business.com</button>
              {" · "}
              <button onClick={() => setTarget("api.acme.io/v1")} className="underline-offset-4 hover:text-primary hover:underline">api.acme.io/v1</button>
            </span>
          )}
        </div>
      </div>
    </section>
  );
};

export default ScannerHero;
