import { ShieldCheck } from "lucide-react";

const Logo = () => (
  <div className="flex items-center gap-2.5">
    <div className="relative grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground glow-primary">
      <ShieldCheck className="h-5 w-5" strokeWidth={2.5} />
    </div>
    <div className="flex flex-col leading-tight">
      <span className="font-mono text-sm font-bold tracking-tight">
        DIGITAL <span className="text-primary">FIRST AID</span>
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        ArmorClaw × ArmorIQ
      </span>
    </div>
  </div>
);

export default Logo;
