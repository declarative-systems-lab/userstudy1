// Run with Playwright and a local Chromium browser, no network or server needed.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
const fs = require('node:fs/promises');
const url = pathToFileURL(path.resolve(__dirname, '../index.html')).href;

async function test(browser) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    page.setDefaultTimeout(3500);
    const errors = [], requests = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('request', req => requests.push(req.url()));
    const find = selector => page.locator(selector);
    const click = selector => find(selector).click();
    const open = async suffix => {
        requests.length = 0;
        await page.goto(url + suffix);
        await find('#scenarios [aria-pressed=true][data-scenario=overview]').waitFor();
    };
    const capture = async name => {
        if (process.env.SCREENSHOTS) {
            await page.screenshot({path: path.join(process.env.SCREENSHOTS, name + '.png')});
        }
    };
    const positions = () => find('.topo-node').evaluateAll(nodes => nodes.map(node => {
        const {x, y, width, height} = node.getBoundingClientRect();
        return [x, y, width, height];
    }));
    const scenarios = ['overview', 'normal', 'R1-R2', 'R1-R3', 'R2-R3', 'R2-R4', 'R3-R4'];
    const devices = ['R1', 'R2', 'R3', 'R4', 'ISP1', 'ISP2', 'C1'];
    const nav = id => click(`#scenarios [data-scenario="${id}"]`);
    const compare = async condition => {
        await open('?condition=' + condition);
        assert.equal(await find('#conditions button').count(), 0);
        assert.equal(await find('#scenarios button').count(), scenarios.length);
        assert.equal(await find('#topology .topo-node').count(), 7);
        const origin = await positions();
        const result = [await find('.specification-text').innerText(), await find('.panel-questions').innerText()];
        for (const id of scenarios) {
            await nav(id);
            assert.deepEqual(await positions(), origin);
            assert.equal(await find('#topology .topo-link-base').count(), 8);
            if (id.startsWith('R')) {
                const broken = id.split('-');
                for (const key of [broken.join(':'), broken.reverse().join(':')]) {
                    assert.equal(await find(`#topology [data-dir="${key}"]`).count(), 0);
                }
            }
            assert.equal(await find('.failure').count(), id.startsWith('R') ? 1 : 0);
            assert.equal(await find('#rib tbody tr.best:not(.removed)').count(), 7);
            const filters = ['overview', 'normal', 'R2-R3'].includes(id) ? 2 : 1;
            assert.equal(await find('#topology .topo-link-dir.link-active-policy').count(), filters);
            assert.deepEqual(await find('#rib th').allTextContents(),
                ['Device', 'Prefix', 'Next Hop', 'LP', 'AS-Path', 'Community', 'Route']);
            const rows = await find('#rib tbody tr').evaluateAll(els => els.map(el => ({
                router: el.dataset.router, next: el.cells[2].textContent, end: el.classList.contains('device-end')
            })));
            assert.deepEqual(rows.filter(r => r.end).map(r => r.router), devices);
            for (const [i, row] of rows.entries()) {
                assert.equal(row.end, row.router !== rows[i+1]?.router);
                if (!row.end) assert.ok(devices.indexOf(row.next) <= devices.indexOf(rows[i+1].next));
            }
            result.push(await find('#rib').innerHTML(), await find('#topology').innerHTML());
        }
        assert.equal(result[2], result[4]);
        assert.equal(result[3], result[5]);
        await nav('R2-R3');
        await capture(condition + '-diagonal');
        await nav('R1-R3');
        for (const cls of ['added', 'removed', 'changed']) assert.ok(await find('#rib .' + cls).count());
        await capture(condition + '-failure');
        await find('#rib tr.added').first().click();
        assert.ok(await find('#topology .dim').count());
        assert.ok(await find('#rib .related').count());
        await click('#reset-trace');
        assert.equal(await find('#topology .dim').count(), 0);
        await nav('overview');
        for (const name of devices) {
            await click(`[data-node="${name}"]`);
            assert.equal(await find('.config-router-tab.expanded').innerText(), name);
            result.push(await find('.config-content').textContent());
            if (condition === 'without') assert.equal(await find('.config-field, .hint').count(), 0);
        }
        const refs = find('.config-reference');
        for (let i = 0; i < await refs.count(); i++) {
            const ref = refs.nth(i);
            await ref.click();
            const name = await ref.getAttribute('data-router');
            assert.equal(await find('.config-router-tab.expanded').innerText(), name);
            const old = await ref.locator('xpath=../..').locator('.diff-removed').textContent();
            assert.ok((await find('.config-line.location').last().textContent()).endsWith(old.slice(2)));
            assert.equal(await find('input:checked').count(), 0);
        }
        assert.equal(requests.some(r => r.endsWith('/subspecs.js')), condition === 'with');
        assert.equal(await page.evaluate(() => Boolean(window.subspecs)), condition === 'with');
        return result;
    };
    assert.deepEqual(await compare('without'), await compare('with'));
    await open('');
    await capture('overview');
    assert.deepEqual(await page.evaluate(() => {
        const sample = ['10.0.10.0/24', '10.0.2.0/24', '10.0.2.0/16'];
        return orderRoutes(sample.map(prefix => ({router: 'R1', prefix})), question.devices).map(r => r.prefix);
    }), ['10.0.2.0/16', '10.0.2.0/24', '10.0.10.0/24']);
    await click('[data-node="R4"]');
    await find('.config-field.line-level').filter({hasText: 'BLOCK_TO_CORE'}).click();
    await nav('normal');
    assert.match(await find('#inspector').innerText(), /Export blocked toward R3/);
    await nav('R3-R4');
    assert.doesNotMatch(await find('#inspector').innerText(), /Export blocked toward R3/);
    await click('#close');
    await nav('overview');
    await find('.option-item input').first().check();
    await find('.option-item .diff-added').nth(1).click();
    await click('.config-router-tab[data-router=R3]');
    const scroll = await find('.config-content').evaluate(el => el.scrollTop = 35);
    await nav('R1-R2');
    assert.equal(await find('.config-content').evaluate(el => el.scrollTop), scroll);
    assert.equal(await find('input:checked').count(), 2);
    await nav('overview');
    await find('.config-field.line-level').first().hover();
    await find('#inspector:not([hidden])').waitFor();
    assert.match(await find('#inspector').innerText(), /Line constraint/);
    await page.mouse.move(5, 5);
    assert.equal(await find('#inspector').isVisible(), false);
    await find('.field-level').first().click();
    assert.equal(await find('#inspector [data-scenario]').count(), scenarios.length - 1);
    assert.match(await find('#inspector').innerText(), /Global Subspec/);
    const formula = await find('.formula').textContent();
    await capture('global');
    const handle = await find('.tip-title').boundingBox();
    await page.mouse.move(handle.x + 20, handle.y + 8);
    await page.mouse.down();
    await page.mouse.move(handle.x + 90, handle.y - 22, {steps: 5});
    await page.mouse.up();
    assert.ok((await find('.tip-title').boundingBox()).x > handle.x + 50);
    await click('#inspector [data-scenario=R2-R4]');
    assert.equal(await find('#scenarios [aria-pressed=true]').innerText(), 'R2–R4');
    assert.equal(await find('.config-field-pinned').count(), 1);
    assert.equal(await find('.config-content').evaluate(el => el.scrollTop), scroll);
    assert.ok(await find('#rib .related').count());
    assert.ok(await find('.topo-link-dir.dim').count());
    await nav('normal');
    assert.notEqual(await find('.formula').textContent(), formula);
    await click('.back');
    assert.equal(await find('.formula').textContent(), formula);
    await click('#close');
    await find('.config-reference').last().click();
    await nav('R3-R4');
    assert.equal(await find('.config-line.location').first().getAttribute('data-line'), '6');
    assert.equal(await find('.config-router-tab.expanded').innerText(), 'R3');
    await nav('overview');
    await find('.config-field.line-level').first().click();
    await page.keyboard.press('Escape');
    assert.equal(await find('#inspector').isVisible(), false);
    await click('[data-condition="0"]');
    assert.equal(await find('.config-field').count(), 0);
    await click('[data-condition="1"]');
    await find('.field-level').first().waitFor();
    assert.equal(await find('input:checked').count(), 2);
    const dataPromise = page.waitForEvent('download');
    await click('#download');
    const download = await dataPromise;
    const data = JSON.parse(await fs.readFile(await download.path(), 'utf8'));
    assert.deepEqual(data, {question: 'simple', condition:'with', choices:[1, 2]});
    for (const [width, height] of [[1024,768],[1366,768],[1440,960],[1920,1080]]) {
        await page.setViewportSize({width, height});
        assert.ok(await page.evaluate(() => document.body.scrollWidth <= innerWidth));
        assert.ok(await find('.routes').evaluate(el => el.scrollWidth <= el.clientWidth));
        assert.ok(await find('.panel-body').evaluateAll(els => els.every(el => el.scrollWidth <= el.clientWidth)));
        await capture('desktop-' + width);
    }
    assert.deepEqual(errors, []);
    console.log('Passed scenario, layout, navigation, subspec, answer and condition parity checks.');
}

(async () => {
    const browser = await chromium.launch({ executablePath: process.env.BROWSER_PATH });
    try { await test(browser); }
    finally { await browser.close(); }
})();
