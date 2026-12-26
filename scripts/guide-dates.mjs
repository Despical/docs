import { execFileSync } from 'node:child_process';

const root = 'src/content/docs/';

// One history walk for the whole site. Ignore build timestamps and changes
// outside the guide sources, including updates to shared navigation.
export function guideDates(history) {
    const dates = new Map();
    let timestamp;
    for (const line of history.split(/\r?\n/)) {
        if (line.startsWith(':')) {
            timestamp = line.slice(1);
        } else if (timestamp && line.startsWith(root) && /\.mdx?$/.test(line)) {
            const file = line.slice(root.length).replace(/\.mdx?$/, '');
            if (!dates.has(file)) dates.set(file, timestamp);
        }
    }
    return dates;
}

function fromGit() {
    const git = (...args) => execFileSync('git', args, {
        encoding: 'utf8', maxBuffer: 32 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'],
    });
    try {
        // The oldest commit of a shallow clone can look like it changed every page.
        if (git('rev-parse', '--is-shallow-repository').trim() !== 'false') {
            throw new Error('incomplete Git history');
        }
        return guideDates(git('log', '--date-order', '--format=:%cI', '--name-only',
            '--no-renames', '--diff-filter=AMT', '--', root));
    } catch (error) {
        console.warn('[sitemap] Omitting guide dates:', error.message);
        return new Map();
    }
}

export function withGuideDates(load = fromGit) {
    let dates;
    return (item) => {
        dates ??= load();
        const slug = decodeURIComponent(new URL(item.url).pathname).replace(/^\/|\/$/g, '');
        const lastmod = dates.get(slug) ?? dates.get(slug ? slug + '/index' : 'index');
        return lastmod ? { ...item, lastmod } : item;
    };
}
