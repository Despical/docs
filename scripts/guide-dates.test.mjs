import test from 'node:test';
import assert from 'node:assert/strict';
import { guideDates, withGuideDates } from './guide-dates.mjs';

test('sitemap uses the latest commit for each guide, not the latest site build', () => {
    const newer = '2026-09-21T12:05:00+03:00';
    const older = '2026-09-20T11:00:00+03:00';
    const history = [
        ':' + newer, '', 'src/content/docs/tnt-run/arena-setup.mdx',
        ':' + older, '', 'src/content/docs/index.mdx', 'src/content/docs/tnt-run/index.mdx',
        'src/content/docs/tnt-run/arena-setup.mdx',
    ].join('\r\n');
    let loads = 0;
    const serialize = withGuideDates(() => {
        loads++;
        return guideDates(history);
    });
    const item = path => ({ url: 'https://docs.despical.dev/' + path });
    assert.equal(serialize(item('')).lastmod, older);
    assert.equal(serialize(item('tnt-run/')).lastmod, older);
    assert.equal(serialize(item('tnt-run/arena-setup/')).lastmod, newer);
    assert.deepEqual(serialize(item('unknown/')), item('unknown/'));
    assert.equal(loads, 1);
});
