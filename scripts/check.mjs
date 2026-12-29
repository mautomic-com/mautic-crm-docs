// Checks the built pages in dist/: every internal link and anchor has a target, every picture has a description, every page
// is in the sidebar's reach. Usage: npm run check
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const BASE = '/mautic-crm/docs/';
const DIST = 'dist';
const errors = [];
const pages = readdirSync(DIST, { recursive: true }).map(String).filter((f) => f.endsWith('.html'));
const html = new Map(pages.map((p) => [p, readFileSync(join(DIST, p), 'utf8')]));
const ids = new Map([...html].map(([p, h]) => [p, new Set([...h.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));

for (const [page, text] of html) {
	for (const [, raw] of text.matchAll(/<a\s[^>]*?href="([^"]+)"/g)) {
		if (/^(https?:|mailto:)/.test(raw)) {
			if (raw.startsWith('https://www.mautomic.com' + BASE)) errors.push(`${page}: write ${raw} without the domain`);
			continue;
		}
		const [path, anchor] = raw.split('#');
		let target = page;
		if (path) {
			if (!path.startsWith(BASE)) { errors.push(`${page}: ${raw} must start with ${BASE}`); continue; }
			const rest = decodeURI(path.slice(BASE.length));
			target = rest === '' || rest.endsWith('/') ? `${rest}index.html` : rest;
			if (!existsSync(join(DIST, target)) || statSync(join(DIST, target)).isDirectory()) { errors.push(`${page}: no page for ${raw}`); continue; }
		}
		if (anchor && ids.has(target) && !ids.get(target).has(decodeURIComponent(anchor))) errors.push(`${page}: no heading for ${raw}`);
	}
	const main = text.match(/<main[\s\S]*<\/main>/)?.[0] ?? '';
	for (const [img] of main.matchAll(/<img\s[^>]*>/g)) if (!/alt="[^"]{10,}"/.test(img)) errors.push(`${page}: a picture has no description`);
}

const sources = readdirSync('src/content/docs', { recursive: true }).map(String).filter((f) => /\.mdx?$/.test(f));
const config = readFileSync('astro.config.mjs', 'utf8');
for (const file of sources) {
	const text = readFileSync(join('src/content/docs', file), 'utf8');
	if (!/^description: .{40,170}$/m.test(text)) errors.push(`${file}: description must have 40-170 characters`);
	if (/[–—]/.test(text)) errors.push(`${file}: use a comma, a full stop or " - " instead of a dash`);
	const slug = file.replace(/\.mdx?$/, '');
	if (slug !== '404' && !config.includes(`'${slug}'`)) errors.push(`${file}: not in the sidebar of astro.config.mjs`);
}

if (errors.length) { console.error([...new Set(errors)].join('\n')); process.exit(1); }
console.log(`${html.size} pages checked, no errors`);
