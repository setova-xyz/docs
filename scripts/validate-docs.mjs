#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const FORBIDDEN = [
  { name: 'elitra', regex: /elitra/i },
  { name: 'security@setova.xyz', regex: /security@setova\.xyz/i },
  { name: 'support@setova.xyz', regex: /support@setova\.xyz/i },
  { name: 'railway.app', regex: /railway\.app/i },
  { name: 'trolley.proxy', regex: /trolley\.proxy/i },
  { name: 'xgrowth', regex: /xgrowth/i },
  { name: 'PRIVY_APP_SECRET', regex: /PRIVY_APP_SECRET/ },
  { name: 'DATABASE_URL', regex: /DATABASE_URL/ },
  { name: 'ALCHEMY_API_KEY', regex: /ALCHEMY_API_KEY/ },
];

const errors = [];

for (const req of ['.gitbook.yaml', 'README.md', 'SUMMARY.md']) {
  if (!fs.existsSync(path.join(ROOT, req))) {
    errors.push(`Missing required file: ${req}`);
  }
}

function walkMd(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['.git', '.github', 'node_modules', 'scripts', 'assets'].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkMd(full, acc);
    else if (entry.isFile() && entry.name.endsWith('.md')) {
      acc.push(path.relative(ROOT, full).replace(/\\/g, '/'));
    }
  }
  return acc;
}

const allMd = walkMd(ROOT).sort();
const summaryText = fs.readFileSync(path.join(ROOT, 'SUMMARY.md'), 'utf8');
const summaryLinks = [...summaryText.matchAll(/\]\(([^)#]+)(?:#[^)]*)?\)/g)]
  .map((m) => m[1].trim())
  .filter((href) => !/^https?:\/\//.test(href));

const summarySet = new Set(summaryLinks);
for (const target of summarySet) {
  if (!fs.existsSync(path.join(ROOT, target))) {
    errors.push(`SUMMARY.md links to missing file: ${target}`);
  }
}

for (const rel of allMd) {
  if (rel === 'SUMMARY.md') continue;
  if (!summarySet.has(rel)) {
    errors.push(`Orphan markdown page not in SUMMARY.md: ${rel}`);
  }
}

const linkRegex = /\[[^\]]*\]\(([^)]+)\)/g;
for (const rel of allMd) {
  const full = path.join(ROOT, rel);
  const content = fs.readFileSync(full, 'utf8');

  for (const rule of FORBIDDEN) {
    if (rule.regex.test(content)) {
      errors.push(`Forbidden string [${rule.name}] found in ${rel}`);
    }
  }

  for (const match of content.matchAll(linkRegex)) {
    const rawHref = match[1].trim();
    if (
      rawHref.startsWith('http://') ||
      rawHref.startsWith('https://') ||
      rawHref.startsWith('mailto:') ||
      rawHref.startsWith('#')
    ) {
      continue;
    }
    const cleanPath = rawHref.split('#')[0].split('?')[0];
    if (!cleanPath) continue;
    const resolved = path.resolve(path.dirname(full), cleanPath);
    if (!fs.existsSync(resolved)) {
      errors.push(`Broken relative link in ${rel}: ${rawHref}`);
    }
  }
}

const pageCount = allMd.filter((f) => f !== 'SUMMARY.md').length;
console.log(`Validated ${pageCount} documentation pages (${summarySet.size} SUMMARY entries).`);
if (errors.length > 0) {
  console.error('DOCS VALIDATION FAILED:');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log('DOCS VALIDATION PASSED.');
