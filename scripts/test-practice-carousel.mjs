import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const html = read('activities/cuenta-simple-lab/index.html');
const js = read('activities/dsy1102-practice-shared/practice-carousel.js');
const ids = [...html.matchAll(/<article data-item id="([^"]+)">/g)].map(m => m[1]);
assert.deepEqual(ids, ['paso-1','paso-2','paso-3','paso-4']);
const sources = [...html.matchAll(/<pre><code>([\s\S]*?)<\/code><\/pre>/g)].map(m => m[1]);
assert.equal(sources.length, 4);
function element(extra = {}) {
    const handlers = new Map(), attrs = new Map();
    return {
        hidden: false, disabled: false, textContent: '', value: '',
        addEventListener(name, fn) { handlers.set(name, fn); },
        emit(name, event = {}) { assert.ok(handlers.has(name)); handlers.get(name)(event); },
        getAttribute(k) { return attrs.get(k); },
        setAttribute(k,v) { attrs.set(k,v); },
        removeAttribute(k) { attrs.delete(k); },
        ...extra
    };
}
function fragment() {
    const children = [];
    return {children, append(n) { children.push(n); }, get textContent() { return children.map(n=>n.textContent).join(''); }};
}
let focused;
const slides = ids.map(id => {
    const heading = element({focus(){ focused = id; },scrollIntoView(){}});
    return element({id, evidence: '', querySelector(s) { assert.equal(s,'h2'); return heading; }});
});
const links = ids.map(id => {const link = element(); link.setAttribute('href','#'+id); return link;});
const controls = [element({hidden:true}),element({hidden:true})], previous = [element(),element()], next=[element(),element()], positions=[element(),element()];
const blocks = sources.map(source => element({textContent: source, replaceChildren(f){this.textContent=f.textContent; this.children=f.children;}}));
const lookup = {"#practice-slides > article[data-item]":slides,".jump a[href^='#']":links,
    "[data-carousel-controls]":controls,"[data-carousel-prev]":previous,"[data-carousel-next]":next,
    "[data-carousel-position]":positions,"#practice-slides pre > code":blocks};
const root = {querySelectorAll(s){assert.ok(lookup[s],s); return lookup[s];}};
const document = {querySelector(s){assert.equal(s,'.practice-carousel');return root;},
    createDocumentFragment:fragment,createTextNode: textContent=>({textContent}),
    createElement(tag){assert.equal(tag,'span');return element();}};
const location = {hash:''}, history={pushState(a,b,h){location.hash=h;}}, window=element();
runInNewContext(js,{document,window,location,history});
function check(index) {
    assert.deepEqual(slides.map(x=>x.hidden),ids.map((_,i)=>i!==index));
    assert.deepEqual(links.map(x=>x.getAttribute('aria-current')),ids.map((_,i)=>i===index?'step':undefined));
    assert.ok(previous.every(x=>x.disabled===(index===0)));
    assert.ok(next.every(x=>x.disabled===(index===3)));
    assert.ok(positions.every(x=>x.textContent==='Paso '+(index+1)+' de 4'));
}
assert.ok(controls.every(x=>!x.hidden));
check(0);
for (let i=0;i<blocks.length;i++) {
    assert.equal(blocks[i].textContent,sources[i], 'highlight changed code');
    assert.ok(blocks[i].children.some(x=>x.className==='syntax-keyword'));
}
assert.ok(blocks[0].children.some(x=>x.className==='syntax-string' && x.textContent==='"Saldo inicial: "'));
assert.ok(blocks[0].children.some(x=>x.className==='syntax-number' && x.textContent==='10000'));
slides[0].evidence='fixture';
next[0].emit('click');check(1);assert.equal(focused,'paso-2');
next[1].emit('click');check(2);
previous[0].emit('click');check(1);
let prevented=false;
links[3].emit('click',{button:0,preventDefault(){prevented=true;}});
assert.ok(prevented);check(3);assert.equal(location.hash,'#paso-4');
next[0].emit('click');check(3);
location.hash='#paso-1';window.emit('popstate');check(0);
assert.equal(slides[0].evidence,'fixture');
location.hash='#paso-3';window.emit('hashchange');check(2);
location.hash='';window.emit('popstate');check(0);
previous[1].emit('click');check(0);
console.log('Carousel: single visible step, bounds, direct links, URL history, focus and exact syntax-highlight text PASS (DOM doubles).');
