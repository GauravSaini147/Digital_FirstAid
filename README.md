# ArmorClaw - Digital First Aid Kit for Your Business

ArmorClaw is a modern, one-click cybersecurity health check tool designed for websites and API endpoints. It provides a traffic-light verdict, plain-English fixes, and a comprehensive compliance log, making security accessible without needing a dedicated security team.

## Features

- **One-Click Scanning**: Probes DNS, TLS/SSL, HTTP headers, and exposed endpoints.
- **Vulnerability Assessment**: Identifies critical issues like weak cipher suites, outdated libraries (CVE tracking), and exposed secrets.
- **Compliance Policy Graph**: Automatically checks against security best practices (HTTPS, HSTS, CSP, Rate Limiting).
- **Interactive Dashboard**: Visualizes security scores and provides actionable remediation steps.
- **Modern UI/UX**: Built with React, Tailwind CSS, and Framer Motion for a smooth, high-fidelity experience.

## Tech Stack

- **Framework**: [React 18](https://reactjs.org/) with [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Components**: [Radix UI](https://www.radix-ui.com/) & [shadcn/ui](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Data Fetching**: [TanStack Query (React Query)](https://tanstack.com/query/latest)
- **Forms**: [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)

## Getting Started

### Prerequisites

- Node.js (Latest LTS recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd "SECURE TOOL"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## Project Structure

- `src/components`: UI components and feature-specific blocks (Scanner, Results, Features).
- `src/lib`: Core logic, including the mock scanner engine (`scanner.ts`).
- `src/pages`: Application pages (Index, NotFound).
- `src/hooks`: Custom React hooks for state and UI management.

## Testing

Run unit tests using Vitest:
```bash
npm run test
```

## License

MIT
