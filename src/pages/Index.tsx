import { useEffect, useRef, useState } from "react";
import Logo from "@/components/Logo";
import ScannerHero from "@/components/ScannerHero";
import ResultsDashboard from "@/components/ResultsDashboard";
import FeatureGrid from "@/components/FeatureGrid";
import { ScanResult } from "@/lib/scanner";
import { useAuth, useHistory, LoginForm, HistoryList } from "@/lib/auth";
import { LogOut, History as HistoryIcon, User, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const Index = () => {
  const { user, login, logout, loading } = useAuth();
  const { history, addToHistory, clearHistory } = useHistory(user);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const resultsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (result) {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      if (user) {
        addToHistory(result);
      }
    }
  }, [result, user]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[image:var(--gradient-card)] p-6">
        <div className="mb-8 flex items-center gap-3">
          <Logo />
        </div>
        <LoginForm onLogin={login} />
        <footer className="mt-12 text-center">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground opacity-60">
            ArmorClaw Security Suite
          </p>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Logo />
        <nav className="hidden items-center gap-7 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground sm:flex">
          <a href="#scan" className="hover:text-primary">scan</a>
          <a href="#features" className="hover:text-primary">features</a>
          <div className="flex items-center gap-4 pl-4 border-l border-border/60">
            <button 
              onClick={() => setShowHistory(!showHistory)}
              className={`flex items-center gap-2 transition-colors ${showHistory ? 'text-primary' : 'hover:text-primary'}`}
            >
              <HistoryIcon className="h-3.5 w-3.5" /> history
            </button>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/40 border border-border/40">
              <User className="h-3.5 w-3.5 text-primary" />
              <span className="text-foreground">{user.name.split(' ')[0]}</span>
            </div>
            <button onClick={logout} className="hover:text-destructive transition-colors">
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        </nav>
      </header>

      <main id="scan" className="relative">
        {/* History Sidebar/Overlay */}
        {showHistory && (
          <div className="absolute right-6 top-0 z-50 w-full max-w-xs animate-fade-down">
            <div className="rounded-2xl border border-border bg-card/90 p-5 shadow-elegant backdrop-blur-xl">
              <HistoryList 
                history={history} 
                onSelect={(r) => {
                  setResult(r);
                  setShowHistory(false);
                }} 
                onClear={clearHistory}
              />
            </div>
          </div>
        )}

        <ScannerHero onResult={setResult} />

        <div ref={resultsRef}>
          {result && <ResultsDashboard result={result} onReset={() => setResult(null)} />}
        </div>

        <div id="features">
          <FeatureGrid />
        </div>
      </main>

      <footer className="border-t border-border/60 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-xs text-muted-foreground sm:flex-row">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-3.5 w-3.5 text-primary/60" />
            <span className="font-mono">© Digital First Aid Kit · ArmorClaw + ArmorIQ</span>
          </div>
          <span className="font-mono uppercase tracking-[0.2em]">Developed by Vibe_Coders</span>
        </div>
      </footer>
    </div>
  );
};

export default Index;
