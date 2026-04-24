export type Severity = "critical" | "warning" | "success";
export type Engine = "ArmorClaw" | "ArmorIQ";

export interface Finding {
  id: string;
  category: string;
  title: string;
  severity: Severity;
  description: string;
  fix: string;
  detail: string;
  engine: Engine;
}

export interface ScanResult {
  target: string;
  scannedAt: string;
  score: number; // 0-100
  overall: Severity;
  findings: Finding[];
  policies: { name: string; passed: boolean }[];
  duration: string;
}

const ARMOR_CLAW_FINDINGS: Omit<Finding, "id" | "engine">[] = [
  {
    category: "TLS / SSL",
    title: "Weak TLS 1.0 cipher suite detected",
    severity: "critical",
    description:
      "Server negotiates legacy TLS 1.0 with RC4 cipher — vulnerable to BEAST and POODLE attacks.",
    fix: "Disable TLS 1.0/1.1 on your server. Enforce TLS 1.2+ with modern AEAD ciphers (AES-GCM, ChaCha20).",
    detail: "Endpoint: 443/tcp · Cipher: TLS_RSA_WITH_RC4_128_SHA · CVE-2011-3389",
  },
  {
    category: "Dependencies",
    title: "Outdated library: lodash@4.17.11",
    severity: "critical",
    description:
      "Prototype-pollution vulnerability (CVE-2019-10744) found in lodash < 4.17.12. High-severity.",
    fix: "Upgrade to lodash@^4.17.21 and re-run dependency audit. Add Renovate/Dependabot to your CI.",
    detail: "Package: lodash · Installed: 4.17.11 · Fixed in: 4.17.12 · CVSS 9.1",
  },
  {
    category: "Secrets",
    title: "Exposed API key in /js/app.bundle.js",
    severity: "critical",
    description:
      "A Stripe-style live secret key was found in a publicly served JavaScript bundle.",
    fix: "Rotate the key immediately, move secrets server-side, and add gitleaks/trufflehog to CI.",
    detail: "Pattern: sk_live_******** · Path: /static/js/app.bundle.js:1:24891",
  },
];

const ARMOR_IQ_FINDINGS: Omit<Finding, "id" | "engine">[] = [
  {
    category: "API Config",
    title: "CORS allows wildcard origin (*) with credentials",
    severity: "warning",
    description:
      "API responds with Access-Control-Allow-Origin: * while allowing credentials — risk of cross-origin data theft.",
    fix: "Restrict CORS to an explicit allow-list of trusted origins. Never combine '*' with credentials: true.",
    detail: "Endpoint: /api/v1/* · Header: Access-Control-Allow-Credentials: true",
  },
  {
    category: "Headers",
    title: "Missing security headers",
    severity: "warning",
    description:
      "Strict-Transport-Security, Content-Security-Policy, and X-Frame-Options are not set.",
    fix: "Add HSTS (max-age 31536000), a strict CSP, and X-Frame-Options: DENY at the edge / load balancer.",
    detail: "Missing: HSTS · CSP · X-Frame-Options · Referrer-Policy",
  },
];

const SUCCESS_FINDINGS: Omit<Finding, "id" | "engine">[] = [
  {
    category: "TLS / SSL",
    title: "HTTPS enforced site-wide",
    severity: "success",
    description: "All HTTP traffic is correctly redirected to HTTPS with a valid certificate chain.",
    fix: "Keep your certificate auto-renewal active (Let's Encrypt / ACME).",
    detail: "Issuer: Let's Encrypt R3 · Expires in 64 days",
  },
  {
    category: "Auth",
    title: "Rate limiting active on /login",
    severity: "success",
    description: "Endpoint rejects > 10 requests / minute with 429 — brute-force resistance confirmed.",
    fix: "Maintain monitoring and alert on sustained 429 spikes.",
    detail: "Limit: 10 req/min · Window: rolling 60s",
  },
];

const ALL_POLICIES = [
  { name: "HTTPS required for all endpoints", weight: 10 },
  { name: "No outdated libraries (CVSS ≥ 7)", weight: 20 },
  { name: "No exposed secrets in client bundles", weight: 25 },
  { name: "TLS 1.2+ enforced", weight: 15 },
  { name: "Security headers present", weight: 10 },
  { name: "Rate limiting on auth endpoints", weight: 20 },
];

// Simple deterministic pseudo-random based on string seed
const getSeed = (str: string) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
};

