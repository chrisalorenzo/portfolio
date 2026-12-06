/* Site content. Every number here traces to a record: the project READMEs,
   the published blog posts, or the lab run records. Status words have one
   meaning each: running (live and checked), building (in progress),
   staged (built, not switched on), documented (written up, current state
   not shown). Labels are roles, never host names or addresses. */

export const EMAIL = 'stayz3ro@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/christopher-l-2118351ab';
export const GITHUB = 'https://github.com/stayZ3ro';
export const BLOG = 'https://blog.chrisalorenzo.com';
export const RESUME = '/resume.pdf';

const post = (slug) => `${BLOG}/blog/${slug}/`;

/* Case studies, strongest first. Every case page uses the same five parts:
   problem, constraints, what I did, outcome (with numbers), what I'd do next. */
export const CASES = [
  {
    slug: 'network-segmentation',
    status: 'running',
    kicker: 'Network segmentation',
    title: 'Segmenting a flat home network',
    problem: 'One flat LAN meant any client or Wi-Fi device could reach every server port, the hypervisor consoles included.',
    result: 'Workstations and Wi-Fi are segmented and a blocked port times out from each of them. Servers have not moved yet.',
    stack: ['UniFi UDM Pro', 'USW-24-PoE', 'Zone firewall', 'VLANs'],
    visual: 'checks',
    shape: {
      problem: [
        'One flat LAN meant any client or Wi-Fi device could reach every server port, the hypervisor consoles included.',
        'The core had already moved to a UniFi UDM Pro and a USW-24-PoE on 2026-09-27. The network was managed, but it was still one segment.',
      ],
      constraints: [
        'The house stays online while devices move, so they moved in a fixed order instead of all at once.',
        'My admin station moved last, so a bad rule could not cut off the station I fix things from.',
        'Servers stay where they are until the client side is proven.',
      ],
      did: [
        'Seven segments by role, each in its own zone, blocked between zones by default.',
        'Then a short list of narrow allows: DNS to the resolver, HTTPS to the reverse proxy, admin ports from named stations, the VPN port to the two subnet routers, the remote desktop ports.',
        'Devices moved in order over two days in November: one canary workstation, the other wired stations, the whole Wi-Fi mesh, my admin station last.',
      ],
      numbers: [
        ['7', 'segments by role, blocked between zones by default'],
        ['4', 'tests that passed for the wrong reason, each fixed'],
        ['2', 'days to move every client, canary first'],
      ],
      outcome: [
        'Workstations and Wi-Fi are segmented and a blocked port times out from each of them.',
        'A test only counts if it would fail without the firewall in the path. A blocked port must time out, and every reachable result needs the first hop of a trace next to it.',
      ],
      next: [
        'Move the servers onto their own segments with the same test rule, one service at a time.',
      ],
    },
    checks: {
      title: 'Four tests that passed for the wrong reason',
      head: ['Test', 'Why it passed for the wrong reason', 'Now'],
      rows: [
        ['VPN client', 'accepted subnet routes and went around the firewall', 'fixed'],
        ['Remote desktop', 'only broke once that was turned off', 'fixed'],
        ['Git port', 'container-published, ignored the host firewall', 'fixed'],
        ['Router pair', 'one of two had a host firewall the other did not', 'fixed'],
      ],
    },
    evidence: [
      ['The segmentation write-up (netlab, phase 2)', 'https://github.com/stayZ3RO/netlab/tree/main/docs/phase-2-vlan-segmentation'],
      ['netlab on GitHub', 'https://github.com/stayZ3RO/netlab'],
    ],
  },
  {
    slug: 'ha-dns',
    status: 'running',
    kicker: 'HA DNS',
    title: 'Highly available DNS, moved onto Proxmox',
    problem: 'DNS for the whole house ran on two Raspberry Pis, and the sync between them had not been checked since a migration.',
    result: 'Gravity sets are byte-identical, API access is TLS-verified, and the alert path was proven with an induced failure and a controlled failover.',
    stack: ['Pi-hole', 'Unbound', 'Keepalived', 'Proxmox'],
    visual: 'dns',
    shape: {
      problem: [
        'DNS for the whole house ran on two Raspberry Pis behind one shared address.',
        'Gravity Sync kept the pair in step. After the move to Proxmox VMs I had not checked it again, so I could not say the two nodes held the same block lists.',
      ],
      constraints: [
        'Every device in the house resolves through this pair, so the shared address has to keep answering through any change.',
        'A service is only listed as live once it has been checked again after the change that touched it.',
      ],
      did: [
        'A dual-node Pi-hole design behind a Keepalived shared address, with Unbound on each node for local recursive resolution.',
        'Moved the pair from physical Raspberry Pis to Proxmox VMs.',
        'Monitoring on a Proxmox-hosted Docker VM: Prometheus, Grafana, Alertmanager and a Discord alert hook.',
        'Replaced Gravity Sync with Nebula Sync: hourly selective policy sync between the pair.',
      ],
      numbers: [
        ['2', 'resolver nodes behind 1 shared address'],
        ['1h', 'between policy syncs, gravity sets byte-identical'],
        ['1', 'induced failure that proved the alert path end to end'],
      ],
      outcome: [
        'Gravity sets are byte-identical, API access is TLS-verified, and the alert path was proven with an induced failure and a controlled failover.',
      ],
      next: [
        'Retire a replication method in the same phase as the migration that made it obsolete. History stays useful only when each record carries its phase date.',
      ],
    },
    evidence: [
      ['dns on GitHub', 'https://github.com/stayZ3RO/dns'],
      ['Building highly-available DNS for my home lab', post('ha-dns-home-lab-foundation')],
      ['Moving HA DNS off the Raspberry Pis and onto Proxmox', post('moving-ha-dns-onto-proxmox')],
      ['The HA DNS pair finally syncs: from Gravity Sync to Nebula Sync', post('from-gravity-sync-to-nebula-sync')],
    ],
  },
  {
    slug: 'kubernetes-platform',
    status: 'running',
    kicker: 'Kubernetes',
    title: 'A Kubernetes platform, one layer at a time',
    problem: 'I wanted the lab’s platform services declared in git and applied from there, not set up by hand on each VM.',
    result: 'A one-node Talos cluster on Proxmox runs six platform layers from git, and a backup was restored into a scratch namespace to prove it.',
    stack: ['Kubernetes', 'Talos Linux', 'Flux', 'OpenTofu', 'Velero'],
    visual: 'layers',
    shape: {
      problem: [
        'Platform services in the lab were set up by hand, one VM or container at a time. What should be running lived in my notes, not in a file a tool could apply.',
        'I wanted one declarative place for the platform: certificates, secrets, load balancing, ingress and backups, applied from git.',
      ],
      constraints: [
        'One spare Proxmox node, so the cluster starts as a single node.',
        'Nothing exposed to the internet. Ingress sits behind the reverse proxy the lab already has.',
        'No secret in git. Secret values come from a secrets manager at run time.',
        'Each layer is its own reviewed change with a written pre-check, and nothing goes live without my own go for that layer.',
      ],
      did: [
        'Built a Talos Linux VM on Proxmox from an OpenTofu module.',
        'Flux pulls the cluster configuration from git over SSH with a read-only deploy key. No key material lives in the repository.',
        'Added the platform in six layers, in order: Flux; the Infisical operator for secrets; MetalLB for service addresses; cert-manager with DNS-01, staging issuer first and production after; Traefik behind the existing reverse proxy; Velero with Kopia, backing up to Backblaze B2.',
      ],
      numbers: [
        ['1', 'node, a Talos VM on Proxmox'],
        ['6', 'platform layers reconciled by Flux from git'],
        ['1', 'backup restored into a scratch namespace'],
        ['14 days', 'retention on a nightly schedule'],
        ['2', 'findings fixed during the backup layer'],
      ],
      outcome: [
        'The platform base is complete as of 2026-12-06. Velero backed up a canary, restored it into a scratch namespace, and the restored stamp matched.',
        'Two problems came up in the backup layer. The pre-check caught that nothing set the pod security labels the backup agent needs on its namespace. Then the storage location stayed unavailable because my own records had the bucket in the wrong region. Both are fixed, in the cluster and in the records.',
        'There are no application workloads on it yet. This is the platform they will land on.',
      ],
      next: [
        'Check the first nightly backup: start time, outcome and size.',
        'Land the first real workload, a homepage dashboard for the lab.',
        'Add nodes, and move the network plugin from Flannel to Cilium in its own rebuild.',
      ],
    },
    evidence: [],
    evidenceNote: 'The cluster configuration and the run records for each layer are in a private repository. I can walk through them in an interview.',
  },
  {
    slug: 'service-desk-automation',
    status: 'building',
    kicker: 'Service desk automation',
    title: 'Dashboards and workflows for the service desk',
    problem: 'Queue status, workload and ageing backlog lived in the ticketing tool, where nobody outside the queue could see them.',
    result: 'The dashboards are live: every licensed user can view the native pages and two leadership stakeholders hold Grafana viewer accounts. The workflows are staged, waiting on approval.',
    stack: ['n8n', 'Grafana', 'ticketing API'],
    visual: 'desk',
    shape: {
      problem: [
        'Queue status, workload and ageing backlog lived in the ticketing tool, where nobody outside the queue could see them.',
      ],
      constraints: [
        'Built in my off hours, on the platforms the desk already has.',
        'Workflows go live only after leadership approval and platform activation.',
        'A report must never say "zero open tickets" because the API login failed.',
      ],
      did: [
        'Around 10 n8n workflows on manual trigger. Each one validates ticketing API auth first and refuses to emit a false "zero open tickets" report when auth fails.',
        '2 native dashboard pages: live queue status and knowledge base health, refreshed hourly, viewable by every licensed user.',
        '4 Grafana dashboards: a leadership queue split with assignee workload, ageing backlog and an SLA watchlist; a personal execution view; knowledge base operations; and queue trends.',
      ],
      numbers: [
        ['2', 'native dashboard pages, refreshed hourly'],
        ['4', 'Grafana dashboards, 2 leadership viewers'],
        ['~10', 'n8n workflows, staged'],
      ],
      outcome: [
        'The dashboards are the live part. Every licensed user can view the native pages, and two leadership stakeholders hold read-only Grafana viewer accounts. Both directors have seen the work and want more of it.',
      ],
      next: [
        'Get the workflows approved and switched on. The AI Metrics variant stays out of that batch and in manual internal testing.',
      ],
    },
    checks: {
      title: 'What is live and what is waiting',
      head: ['Check', 'Detail', 'State'],
      rows: [
        ['Native dashboard pages', '2, refreshed hourly', 'running'],
        ['Grafana dashboards', '4, two leadership viewers', 'running'],
        ['n8n workflows', 'about 10, manual trigger', 'staged'],
      ],
    },
    evidence: [],
    evidenceNote: 'This runs on my employer’s systems, so there is no public repository or screenshot.',
  },
];

