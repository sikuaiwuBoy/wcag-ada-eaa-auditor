# wcag-ada-eaa-auditor

Fast, zero-headless-browser **Node.js + Cheerio** CLI and library that audits live websites for high-impact **WCAG 2.1 / 2.2 AA**, **US ADA**, and **EU European Accessibility Act (EAA / German BFSG)** violations, plus `robots.txt` / `llms.txt` AI-crawler readiness and structured-data gaps.

## What It Checks (Exact CSS Selectors Included)

- **Critical WCAG / ADA / EAA Triggers**:
  - Missing or empty `<html lang>` (`WCAG 3.1.1`)
  - `<meta name="viewport">` blocking pinch-to-zoom (`WCAG 1.4.4`)
  - Images missing `alt` attributes (`WCAG 1.1.1`)
  - Interactive buttons lacking accessible names (`WCAG 4.1.2`)
  - Form inputs missing `<label>` / ARIA labels (`WCAG 1.3.1 / 3.3.2`)
- **Serious Structural & Compliance Signals**:
  - Unlabeled links (`WCAG 2.4.4`) & missing `<iframe>` titles (`WCAG 4.1.2`)
  - Duplicate DOM `id` attributes breaking screen-reader label bindings (`WCAG 4.1.1`)
  - Unmuted autoplaying media (`WCAG 1.4.2`)
  - Presence of an Accessibility Statement (`accessibility` / `barrierefreiheit` / `wcag`)
  - AI crawler policy (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `OAI-SearchBot`)

## Quick Start

```bash
npm install
npm test
node src/cli.js https://example.com
```

## Need Fast Code-Level ADA / WCAG Remediation?

Maintained by **PackCrop Dev** — [packcrop.com/about#services](https://packcrop.com/about#services) · `support@packcrop.com`  
24–48 hour fixed-price theme & markup fixes (zero third-party accessibility overlay widgets, before/after verified report).
