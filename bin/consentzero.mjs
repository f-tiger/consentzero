#!/usr/bin/env node
const target = process.argv[2] || 'example-store.com';
const res = await fetch('https://consentzero.siteready-eu.com/api/diagnose', {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ target })
});
const report = await res.json();
console.log(JSON.stringify({ ...report, fullFixPackUrl: 'https://consentzero.siteready-eu.com/#pricing' }, null, 2));