/* Smaller projects: one line each, anchors on /work/. */
export const SIDE = [
  {
    id: 'vps-edge',
    status: 'running',
    title: 'VPS cloud edge',
    text: 'Caddy and HTTPS on a Netcup VPS, a monitored status page with Discord and ntfy alerts, SSH over Tailscale only.',
    link: 'https://github.com/stayZ3RO/vps-lab',
  },
  {
    id: 'cloud-networking',
    status: 'building',
    title: 'Cloud networking as code',
    text: 'An OpenTofu VPC module and a drift checker with 101 pytest tests, run in CI on every push. Nothing applied yet.',
    link: 'https://github.com/stayZ3RO/cloud-netlab',
  },
  {
    id: 'diagnostic-toolkit',
    status: 'running',
    title: 'Service desk diagnostic toolkit',
    text: 'PowerShell and WPF triage for network, VPN, DNS and device health, with sanitized ticket-ready summaries. Used on the desk.',
  },
  {
    id: 'command-center',
    status: 'building',
    title: 'Homelab command center',
    text: 'A FastAPI and React console for inventory and alerts. Code-complete locally, not deployed against the live lab yet.',
  },
];

/* Skills matrix. Every row names where it is proved, as routes on this
   site. A test checks each route exists. */
const W = (slug) => `/work/${slug}/`;
const S = (id) => `/work/#${id}`;
export const SKILLS = [
  ['Networking', [
    ['VLANs and zone firewall policy', 'Seven segments, default block between zones', [W('network-segmentation')]],
    ['UniFi gateway and switching', 'UDM Pro and USW-24-PoE as the core', [W('network-segmentation')]],
    ['Firewall testing', 'Blocked ports must time out; four false passes found and fixed', [W('network-segmentation')]],
    ['Reverse proxy and HTTPS', 'Caddy on the public edge; Traefik behind it in the cluster', [S('vps-edge'), W('kubernetes-platform')]],
    ['Remote access without open ports', 'SSH and private services over Tailscale only', [S('vps-edge')]],
  ]],
  ['DNS', [
    ['Pi-hole', 'Two filtering resolvers, policy synced hourly', [W('ha-dns')]],
    ['Unbound', 'Local recursive resolution on each node', [W('ha-dns')]],
    ['Keepalived failover', 'One shared address, controlled failover tested', [W('ha-dns')]],
    ['DNS-01 certificates', 'cert-manager, staging issuer before production', [W('kubernetes-platform')]],
  ]],
  ['Virtualization and containers', [
    ['Proxmox VE', 'DNS pair moved onto Proxmox VMs', [W('ha-dns'), '/lab/']],
    ['Proxmox Backup Server', 'Dedicated backup node in the lab', ['/lab/']],
    ['Docker and Docker Compose', 'Monitoring stack on a Docker VM', [W('ha-dns')]],
    ['Kubernetes', 'One-node cluster, six platform layers', [W('kubernetes-platform')]],
    ['Talos Linux', 'Cluster node built as a VM from code', [W('kubernetes-platform')]],
    ['Velero backup and restore', 'Canary restored into a scratch namespace', [W('kubernetes-platform')]],
  ]],
  ['Monitoring', [
    ['Prometheus and Alertmanager', 'Alert path proven with an induced failure', [W('ha-dns')]],
    ['Grafana dashboards', 'DNS monitoring; four desk dashboards with leadership viewers', [W('ha-dns'), W('service-desk-automation')]],
    ['Uptime Kuma and ntfy', 'Public edge watched, alerts to Discord and ntfy', [S('vps-edge')]],
  ]],
  ['Automation and IaC', [
    ['OpenTofu', 'Talos VM module; reusable VPC module', [W('kubernetes-platform'), S('cloud-networking')]],
    ['GitOps with Flux', 'Cluster state pulled from git, read-only key', [W('kubernetes-platform')]],
    ['Python and pytest', 'Drift checker with 101 tests', [S('cloud-networking')]],
    ['CI on every push', 'Format, validate and tests gate each change', [S('cloud-networking')]],
    ['n8n workflows', 'About 10 desk workflows, auth checked first', [W('service-desk-automation')]],
    ['PowerShell', 'Windows triage toolkit used on the desk', [S('diagnostic-toolkit')]],
  ]],
  ['Security', [
    ['Least-privilege network allows', 'Narrow allows by role, everything else blocked', [W('network-segmentation')]],
    ['Secrets kept out of git', 'Infisical operator delivers values at run time', [W('kubernetes-platform')]],
    ['Host hardening', 'No public SSH on the VPS', [S('vps-edge')]],
    ['TLS-verified API access', 'Sync between resolvers over verified TLS', [W('ha-dns')]],
  ]],
  ['Service desk', [
    ['Ticketing API automation', 'Reports refuse to run on failed auth', [W('service-desk-automation')]],
    ['Queue reporting for leadership', 'Native pages and Grafana viewers', [W('service-desk-automation')]],
    ['Windows triage tooling', 'Guided diagnostics with ticket-ready summaries', [S('diagnostic-toolkit')]],
  ]],
];

