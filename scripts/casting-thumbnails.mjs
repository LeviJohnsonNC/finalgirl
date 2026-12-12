// Keep the full composition. The picker applies the same per-character crop as the slot.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';

const root = 'src/assets';
const portraits = readdirSync(join(root, 'casting-killers'));
for (const folder of ['casting-killers', 'characters', 'locations']) {
  for (const name of readdirSync(join(root, folder), { recursive: true })) {
    if (!/\.(png|webp)$/.test(name) || name.endsWith('-ultimate.png')) continue;
    const file = name.replace(/\.png$/, '.webp');
    if (folder === 'characters' && name.startsWith('ai/') && portraits.includes(file.slice(3))) continue;
    const output = join(root, 'casting-thumbnails', folder, file);
    mkdirSync(dirname(output), { recursive: true });
    const bounds = folder === 'locations' ? '640x480>' : '600x480>';
    execFileSync('magick', [join(root, folder, name), '-auto-orient', '-resize', bounds, '-strip', '-quality', '78', output]);
    if (statSync(output).size > 80 * 1024) throw new Error('Oversized casting thumbnail ' + output);
  }
}
