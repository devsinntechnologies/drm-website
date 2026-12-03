/* Copy the supplied snooker screen captures byte-for-byte into the website assets.
 * Run from drm-website: node scripts/prepare-snooker-media.mjs C:/path/to/originals
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const input = process.argv[2];
if (!input) throw new Error('Pass the directory containing the original screenshots.');

const output = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public/snooker/original');
fs.mkdirSync(output, { recursive: true });

const files = {
  'Screenshot 2026-11-23 115641.png': 'active-session.png',
  'Screenshot 2026-11-23 115550.png': 'table-selection.png',
  'Screenshot 2026-12-03 125228.png': 'dashboard.png',
  'Screenshot 2026-11-23 121821.png': 'invoices.png',
  'Screenshot 2026-11-23 120522.png': 'udhar.png',
  'Screenshot 2026-11-23 121742.png': 'expenses.png',
  'Screenshot 2026-11-23 121911.png': 'reports.png',
  'Screenshot 2026-11-23 121845.png': 'staff.png',
  'Screenshot 2026-11-23 121939.png': 'parking.png',
  'Screenshot 2026-12-03 125253.png': 'login.png',
  'Screenshot 2026-12-03 125329.png': 'club-branding.png',
  'Screenshot 2026-12-03 125350.png': 'loading.png',
  'Screenshot 2026-12-03 155519.png': 'settlement.png',
  'Screenshot 2026-12-03 155845.png': 'receipt.png',
  'Screenshot 2026-12-03 155914.png': 'receipt-detail.png',
  'Screenshot 2026-12-03 155954.png': 'tuck-shop-products.png',
  'Screenshot 2026-12-03 160015.png': 'snooker-products.png',
  'Screenshot 2026-12-03 160058.png': 'counter-order.png',
  'Screenshot 2026-12-03 160207.png': 'session-addons.png',
};

for (const [source, destination] of Object.entries(files)) {
  fs.copyFileSync(path.join(input, source), path.join(output, destination));
  console.log(`${source} → ${destination}`);
}
