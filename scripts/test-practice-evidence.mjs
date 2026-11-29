import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { webcrypto, createHash } from 'node:crypto';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const html = read('activities/cuenta-simple-lab/index.html');
const script = read('activities/dsy1102-practice-shared/practice.js');
const version = html.match(/data-version="([^"]+)"/)[1];
const activity = html.match(/data-activity="([^"]+)"/)[1];
const source = html.match(/data-source="([^"]+)"/)[1];
const titles = [...html.matchAll(/<article data-item id="paso-\d"><h2>([^<]+)<\/h2>/g)].map(m => m[1]);
assert.equal(titles.length, 4);

function element(extra = {}) {
    const handlers = new Map();
    return {
        value: '', textContent: '', checked: false, disabled: false,
        addEventListener(name, fn) { handlers.set(name, fn); },
        async emit(name) { assert.ok(handlers.has(name), name); await handlers.get(name)(); },
        ...extra
    };
}
const items = titles.map(title => {
    const solution = element(), proof = element(), confirm = element(), state = element(), heading = element({textContent: title});
    const selectors = {'[data-confirm]': confirm, '[data-state]': state, '[data-solution]': solution, '[data-proof]': proof, h2: heading};
    return {solution, proof, confirm, state,
        querySelectorAll: s => { assert.equal(s, 'textarea'); return [solution, proof]; },
        querySelector: s => { assert.ok(selectors[s], s); return selectors[s]; }};
});
const count = element(), progress = element(), status = element(), exp = element(), clear = element();
const byId = {count, status, export: exp, clear};
let blob, clicked = false, downloadName, allowClear = false, revoked = false;
const document = {
    querySelectorAll(s) { assert.equal(s, 'article[data-item]'); return items; },
    querySelector(s) { assert.equal(s, 'progress'); return progress; },
    getElementById(s) { assert.ok(byId[s], s); return byId[s]; },
    body: {dataset: {activity, version, source}, append() {}},
    createElement(tag) {
        assert.equal(tag, 'a');
        return {click() { clicked = true; downloadName = this.download; }, remove() {}};
    }
};
runInNewContext(script, {document, window: {confirm: () => allowClear},
    crypto: webcrypto, TextEncoder, Uint8Array, Blob,
    URL: {createObjectURL(b) { blob = b; return 'blob:fixture'; }, revokeObjectURL() { revoked = true; }},
    setTimeout: fn => {fn(); return 0;}});
assert.equal(progress.value, 0);
assert.ok(items.every(x => x.confirm.disabled && !x.confirm.checked));
const first = items[0];
first.solution.value = 'Main.java';
await first.solution.emit('input');
assert.equal(first.confirm.disabled, true);
first.proof.value = 'Esperado 12500; observado 12500';
await first.proof.emit('input');
assert.equal(first.confirm.disabled, false);
first.confirm.checked = true;
await first.confirm.emit('change');
assert.equal(progress.value, 1);
assert.equal(count.textContent, '1 de 4 comprobaciones declaradas');
await exp.emit('click');
assert.ok(clicked && revoked);
assert.equal(downloadName, 'cuenta-simple-lab-evidencia.txt');
const exported = await blob.text();
const [body, hash] = exported.split('\nSHA-256 del contenido anterior: ');
assert.equal(hash, createHash('sha256').update(body, 'utf8').digest('hex'));
for (const expected of ['Actividad: '+activity, 'Versión: '+version, 'Fuente: '+source,
    'Evidencia declarada; no certifica ejecución, autoría, nota ni competencia.',
    'Estado: Comprobado', 'Main.java', first.proof.value, 'Estado: Pendiente', ...titles]) {
    assert.ok(body.includes(expected), expected);
}
assert.equal((body.match(/Estado: Comprobado/g) || []).length, 1);
assert.equal((body.match(/Estado: Pendiente/g) || []).length, 3);
first.proof.value = 'Resultado editado';
await first.proof.emit('input');
assert.equal(first.confirm.checked, false);
assert.equal(progress.value, 0);
await clear.emit('click');
assert.equal(first.solution.value, 'Main.java');
allowClear = true;
await clear.emit('click');
assert.ok(items.every(x => !x.solution.value && !x.proof.value && !x.confirm.checked && x.confirm.disabled));
assert.equal(progress.value, 0);
console.log('Evidence: partial TXT, version, source, SHA-256, confirmation reset and clear consent PASS (DOM doubles, not browser).');