export const runScan = (target: string): ScanResult => {
  const seed = getSeed(target);
  const isDemo = target.includes("demo-business.com") || target.includes("api.acme.io");

  const findings: Finding[] = [];
  const policies: { name: string; passed: boolean }[] = [];

  // Simulate dynamic findings based on seed (unless it's a demo target)
  if (isDemo) {
    ARMOR_CLAW_FINDINGS.forEach((f, i) => findings.push({ ...f, id: `ac-${i}`, engine: "ArmorClaw" }));
    ARMOR_IQ_FINDINGS.forEach((f, i) => findings.push({ ...f, id: `aiq-${i}`, engine: "ArmorIQ" }));
    SUCCESS_FINDINGS.forEach((f, i) => findings.push({ ...f, id: `s-${i}`, engine: "ArmorClaw" }));
  } else {
    // Generate some random findings for non-demo targets
    if (seed % 3 === 0) {
      findings.push({ ...ARMOR_CLAW_FINDINGS[0], id: "ac-0", engine: "ArmorClaw" });
    }
    if (seed % 2 === 0) {
      findings.push({ ...ARMOR_IQ_FINDINGS[1], id: "aiq-1", engine: "ArmorIQ" });
    }
    findings.push({ ...SUCCESS_FINDINGS[0], id: "s-0", engine: "ArmorClaw" });
  }

  // Calculate policies
  ALL_POLICIES.forEach((p, i) => {
    const passed = isDemo ? (i === 0 || i === 5) : (seed + i) % 2 === 0;
    policies.push({ name: p.name, passed });
  });

  const critical = findings.filter((f) => f.severity === "critical").length;
  const warning = findings.filter((f) => f.severity === "warning").length;

  // Score: start 100, subtract weighted penalties
  const score = Math.max(5, 100 - critical * 25 - warning * 12);
  const overall: Severity = critical > 0 ? "critical" : warning > 0 ? "warning" : "success";

  return {
    target,
    scannedAt: new Date().toISOString(),
    score,
    overall,
    findings,
    policies,
    duration: `${(2.2 + (seed % 10) / 10).toFixed(1)}s`,
  };
};

export const severityMeta: Record<
  Severity,
  { label: string; tone: string; ring: string; dot: string }
> = {
  critical: {
    label: "Critical",
    tone: "text-critical",
    ring: "border-critical/40 bg-critical/10",
    dot: "bg-critical shadow-[0_0_12px_hsl(var(--critical))]",
  },
  warning: {
    label: "Warning",
    tone: "text-warning",
    ring: "border-warning/40 bg-warning/10",
    dot: "bg-warning shadow-[0_0_12px_hsl(var(--warning))]",
  },
  success: {
    label: "Secure",
    tone: "text-success",
    ring: "border-success/40 bg-success/10",
    dot: "bg-success shadow-[0_0_12px_hsl(var(--success))]",
  },
};

export const exportReport = (result: ScanResult) => {
  const date = new Date(result.scannedAt).toLocaleString();
  const critical = result.findings.filter(f => f.severity === 'critical').length;
  const warning = result.findings.filter(f => f.severity === 'warning').length;
  const success = result.findings.filter(f => f.severity === 'success').length;

  const content = `
==================================================
        ARMORCLAW + ARMORIQ SECURITY REPORT
==================================================

TARGET: ${result.target}
DATE:   ${date}
SCORE:  ${result.score}/100
STATUS: ${result.overall.toUpperCase()}

--------------------------------------------------
SUMMARY
--------------------------------------------------
CRITICAL ISSUES: ${critical}
WARNINGS:        ${warning}
PASSING CHECKS:  ${success}
SCAN DURATION:   ${result.duration}

--------------------------------------------------
DETAILED FINDINGS
--------------------------------------------------
${result.findings.map(f => `
[${f.severity.toUpperCase()}] ${f.title}
Engine:   ${f.engine}
Category: ${f.category}
Detail:   ${f.detail}
Fix:      ${f.fix}
`).join('\n')}

--------------------------------------------------
POLICY ENFORCEMENT (ARMORIQ)
--------------------------------------------------
${result.policies.map(p => `[${p.passed ? 'PASS' : 'FAIL'}] ${p.name}`).join('\n')}

--------------------------------------------------
END OF REPORT
Generated by ArmorClaw Security Suite
==================================================
  `.trim();

  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `security-report-${result.target}-${result.scannedAt.slice(0, 10)}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
