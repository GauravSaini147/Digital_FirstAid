import { Severity, severityMeta } from "@/lib/scanner";

interface Props {
  score: number;
  overall: Severity;
}

const ScoreGauge = ({ score, overall }: Props) => {
  const meta = severityMeta[overall];
  const radius = 70;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (score / 100) * circ;

  const strokeColor =
    overall === "critical"
      ? "hsl(var(--critical))"
      : overall === "warning"
      ? "hsl(var(--warning))"
      : "hsl(var(--success))";

  return (
    <div className="relative grid h-44 w-44 place-items-center">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 160 160">
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke="hsl(var(--border))"
          strokeWidth="10"
        />
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{
            transition: "stroke-dashoffset 1.2s cubic-bezier(0.22, 1, 0.36, 1)",
            filter: `drop-shadow(0 0 8px ${strokeColor})`,
          }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <div className={`font-mono text-5xl font-extrabold ${meta.tone}`}>{score}</div>
          <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Health score
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScoreGauge;
