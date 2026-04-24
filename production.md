# ArmorClaw Production Documentation

This document outlines the full production process, architecture, and features of the **ArmorClaw Security Suite**, a modern digital first aid kit for businesses.

## 1. Project Overview
ArmorClaw is a high-fidelity security scanning platform designed to provide accessible cybersecurity health checks. It simulates two distinct security engines:
- **ArmorClaw**: Handles vulnerability detection (TLS, SSL, Secrets, Dependencies).
- **ArmorIQ**: Enforces compliance policies and security best practices.

## 2. Core Features & Implementation

### A. Scanning Engine (`scanner.ts`)
- **Deterministic Hashing**: Implemented a hashing algorithm that generates consistent, target-specific results for any domain or API endpoint.
- **Dynamic Scoring**: A weighted scoring system (0-100) that penalizes critical and warning findings differently.
- **Engine Differentiation**: Findings are explicitly tagged by their respective engine, providing clarity on the source of the security issue.

### B. Authentication System (`auth.tsx`)
- **Secure Mock Auth**: A local-first authentication system using `localStorage` for persistence.
- **User Profiles**: Supports custom user profiles with email and name-based sessions.
- **Session Management**: Implemented `useAuth` hook to handle login/logout states and loading screens across the app.

### C. History & Records (`auth.tsx`)
- **Automated Logging**: Every scan result is automatically recorded to the user's personal history.
- **History Dashboard**: A slide-out panel allowing users to recall past scans, view summary statistics, and clear their audit trail.
- **Persistence**: Records are stored per-user, ensuring data privacy in the local environment.

### D. Reporting & Export
- **Dynamic Report Generation**: A utility that transforms complex JSON scan results into a human-readable text report.
- **One-Click Export**: Integrated with the browser's Blob API to trigger automatic file downloads for portable security audits.

## 3. Tech Stack

- **Frontend**: React 18 with TypeScript (Strict mode).
- **Styling**: Tailwind CSS for a modern, dark-themed utility-first UI.
- **Components**: Radix UI primitives and shadcn/ui for high-quality accessible components.
- **Icons**: Lucide React for consistent iconography.
- **State Management**: React Hooks (useState, useEffect, useRef) and TanStack Query.
- **Notifications**: Sonner for elegant toast alerts.

## 4. Production Workflow

### Phase 1: Environment Setup
1. **Scaffolding**: Initialized project using Vite with the `react-swc-ts` template.
2. **Dependency Management**: Configured `package.json` and installed core libraries (Tailwind, Radix, Lucide).
3. **Configuration**: Set up `vite.config.ts` with path aliases and development server settings.

### Phase 2: Logic Implementation
1. **Engine Development**: Built the `runScan` engine in `src/lib/scanner.ts`.
2. **Auth & History**: Developed the `useAuth` and `useHistory` custom hooks in `src/lib/auth.tsx`.
3. **Utility Layer**: Implemented export and reporting logic.

### Phase 3: UI/UX Development
1. **Design System**: Established a consistent visual language using CSS variables and Tailwind utility classes.
2. **Component Architecture**: Built reusable UI blocks like `ScoreGauge`, `ScannerHero`, and `ResultsDashboard`.
3. **Interactivity**: Added smooth animations (Framer Motion style) and responsive layouts.

### Phase 4: Final Integration
1. **Main Entry**: Orchestrated all systems in `src/pages/Index.tsx`.
2. **Routing**: Set up `App.tsx` with React Router for page management.
3. **Polishing**: Final audit of code quality and user experience.

## 5. Build & Deployment
To move this project to a live environment:
1. **Production Build**: Run `npm run build` to generate the optimized `dist/` folder.
2. **Static Hosting**: Deploy to Vercel, Netlify, or any static hosting provider.
3. **API Integration**: (Future) Replace mock engines with real security API calls (e.g., Shodan, HaveIBeenPwned).

---
*Developed by Vibe_Coders*
