/* Diagrams drawn in code, coloured by role tokens through the dg-* classes.
   Labels are roles only: no addresses, no host names. Each diagram carries
   a <title> that says what it shows. */

function Svg({ id, viewBox, title, body }) {
  return (
    <svg className="dg" viewBox={viewBox} role="img" aria-labelledby={id}>
      <title id={id}>{title}</title>
      <g dangerouslySetInnerHTML={{ __html: body }} />
    </svg>
  );
}

export function GridBg() {
  return (
    <svg className="grid-bg" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="gp" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#gp)" />
    </svg>
  );
}

const ALLOW = `<path class="dg-wire" d="M160 80 C240 80 240 220 290 220 L370 220 C420 220 420 60 498 60"/><path class="dg-flow" style="--i:0" d="M160 80 C240 80 240 220 290 220 L370 220 C420 220 420 60 498 60"/><path class="dg-wire" d="M160 220 C240 220 240 220 290 220 L370 220 C420 220 420 165 498 165"/><path class="dg-flow" style="--i:1" d="M160 220 C240 220 240 220 290 220 L370 220 C420 220 420 165 498 165"/><path class="dg-wire" d="M160 80 C240 80 240 220 290 220 L370 220 C420 220 420 275 498 275"/><path class="dg-flow" style="--i:2" d="M160 80 C240 80 240 220 290 220 L370 220 C420 220 420 275 498 275"/><path class="dg-wire" d="M160 360 C240 360 240 220 290 220 L370 220 C420 220 420 380 498 380"/><path class="dg-flow" style="--i:3" d="M160 360 C240 360 240 220 290 220 L370 220 C420 220 420 380 498 380"/><path class="dg-block" d="M160 220 C210 260 260 290 300 260"/><g class="dg-x"><line x1="292" y1="252" x2="308" y2="268"/><line x1="308" y1="252" x2="292" y2="268"/></g><text class="dg-ts dg-err" x="300" y="292" text-anchor="middle">Wi-Fi to admin ports: times out</text><rect class="dg-node dg-node-hi" x="270" y="188" width="120" height="64" rx="14"/><text class="dg-t" x="330" y="216" text-anchor="middle">Zone firewall</text><text class="dg-ts" x="330" y="234" text-anchor="middle">default block</text><rect class="dg-node" x="20" y="57" width="140" height="46" rx="10"/><text class="dg-t" x="90" y="85" text-anchor="middle">Workstations</text><rect class="dg-node" x="20" y="197" width="140" height="46" rx="10"/><text class="dg-t" x="90" y="225" text-anchor="middle">Wi-Fi clients</text><rect class="dg-node" x="20" y="337" width="140" height="46" rx="10"/><text class="dg-t" x="90" y="365" text-anchor="middle">Admin station</text><rect class="dg-node dg-node-ok" x="498" y="34" width="144" height="52" rx="10"/><text class="dg-t" x="570" y="56" text-anchor="middle">Resolver</text><text class="dg-ts" x="570" y="74" text-anchor="middle">DNS</text><rect class="dg-node dg-node-ok" x="498" y="139" width="144" height="52" rx="10"/><text class="dg-t" x="570" y="161" text-anchor="middle">Reverse proxy</text><text class="dg-ts" x="570" y="179" text-anchor="middle">HTTPS</text><rect class="dg-node dg-node-ok" x="498" y="249" width="144" height="52" rx="10"/><text class="dg-t" x="570" y="271" text-anchor="middle">Subnet routers</text><text class="dg-ts" x="570" y="289" text-anchor="middle">VPN port</text><rect class="dg-node dg-node-warn" x="498" y="354" width="144" height="52" rx="10"/><text class="dg-t" x="570" y="376" text-anchor="middle">Servers</text><text class="dg-ts" x="570" y="394" text-anchor="middle">moving next</text>`;

export function AllowList({ id = 'dg-allow' }) {
  return (
    <Svg
      id={id}
      viewBox="0 0 660 440"
      title="Zone firewall, simplified: workstations, Wi-Fi and the admin station reach only the resolver, the reverse proxy, the subnet routers and admin ports through narrow allows. Wi-Fi to server admin ports is blocked and times out."
      body={ALLOW}
    />
  );
}

