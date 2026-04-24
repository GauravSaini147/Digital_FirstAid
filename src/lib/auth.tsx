import { useState, useEffect } from "react";
import { User, LogOut, History, Shield, Key } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { ScanResult } from "@/lib/scanner";

// --- Types ---

export interface UserProfile {
  email: string;
  name: string;
}

export interface HistoryItem {
  id: string;
  result: ScanResult;
  timestamp: string;
}

// --- Auth Hook ---

export const useAuth = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("armor_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (email: string, name: string) => {
    const newUser = { email, name };
    localStorage.setItem("armor_user", JSON.stringify(newUser));
    setUser(newUser);
    toast.success(`Welcome back, ${name}!`);
  };

  const logout = () => {
    localStorage.removeItem("armor_user");
    setUser(null);
    toast.info("Logged out successfully.");
  };

  return { user, login, logout, loading };
};

// --- History Hook ---

export const useHistory = (user: UserProfile | null) => {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    if (user) {
      const savedHistory = localStorage.getItem(`armor_history_${user.email}`);
      if (savedHistory) {
        setHistory(JSON.parse(savedHistory));
      } else {
        setHistory([]);
      }
    } else {
      setHistory([]);
    }
  }, [user]);

  const addToHistory = (result: ScanResult) => {
    if (!user) return;
    const newItem: HistoryItem = {
      id: `hist-${Date.now()}`,
      result,
      timestamp: new Date().toISOString(),
    };
    const newHistory = [newItem, ...history].slice(0, 50); // Keep last 50
    localStorage.setItem(`armor_history_${user.email}`, JSON.stringify(newHistory));
    setHistory(newHistory);
  };

  const clearHistory = () => {
    if (!user) return;
    localStorage.removeItem(`armor_history_${user.email}`);
    setHistory([]);
    toast.info("History cleared.");
  };

  return { history, addToHistory, clearHistory };
};

// --- Components ---

export const LoginForm = ({ onLogin }: { onLogin: (email: string, name: string) => void }) => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) {
      toast.error("Please fill in all fields.");
      return;
    }
    onLogin(email, name);
  };

  return (
    <Card className="mx-auto w-full max-w-md border-border/60 bg-card/70 backdrop-blur">
      <CardHeader>
        <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Key className="h-5 w-5" />
        </div>
        <CardTitle className="text-xl">Sign in to ArmorClaw</CardTitle>
        <CardDescription>Access your scan history and premium features.</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-background/50"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              placeholder="john@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-background/50"
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full gap-2">
            Continue <User className="h-4 w-4" />
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};

export const HistoryList = ({ 
  history, 
  onSelect, 
  onClear 
}: { 
  history: HistoryItem[], 
  onSelect: (r: ScanResult) => void,
  onClear: () => void
}) => {
  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="mb-4 rounded-full bg-muted p-4">
          <History className="h-8 w-8 text-muted-foreground opacity-20" />
        </div>
        <h3 className="text-lg font-semibold">No history yet</h3>
        <p className="max-w-[200px] text-sm text-muted-foreground">
          Run your first scan to see it recorded here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Recent Scans</h3>
        <Button variant="ghost" size="sm" onClick={onClear} className="h-7 text-[10px] uppercase tracking-wider text-muted-foreground hover:text-destructive">
          Clear All
        </Button>
      </div>
      <div className="grid gap-2">
        {history.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelect(item.result)}
            className="group flex w-full items-center justify-between rounded-xl border border-border/40 bg-secondary/20 p-3 text-left transition-all hover:border-primary/40 hover:bg-secondary/40"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{item.result.target}</p>
              <p className="text-[10px] text-muted-foreground">
                {new Date(item.timestamp).toLocaleDateString()} · {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-end">
                <span className={`text-xs font-bold ${
                  item.result.overall === 'critical' ? 'text-critical' : 
                  item.result.overall === 'warning' ? 'text-warning' : 'text-success'
                }`}>
                  {item.result.score}
                </span>
                <span className="text-[9px] uppercase tracking-tighter text-muted-foreground">score</span>
              </div>
              <Shield className={`h-4 w-4 ${
                item.result.overall === 'critical' ? 'text-critical' : 
                item.result.overall === 'warning' ? 'text-warning' : 'text-success'
              }`} />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
