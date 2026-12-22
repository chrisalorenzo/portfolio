/* Site data. SYSTEMS rows were rewritten 2026-09-29 with real content
   from project repo READMEs and memory notes. Status words are honest:
   running / building reflect verified state, and rows say what is pending
   instead of implying completion. Live lab status now lives in status.js;
   the old LAB_STATUS stub was removed 2026-09-29 as dead code. */

export const SYSTEMS = [
  {
    status: 'building',
    title: 'Service desk automation platform',
    diagram: 'desk',
    outcome: 'Ticketing workflows and dashboards the desk runs on, built in my off hours.',
    pills: ['n8n', 'Grafana', 'ticketing API'],
    body: {
      type: 'declog',
      blocks: [
        {
          label: 'WHAT I BUILT',
          text: 'Around 10 n8n workflows on manual trigger. Each one validates ticketing API auth first and refuses to emit a false "zero open tickets" report when auth fails. Behind them sit 2 native platform dashboard pages (live queue status and KB health, refreshed hourly, viewable by every licensed user) and 4 Grafana dashboards: leadership queue split plus assignee workload plus aging backlog and SLA watchlist, a personal execution view, KB operations, and queue trends.',
        },
        {
          label: 'WHAT IS LIVE',
          text: 'The dashboards are the live part. Every licensed user can view the native pages, and two leadership stakeholders hold read-only Grafana viewer accounts. Both directors have seen the work and want more of it.',
        },
        {
          label: 'WHAT IS PENDING',
          text: 'The n8n workflows are staged, waiting on leadership approval and platform activation. The AI Metrics variant is excluded from that batch and stays in manual internal testing.',
        },
      ],
    },
  },
  {
    status: 'running',
    title: 'HA DNS lab',
    diagram: 'dns',
    outcome: 'High-availability DNS with recursive resolution, moved from Raspberry Pis to Proxmox VMs.',
    pills: ['Pi-hole', 'Unbound', 'Keepalived', 'Proxmox'],
    links: { github: 'https://github.com/chrisalorenzo/dns' },
    body: {
      type: 'declog',
      blocks: [
        {
          label: 'WHAT I BUILT',
          text: 'A dual-node Pi-hole design behind a Keepalived shared VIP with Unbound for local recursive resolution. The pair moved from physical Raspberry Pis to Proxmox VMs. Monitoring runs on a Proxmox-hosted Docker VM with Prometheus, Grafana, Alertmanager, and a Discord alert hook.',
        },
        {
          label: 'WHAT BROKE',
          text: 'Gravity Sync replicated Pi-hole config between the Pis. After the VM migration its operational status went unrevalidated for a while, so it sat unlisted as a live service until a dedicated pass replaced it with Nebula Sync: hourly selective policy sync between the pair, gravity sets now byte-identical, TLS-verified API access, and alerting proven end to end with an induced-failure test.',
        },
        {
          label: "WHAT I'D DO DIFFERENTLY",
          text: 'Retire replication methods in the same phase as the migration that made them obsolete. History stays useful only when each record carries its phase date.',
        },
      ],
    },
  },
  {
    status: 'running',
    title: 'Managed network infrastructure lab',
    diagram: 'net',
    outcome: 'UniFi UDM Pro and USW-24-PoE since 2026-09-27; stations and Wi-Fi moved onto their own segments behind zone policies in November 2026, servers next.',
    pills: ['UniFi UDM Pro', 'USW-24-PoE', 'Zone firewall', 'VLANs'],
    /* When the blog post "The segmentation tests that passed for the wrong
       reason" is published, point writeup at it
       (https://blog.chrisalorenzo.com/blog/the-segmentation-tests-that-passed-for-the-wrong-reason/)
       and point github at the Phase 2 folder below. */
    links: {
      writeup: 'https://github.com/chrisalorenzo/netlab/tree/main/docs/phase-2-vlan-segmentation',
      github: 'https://github.com/chrisalorenzo/netlab',
    },
    body: {
      type: 'declog',
      blocks: [
        {
          label: 'WHAT I BUILT',
          text: 'Moved routing off the consumer mesh first, onto a TP-Link ER605 router and a managed TL-SG2210P switch with an Omada SDN controller, then replaced that core with a UniFi UDM Pro and USW-24-PoE on 2026-09-27. The Deco units stayed in AP mode through both cutovers, and Pi-hole HA with VIP failover stayed up the whole time. The old ER605 and TL-SG2210P are unplugged and retired.',
        },
        {
          label: 'WHAT BROKE',
          text: 'The second Proxmox node went through a full chassis transplant mid-project and came back as an OptiPlex 3070 Micro with 32GB RAM. The inventory needed a correction afterward, which is why reconciliation is now a documented step instead of an afterthought.',
        },
        {
          label: 'THE PROBLEM',
          text: 'One flat LAN meant any client or Wi-Fi device could reach every server port, the hypervisor consoles included.',
        },
        {
          label: 'WHAT I DID',
          text: 'Seven segments by role, each in its own zone, blocked between zones by default. Then a short list of narrow allows: DNS to the resolver, HTTPS to the reverse proxy, admin ports from named stations, the VPN port to the two subnet routers, the remote desktop ports. Devices moved in order over two days in November: one canary workstation, the other wired stations, the whole Wi-Fi mesh, my admin station last.',
        },
        {
          label: 'THE RESULT',
          text: 'Workstations and Wi-Fi are segmented and a blocked port times out from each of them. Four tests passed for the wrong reason first: the VPN client accepted subnet routes and went around the firewall, remote desktop only broke once that was off, a container-published git port ignored the host firewall, and one of two redundant routers had a host firewall the other did not. Each is fixed. Servers have not moved yet.',
        },
        {
          label: 'WHAT I LEARNED',
          text: 'A test only counts if it would fail without the firewall in the path. A blocked port must time out, and every reachable result needs the first hop of a trace next to it.',
        },
      ],
    },
  },
  {
    status: 'running',
    title: 'VPS cloud edge',
    outcome: 'Public edge on a Netcup VPS: Caddy, HTTPS, a monitored status page, and a hardened host.',
    pills: ['Netcup', 'Caddy', 'Uptime Kuma', 'Tailscale'],
    links: { github: 'https://github.com/chrisalorenzo/vps-lab' },
    body: {
      type: 'list',
      items: [
        'Reverse proxy with Caddy and HTTPS live: the public status page and self-hosted ntfy are publicly accessible over secure connections',
        'Uptime Kuma watches the public edge and alerts through Discord and self-hosted ntfy',
        'SSH and private services reachable over Tailscale only; no public SSH',
        'The portfolio and blog are hosted on Cloudflare Pages, not on the VPS',
        'Still ahead: app-layer auth (Authelia is the candidate), a public Grafana dashboard, backups',
      ],
    },
  },
  {
    status: 'building',
    title: 'Homelab command center',
    outcome: 'A self-hosted ops console for the lab: inventory, monitoring, and subscriptions in one place.',
    pills: ['React', 'FastAPI', 'MongoDB', 'Proxmox'],
    body: {
      type: 'list',
      items: [
        'Single-tenant console: Proxmox discovery, device inventory, an alert inbox, and subscription tracking with a public status page on the roadmap',
        'v1 is code-complete on a local branch; the backend security review closed with the test suite green',
        'Honest scope: not yet deployed against the live lab. Proxmox live discovery and real notification delivery still need hardware validation',
      ],
    },
  },
  {
    status: 'building',
    title: 'Cloud networking as code',
    outcome: 'The VLAN mental model from my rack, expressed as reviewable infrastructure as code. Nothing applied yet.',
    pills: ['OpenTofu', 'Python', 'pytest', 'GitHub Actions'],
    links: { github: 'https://github.com/chrisalorenzo/cloud-netlab' },
    body: {
      type: 'list',
      items: [
        'Reusable network module: VPC, public and private subnets across AZs, internet gateway, routing, and a baseline deny-inbound/allow-egress security group',
        'net-drift-check: a Python CLI that compares desired vs actual network state and exits non-zero on drift, backed by 101 pytest tests',
        'CI runs fmt, validate, and the test suite on every push; no cloud resources have been applied',
        'Honest scope: this is a lab demonstrating IaC authoring and CI-gated testing, not production cloud operations',
      ],
    },
  },
  {
    status: 'running',
    title: 'Service desk diagnostic toolkit',
    outcome: 'A portable PowerShell diagnostics toolkit the desk uses for Windows triage.',
    pills: ['PowerShell', 'WPF', 'Windows'],
    body: {
      type: 'list',
      items: [
        'Guided diagnostics for network, VPN, DNS, app access, Cloud PC, device health, and known fixes',
        'WPF troubleshooting console with dashboard, network, apps, device health, and reporting sections; WinForms and CLI fallbacks',
        'Ticket-ready summaries with sanitized reporting; admin and high-impact repairs gated behind elevation checks and confirmations',
        'Everything in Git with local CI: lint and secret scanning',
      ],
    },
  },
];

