import { readFile, writeFile } from 'node:fs/promises';

// GitHub Pages redirects directory requests to the trailing-slash URL.
// Use only built page routes, leaving assets, downloads and external URLs alone.
export function normalizeLinks(html, routes) {
    return html.replace(/(<a\b[^>]*?\shref=")(\/[^"?#\s]+)(?=["?#])/g,
        (match, prefix, path) => routes.has(path + '/') ? prefix + path + '/' : match);
}

/** @returns {import('astro').AstroIntegration} */
export default function canonicalLinks() {
    return {
        name: 'canonical-links',
        hooks: {
            'astro:build:done': async ({ dir, pages, logger }) => {
                const routes = new Set(pages.map(({ pathname }) =>
                    '/' + pathname.split('/').filter(Boolean).join('/') + (pathname.replaceAll('/', '') ? '/' : '')
                ));
                let changed = 0;
                for (const route of routes) {
                    if (route === '/404/' || route === '/404.html/') continue;
                    const file = new URL(route.slice(1) + 'index.html', dir);
                    const html = await readFile(file, 'utf8');
                    const updated = normalizeLinks(html, routes);
                    if (updated !== html) {
                        await writeFile(file, updated);
                        changed++;
                    }
                }
                logger.info(`Normalized internal links on ${changed} pages`);
            },
        },
    };
}
