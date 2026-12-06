import test from 'node:test';
import assert from 'node:assert/strict';
import { LAB, NODE_CARDS, FLEET } from '../../src/site/data.js';

test('node card text and order', () => {
  assert.deepEqual(NODE_CARDS, [
  {
    id: 'node1',
    label: 'node a',
    role: 'PRIMARY',
    spec: 'OptiPlex 7060 Micro · i5-8500T · 32GB RAM · 256GB NVMe',
    svcs: ['DNS', 'tailscale router'],
  },
  {
    id: 'node2',
    label: 'node b',
    role: null,
    spec: 'OptiPlex 3070 Micro · 32GB RAM · 256GB NVMe',
    svcs: ['DNS secondary', 'tailscale router', 'container host', 'monitoring', 'remote access'],
  },
  {
    id: 'node3',
    label: 'node c',
    role: 'BACKUP',
    spec: 'EliteDesk 800 G3 DM · i5-6500T · 16GB RAM · 256GB NVMe',
    svcs: ['Backup server · PBS'],
  },
]);
});

test('fleet manifest text and order', () => {
  assert.deepEqual(FLEET, [
  ['DNS', 'node1', 'node a', 'DNS + network-wide filtering'],
  ['Tailscale router', 'node1', 'node a', 'Tailscale subnet router'],
  ['DNS secondary', 'node2', 'node b', 'DNS secondary'],
  ['Tailscale router (secondary)', 'node2', 'node b', 'Tailscale subnet router'],
  ['Container host', 'node2', 'node b', 'container management'],
  ['Monitoring', 'node2', 'node b', 'Prometheus + Grafana'],
  ['Remote access', 'node2', 'node b', 'remote desktop'],
  ['Backup server', 'node3', 'node c', 'Proxmox Backup Server'],
  ['caddy', 'vps-edge', 'VPS edge', 'reverse proxy + HTTPS'],
  ['blog', 'vps-edge', 'VPS edge', 'engineering blog'],
  ['uptime-kuma', 'vps-edge', 'VPS edge', 'status monitoring'],
]);
});

test('cluster memory totals 80 GB', () => {
  assert.equal(LAB.reduce((total, node) => total + node.ramGB, 0), 80);
});