const DNS = `<path class="dg-wire" d="M140 190 C180 190 180 190 210 190"/><path class="dg-flow" d="M140 190 C180 190 180 190 210 190"/><path class="dg-wire" d="M340 190 C375 190 375 95 400 95"/><path class="dg-flow" d="M340 190 C375 190 375 95 400 95"/><path class="dg-block dg-standby" d="M340 190 C375 190 375 285 400 285"/><path class="dg-wire" d="M540 95 L605 95"/><path class="dg-wire" d="M540 285 L605 285"/><path class="dg-sync" d="M440 125 L440 255"/><path class="dg-sync" d="M500 255 L500 125"/><text class="dg-ts" x="512" y="194">Nebula Sync, hourly</text><rect class="dg-node" x="20" y="165" width="120" height="50" rx="10"/><text class="dg-t" x="80" y="195" text-anchor="middle">Clients</text><circle class="dg-vip" cx="280" cy="190" r="46"/><text class="dg-t" x="280" y="188" text-anchor="middle">Shared</text><text class="dg-t" x="280" y="206" text-anchor="middle">address</text><rect class="dg-node dg-node-ok" x="400" y="68" width="140" height="54" rx="10"/><text class="dg-t" x="470" y="91" text-anchor="middle">Pi-hole primary</text><text class="dg-ts" x="470" y="109" text-anchor="middle">holds the address</text><rect class="dg-node" x="400" y="258" width="140" height="54" rx="10"/><text class="dg-t" x="470" y="281" text-anchor="middle">Pi-hole standby</text><text class="dg-ts" x="470" y="299" text-anchor="middle">takes over on failure</text><rect class="dg-node" x="596" y="78" width="58" height="34" rx="8"/><text class="dg-ts" x="625" y="100" text-anchor="middle">Unbound</text><rect class="dg-node" x="596" y="268" width="58" height="34" rx="8"/><text class="dg-ts" x="625" y="290" text-anchor="middle">Unbound</text>`;

export function HaDns({ id = 'dg-dns' }) {
  return (
    <Svg
      id={id}
      viewBox="0 0 660 380"
      title="HA DNS: clients ask one shared address. Keepalived holds it on the primary Pi-hole and moves it to the standby on failure. Each node resolves through its own Unbound. Nebula Sync copies the block lists hourly."
      body={DNS}
    />
  );
}

const LABROLES = `<path class="dg-wire" d="M125 210 C152 210 132 210 153 210"/><path class="dg-flow" style="--i:0" d="M125 210 C152 210 132 210 153 210"/><path class="dg-wire" d="M270 210 C302 210 282 210 308 210"/><path class="dg-flow" style="--i:1" d="M270 210 C302 210 282 210 308 210"/><path class="dg-wire" d="M425 210 C475 210 455 80 498 80"/><path class="dg-flow" style="--i:2" d="M425 210 C475 210 455 80 498 80"/><path class="dg-wire" d="M425 210 C475 210 455 210 498 210"/><path class="dg-flow" style="--i:3" d="M425 210 C475 210 455 210 498 210"/><path class="dg-wire" d="M425 210 C475 210 455 340 498 340"/><path class="dg-flow" style="--i:4" d="M425 210 C475 210 455 340 498 340"/><path class="dg-wire" d="M370 238 L370 350"/><path class="dg-tail" d="M620 80 C700 80 700 60 700 40 L700 30"/><path class="dg-tail" d="M620 210 C720 210 720 120 712 66"/><rect class="dg-node" x="20" y="187" width="100" height="46" rx="10"/><text class="dg-t" x="70" y="215" text-anchor="middle">Internet</text><rect class="dg-node dg-node-hi" x="155" y="182" width="120" height="56" rx="10"/><text class="dg-t" x="215" y="206" text-anchor="middle">Gateway</text><text class="dg-ts" x="215" y="224" text-anchor="middle">UDM Pro</text><rect class="dg-node dg-node-hi" x="310" y="182" width="120" height="56" rx="10"/><text class="dg-t" x="370" y="206" text-anchor="middle">Switch</text><text class="dg-ts" x="370" y="224" text-anchor="middle">USW-24-PoE</text><rect class="dg-node" x="310" y="350" width="120" height="40" rx="8"/><text class="dg-ts" x="370" y="375" text-anchor="middle">Wi-Fi APs</text><rect class="dg-node dg-node-ok" x="498" y="52" width="124" height="56" rx="10"/><text class="dg-t" x="560" y="76" text-anchor="middle">node a</text><text class="dg-ts" x="560" y="94" text-anchor="middle">DNS primary</text><circle class="dg-led" cx="510" cy="64" r="3.5"/><rect class="dg-node dg-node-ok" x="498" y="182" width="124" height="56" rx="10"/><text class="dg-t" x="560" y="206" text-anchor="middle">node b</text><text class="dg-ts" x="560" y="224" text-anchor="middle">monitoring</text><circle class="dg-led" cx="510" cy="194" r="3.5"/><rect class="dg-node dg-node-ok" x="498" y="312" width="124" height="56" rx="10"/><text class="dg-t" x="560" y="336" text-anchor="middle">node c</text><text class="dg-ts" x="560" y="354" text-anchor="middle">backups</text><circle class="dg-led" cx="510" cy="324" r="3.5"/><rect class="dg-node dg-node-tail" x="635" y="12" width="110" height="40" rx="8"/><text class="dg-ts" x="690" y="37" text-anchor="middle">VPS edge</text><text class="dg-ts" x="676" y="120" text-anchor="end">tailnet</text>`;