export const CERTS = [
  { name: 'CompTIA Network+', status: 'building', word: 'studying now' },
  { name: 'CompTIA Security+', status: 'staged', word: 'next' },
  { name: 'A cloud certification', status: null, word: 'after that' },
];

export const EXPERIENCE = {
  role: 'IT Service Desk Analyst II, Global Service Desk',
  bullets: [
    'I build the automations and dashboards my team runs on.',
    'Promoted twice in about a year, from contractor to Analyst II.',
    'Led a ~60-device fleet migration across 3 waves, with stakeholders and a carrier partner.',
    'Designed the desk-to-engineering handoff for escalations that had no tracking, and own it.',
    'Escalations routed to me by name; sole owner of the mobile-device support domain.',
  ],
  quote: 'one of the best service desk specialists I’ve ever worked with in my 20+ years of experience',
  cite: 'from a Workday peer review',
};

/* Posts on the blog that back the case studies. */
export const NOTES = [
  { date: '2026-10-14', label: 'Oct 14, 2026', title: 'Rotating the tokens behind 21 mirrors', href: post('rotating-the-tokens-behind-21-mirrors') },
  { date: '2026-10-12', label: 'Oct 12, 2026', title: 'The HTTPS request that hung while ping worked', href: post('the-https-request-that-hung') },
  { date: '2026-10-05', label: 'Oct 5, 2026', title: 'The HA DNS pair finally syncs: from Gravity Sync to Nebula Sync', href: post('from-gravity-sync-to-nebula-sync') },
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
    services: [
      { name: 'Backup server', card: 'Backup server · PBS', purpose: 'Proxmox Backup Server' },
    ],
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
