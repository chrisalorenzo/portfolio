# Christopher Austin Lorenzo - Portfolio

I'm an IT Service Desk Analyst II building toward cloud, network, and infrastructure engineering. This portfolio documents hands-on labs alongside the tools on my resume.

**Live site:** https://chrisalorenzo.com

## Purpose

I use this repository to build my public portfolio. It shows what I've built and validated, labels projects Running or Building, and links to the repositories, resume, and contact channels for each project.

## Pages

- **Home** (`/`): name, role, value line, three proof points, resume and contact above the fold; case study summaries, side projects, experience, notes from the blog
- **Work** (`/work/`): every case study and the side projects
- **Case studies** (`/work/<slug>/`): one shape each: problem, constraints, what I did, outcome with numbers, what I'd do next
- **Skills** (`/skills/`): a skills matrix where each skill links to the case study that proves it, and certification status
- **Lab** (`/lab/`): the lab by role, the photo slot and the node table

Every page ends with the contact call to action. Search (Pagefind) opens from the header, `/` or Cmd/Ctrl-K.

## Featured Engineering Projects

| Project | Status | What it shows |
|---|---|---|
| [Home Network Infrastructure / HA DNS](https://github.com/stayZ3RO/dns) | Running | Pi-hole + Unbound + Keepalived HA DNS, Prometheus/Grafana/Alertmanager monitoring, validated failover |
| [Managed Network Infrastructure Lab](https://github.com/stayZ3RO/netlab) | Running | UDM Pro and USW-24-PoE have been the core since 2026-09-27; workstations and Wi-Fi moved onto their own segments behind zone policies in November 2026, servers next. Earlier Omada evidence is labeled historical. |
| [AWS Network Automation Lab](https://github.com/stayZ3RO/cloud-netlab) | Building, CI-validated | Reusable Terraform/OpenTofu VPC module + Python drift-detection CLI, tested and CI-gated, no cloud resources applied |
| [VPS Cloud Infrastructure Lab](https://github.com/stayZ3RO/vps-lab) | Running | Netcup VPS with Caddy HTTPS. Kuma monitors: see the status page. Discord and self-hosted ntfy alerts have been live since 2026-09-28. Umami is on the public sites. |
| Service desk automation platform | Building | Automation workflows plus native and Grafana dashboards for the ticketing queue; workflows are staged pending approval |
| Homelab command center | Building | Self-hosted operations console for the lab (React, FastAPI, MongoDB); v1 is code-complete locally and not yet deployed against the live lab |
| Service desk diagnostic toolkit | Running | Portable PowerShell and WPF diagnostics toolkit for Windows triage, with sanitized ticket-ready summaries |

## Technology Stack

- React components rendered to static HTML at build time (`react-dom/server`), no client-side React
- Vite for the page shell and CSS
- Plain CSS (no framework), the design shared with the blog; see `DESIGN.md`
- Pagefind for static search
- Social cards rendered at build time with resvg
- Cloudflare Pages static hosting

## Build and preview

```bash
npm ci
npm test
npm run build
npm run preview   # http://127.0.0.1:4173/
```

`npm run build` writes every page to `dist/`, one social card per page to `dist/og/`, and the search index to `dist/pagefind/`, then checks the CSP. The Vite base path is `/`; the site is served from the domain root. The preview server does not redirect `/work/ha-dns` to `/work/ha-dns/` or serve `404.html`; Cloudflare Pages does both.

## Repository Structure

```text
portfolio/
|-- index.html            page shell (head, CSS, scripts)
|-- vite.config.js
|-- fonts/                TTFs for the social cards (build only)
|-- public/               fonts, resume, search.js, _headers
|-- scripts/
|   |-- prerender.mjs     writes every route and its social card
|   |-- og.mjs            social card template
|   |-- gen-meta.mjs      last commit date for the footer
|   `-- tests/
`-- src/
    |-- entry-server.jsx  the route list
    |-- pages/            one component per page
    `-- site/             layout, diagrams, shared parts, data.js, CSS
```

## Deployment

Hosted on **Cloudflare Pages**. Pushing to `main` triggers a Cloudflare Pages build (`npm run build`, publish directory `dist/`) which deploys automatically. No manual deploy step is required. `chrisalorenzo.com` and `www.chrisalorenzo.com` are attached as custom domains in the Cloudflare Pages project; DNS is managed in Cloudflare (Porkbun is the registrar only).

## Public-Safety Note

This site and repository are intentionally scoped to public-safe content: no secrets, tokens, credentials, internal IP addresses, sensitive hostnames, or detailed firewall/remote-access configuration. Private or in-progress projects are described at a high level only, without exposing internal operational detail.
