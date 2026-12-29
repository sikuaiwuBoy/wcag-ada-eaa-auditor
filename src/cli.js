#!/usr/bin/env node
import { fetchAndAuditUrl } from './auditor.js';

const urls = process.argv.slice(2);
if (urls.length === 0) {
  console.error('Usage: node src/cli.js <https://example.com> [url2 ...]');
  process.exit(1);
}

const results = await Promise.all(
  urls.map((url) =>
    fetchAndAuditUrl(url, {
      checkRobotsAndLlms: true,
      extractContactsAndTech: true,
      timeoutSecs: 15,
    })
  )
);

console.log(JSON.stringify(results, null, 2));
