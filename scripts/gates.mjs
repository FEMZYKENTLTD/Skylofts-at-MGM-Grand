#!/usr/bin/env node
/**
 * Runs every gate in sequence and prints a single verdict.
 * The preview server must already be running on the port given (or 4173).
 */
import { spawn } from 'node:child_process';

const PORT = process.argv[2] ?? '4173';
const BASE = `http://127.0.0.1:${PORT}`;

const run = (cmd, args = []) =>
  new Promise((resolve) => {
    const child = spawn(cmd, args, { stdio: ['ignore', 'pipe', 'pipe'], shell: false });
    let out = '';
    child.stdout.on('data', (d) => (out += d));
    child.stderr.on('data', (d) => (out += d));
    child.on('close', (code) => resolve({ code, out }));
  });

const gates = [
  ['Typecheck', 'npx', ['tsc', '-b']],
  ['Lint', 'npx', ['eslint', '.']],
  ['Links & assets', 'node', ['scripts/verify-links.mjs']],
  ['Images', 'node', ['scripts/verify-images.mjs', BASE]],
  ['Smoke (HTTP)', 'node', ['scripts/smoke.mjs', BASE]],
  ['Render audit', 'node', ['scripts/audit.mjs', BASE]],
];

let failed = 0;
const results = [];

for (const [name, cmd, args] of gates) {
  process.stdout.write(`\n── ${name} ${'─'.repeat(Math.max(0, 52 - name.length))}\n`);
  const { code, out } = await run(cmd, args);
  const tail = out.trim().split('\n').slice(-6).join('\n');
  console.log(tail);
  const ok = code === 0;
  if (!ok) failed += 1;
  results.push({ name, ok });
}

console.log(`\n${'═'.repeat(60)}`);
for (const r of results) console.log(`  ${r.ok ? '✓' : '✗'}  ${r.name}`);
console.log('═'.repeat(60));
console.log(failed === 0 ? '\n  ALL GATES PASSED\n' : `\n  ${failed} GATE(S) FAILED\n`);
process.exit(failed === 0 ? 0 : 1);