export function LabRoles({ id = 'dg-lab' }) {
  return (
    <Svg
      id={id}
      viewBox="0 0 760 420"
      title="The lab by role: the internet reaches a UniFi gateway, then a 24-port PoE switch, then three Proxmox nodes and the Wi-Fi access points. A VPS edge joins over the tailnet. No addresses or host names."
      body={LABROLES}
    />
  );
}

/* The Kubernetes platform: git feeds Flux, and the layers stack on one
   Talos node in the order they went in. */
const LAYERS = [
  ['6', 'Velero', 'nightly backups, 14 days'],
  ['5', 'Traefik', 'ingress behind the reverse proxy'],
  ['4', 'cert-manager', 'DNS-01 certificates'],
  ['3', 'MetalLB', 'service addresses'],
  ['2', 'Infisical operator', 'secrets at run time'],
  ['1', 'Flux', 'reconciles from git'],
];
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const layersBody = () => {
  const rows = LAYERS.map(([n, name, sub], i) => {
    const y = 16 + i * 52;
    return `<rect class="dg-node dg-node-ok" x="230" y="${y}" width="410" height="42" rx="10"/><text class="dg-ts" x="252" y="${y + 26}">${n}</text><text class="dg-t" x="276" y="${y + 26}">${esc(name)}</text><text class="dg-ts" x="622" y="${y + 26}" text-anchor="end">${esc(sub)}</text>`;
  }).join('');
  const base = 16 + 6 * 52;
  return `<path class="dg-wire" d="M150 299 C190 299 190 299 230 299"/><path class="dg-flow" d="M150 299 C190 299 190 299 230 299"/><rect class="dg-node dg-node-hi" x="20" y="275" width="130" height="48" rx="10"/><text class="dg-t" x="85" y="296" text-anchor="middle">git</text><text class="dg-ts" x="85" y="313" text-anchor="middle">read-only key</text>${rows}<rect class="dg-node" x="230" y="${base}" width="410" height="46" rx="10"/><text class="dg-t" x="435" y="${base + 20}" text-anchor="middle">Talos node, one VM on Proxmox</text><text class="dg-ts" x="435" y="${base + 37}" text-anchor="middle">built from an OpenTofu module</text>`;
};

export function K8sLayers({ id = 'dg-k8s' }) {
  return (
    <Svg
      id={id}
      viewBox="0 0 660 384"
      title="The Kubernetes platform in six layers on one Talos node: Flux reconciles from git, then the Infisical operator for secrets, MetalLB, cert-manager, Traefik and Velero, in the order they went in."
      body={layersBody()}
    />
  );
}

export function PhotoSlot() {
  return (
    <figure className="photo-slot">
      <div className="photo-slot-frame" role="img" aria-label="Placeholder for a photo of the lab rack">
        <svg viewBox="0 0 120 80" aria-hidden="true">
          <rect x="10" y="18" width="100" height="54" rx="6" />
          <circle cx="60" cy="45" r="16" />
          <rect x="40" y="10" width="40" height="10" rx="3" />
        </svg>
        <p>
          Rack photo
          <span>front on, 3:2, lands here</span>
        </p>
      </div>
    </figure>
  );
}