export const LAB = [
  {
    id: 'node1', label: 'node a', role: 'PRIMARY',
    hardware: 'OptiPlex 7060 Micro · i5-8500T', ramGB: 32, storage: '256GB NVMe',
    services: [
      { name: 'DNS', purpose: 'DNS + network-wide filtering' },
      { name: 'Tailscale router', card: 'tailscale router', purpose: 'Tailscale subnet router' },
    ],
  },
  {
    id: 'node2', label: 'node b', role: null,
    hardware: 'OptiPlex 3070 Micro', ramGB: 32, storage: '256GB NVMe',
    services: [
      { name: 'DNS secondary', purpose: 'DNS secondary' },
      { name: 'Tailscale router (secondary)', card: 'tailscale router', purpose: 'Tailscale subnet router' },
      { name: 'Container host', card: 'container host', purpose: 'container management' },
      { name: 'Monitoring', card: 'monitoring', purpose: 'Prometheus + Grafana' },
      { name: 'Remote access', card: 'remote access', purpose: 'remote desktop' },
    ],
  },
  {
    id: 'node3', label: 'node c', role: 'BACKUP',
    hardware: 'EliteDesk 800 G3 DM · i5-6500T', ramGB: 16, storage: '256GB NVMe',
    figureRamSuffix: ' · PBS host',
    services: [
      { name: 'Backup server', card: 'Backup server · PBS', purpose: 'Proxmox Backup Server' },
    ],
    figureTip: 'Backup server · Proxmox Backup Server',
  },
];

export const EDGE = {
  id: 'vps-edge', label: 'VPS edge', role: 'PUBLIC EDGE', hardware: 'Netcup VPS',
  services: [
    { name: 'caddy', display: 'Caddy + HTTPS', purpose: 'reverse proxy + HTTPS' },
    { name: 'blog', display: 'blog', purpose: 'engineering blog' },
    { name: 'uptime-kuma', display: 'Uptime Kuma', purpose: 'status monitoring' },
  ],
};

export const NODE_CARDS = LAB.map(({ id, label, role, hardware, ramGB, storage, services }) => ({
  id, label, role,
  spec: `${hardware} · ${ramGB}GB RAM · ${storage}`,
  svcs: services.map(service => service.card ?? service.name),
}));

export const FLEET = [...LAB, EDGE].flatMap(host =>
  host.services.map(service => [service.name, host.id, host.label, service.purpose])
);
