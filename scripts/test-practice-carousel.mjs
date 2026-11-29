import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const html = read('activities/cuenta-simple-lab/index.html');
const js = read('activities/dsy1102-practice-shared/practice-carousel.js');
const ids = [...html.matchAll(/<article data-item id="([^"]+)">/g)].map(m => m[1]);
assert.deepEqual(ids, ['paso-1','paso-2','paso-3','paso-4']);
const specs = [...html.matchAll(/<section data-slide data-chapter="(\d+)" id="([^"]+)"><h3>([^<]+)<\/h3>([\s\S]*?)<\/section>/g)];
const counts = [12,7,9,7];
assert.equal(specs.length, counts.reduce((a,b)=>a+b,0));
for(let c=1;c<=4;c++){
    const group=specs.filter(s=>Number(s[1])===c);
    assert.equal(group.length,counts[c-1]);
    group.forEach((s,i)=>{assert.equal(s[2],'cap-'+c+'-slide-'+(i+1));assert.equal(s[4].includes('class="submission"'),i===group.length-1);});
}
const sources = [...html.matchAll(/<pre><code>([\s\S]*?)<\/code><\/pre>/g)].map(m => m[1]);
assert.equal(sources.length,4);
const commandBlocks=[...html.matchAll(/<figure class="practice-terminal"><figcaption>([^<]+)<\/figcaption><pre>([\s\S]*?)<\/pre><\/figure>/g)];
const commands=commandBlocks.flatMap(m=>[...m[2].matchAll(/<kbd>([^<]+)<\/kbd>/g)].map(x=>x[1]));
assert.deepEqual([...new Set(commands)].sort(),['Get-ChildItem','Get-Location','cd src','java -cp . Main','java -version','javac -version','javac Main.java','javac Main.java Cuenta.java','ls','pwd'].sort());
assert.ok(commandBlocks.every(m=>!m[2].includes('<code>')&&m[2].includes('<kbd>')));
assert.equal((html.match(/class="practice-terminal terminal-output"/g)||[]).length,3);
assert.ok(!/<code>(?:javac [^<]+|java -[^<]+|cd src|Get-Location|Get-ChildItem|pwd|ls)<\/code>/.test(html));
console.log('Terminal: command and shell labels, separate output, no Java snippet contamination PASS');
function element(extra = {}) {
    const handlers = new Map(), attrs = new Map();
    return {hidden:false,disabled:false,textContent:'',value:'',
        addEventListener(name,fn){handlers.set(name,fn);},
        emit(name,event={}){assert.ok(handlers.has(name));handlers.get(name)(event);},
        getAttribute(k){return attrs.get(k);},setAttribute(k,v){attrs.set(k,v);},removeAttribute(k){attrs.delete(k);},...extra};
}
function fragment(){const children=[];return {children,append(n){children.push(n);},get textContent(){return children.map(n=>n.textContent).join('');}};}
let focused;
const chapters=ids.map(id=>element({id}));
const slides=specs.map(s=>{
    const heading=element({textContent:s[3],focus(){focused=s[2];},scrollIntoView(){}});
    return element({id:s[2],dataset:{chapter:s[1]},evidence:'',querySelector(q){assert.equal(q,'h3');return heading;}});
});
const links=ids.map(id=>{const link=element();link.setAttribute('href','#'+id);return link;});
const controls=[element({hidden:true}),element({hidden:true}),element({hidden:true})],previous=[element(),element()],next=[element(),element()],positions=[element(),element()];
const picker=element({replaceChildren(...options){this.options=options;}});
const blocks=sources.map(source=>element({textContent:source,replaceChildren(f){this.textContent=f.textContent;this.children=f.children;}}));
const lookup={"#practice-slides > article[data-item]":chapters,"#practice-slides [data-slide]":slides,".jump a[href^='#']":links,"[data-carousel-controls]":controls,"[data-carousel-prev]":previous,"[data-carousel-next]":next,"[data-carousel-position]":positions,"#practice-slides pre > code":blocks};
const root={querySelectorAll(s){assert.ok(lookup[s],s);return lookup[s];},querySelector(s){assert.equal(s,'[data-carousel-picker]');return picker;}};
const document={querySelector(s){assert.equal(s,'.practice-carousel');return root;},createDocumentFragment:fragment,createTextNode:textContent=>({textContent}),createElement(tag){assert.ok(['span','option'].includes(tag));return element();}};
const location={hash:''},history={pushState(a,b,h){location.hash=h;}},window=element();
runInNewContext(js,{document,window,location,history});
function check(index){
    const slide=slides[index],c=Number(slide.dataset.chapter)-1,group=slides.filter(s=>s.dataset.chapter===String(c+1));
    assert.deepEqual(slides.map(x=>x.hidden),slides.map((_,i)=>i!==index));
    assert.deepEqual(chapters.map(x=>x.hidden),chapters.map((_,i)=>i!==c));
    assert.deepEqual(links.map(x=>x.getAttribute('aria-current')),ids.map((_,i)=>i===c?'step':undefined));
    assert.ok(previous.every(x=>x.disabled===(index===0)));
    assert.ok(next.every(x=>x.disabled===(index===slides.length-1)));
    assert.ok(positions.every(x=>x.textContent==='Cap. '+(c+1)+'/4 · Slide '+(group.indexOf(slide)+1)+'/'+group.length));
    assert.equal(picker.value,slide.id);
    assert.deepEqual(picker.options.map(x=>x.value),group.map(x=>x.id));
}
assert.ok(controls.every(x=>!x.hidden));check(0);
for(let i=0;i<blocks.length;i++){assert.equal(blocks[i].textContent,sources[i]);assert.ok(blocks[i].children.some(x=>x.className==='syntax-keyword'));}
assert.ok(blocks[0].children.some(x=>x.className==='syntax-string'&&x.textContent==='"Saldo inicial: "'));
const checkpoint=slides[counts[0]-1];checkpoint.evidence='fixture';
for(let i=1;i<slides.length;i++){next[i%2].emit('click');check(i);}
next[0].emit('click');check(slides.length-1);
for(let i=slides.length-2;i>=0;i--){previous[i%2].emit('click');check(i);}
previous[0].emit('click');check(0);
assert.equal(checkpoint.evidence,'fixture');
let prevented=false;links[2].emit('click',{button:0,preventDefault(){prevented=true;}});
assert.ok(prevented);check(counts[0]+counts[1]);
picker.value='cap-3-slide-5';picker.emit('change');check(counts[0]+counts[1]+4);
assert.equal(focused,'cap-3-slide-5');assert.equal(location.hash,'#cap-3-slide-5');
location.hash='#paso-2';window.emit('popstate');check(counts[0]);
location.hash='#cap-1-slide-12';window.emit('hashchange');check(counts[0]-1);
location.hash='';window.emit('popstate');check(0);
console.log('Nested carousel: 4 chapters, 35 slides, all transitions, chapter/slide selection, legacy anchors, focus, evidence fixture and exact highlighted code PASS (DOM doubles).');
