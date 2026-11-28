(() => {
"use strict";
const BANK=window.JAVA_QUIZ_QUESTIONS, TOTAL=60, LIMIT=3600000, VERSION="1.2.2", BANK_VERSION="1.1.0", KEY="academic-labs:java-integral-quiz:1.2.0", PREVIOUS="academic-labs:java-integral-quiz:1.1.0", LEGACY="academic-labs:java-integral-quiz:1.0.0";
const cache=new Map(), $=id=>{if(!cache.has(id))cache.set(id,document.getElementById(id));return cache.get(id);};
if(!Array.isArray(BANK)||BANK.length!==180||BANK.some((q,i)=>q.id!==i+1||!["single","multi","tf"].includes(q.type)||!Array.isArray(q.options)||q.options.length!==(q.type==="tf"?2:4)||new Set(q.options).size!==q.options.length)){
  $("fatal").hidden=false;$("fatal").textContent="No fue posible cargar el banco completo de preguntas. Recarga antes de comenzar."; $("start").disabled=true;return;
}
const byId=new Map(BANK.map(q=>[q.id,q])), topics=[...new Set(BANK.map(q=>q.topic))], quotas={single:6,multi:2,tf:2};
if(topics.length!==6||topics.some(topic=>Object.entries(quotas).some(([type,n])=>BANK.filter(q=>q.topic===topic&&q.type===type).length!==n*3))){
 $("fatal").hidden=false;$("fatal").textContent="No fue posible cargar el cuestionario. Recarga antes de comenzar.";$("start").disabled=true;return;
}
let s=null, stored=true, screen="intro", Q=[], navButtons=[], navStates=[], entering=false, resetArmed=false;
const iconNS="http://www.w3.org/2000/svg", iconBase="../../assets/semantic-icons.svg#";
function makeIcon(role){
 const svg=document.createElementNS(iconNS,"svg"),use=document.createElementNS(iconNS,"use");
 svg.setAttribute("class","ui-icon");svg.setAttribute("aria-hidden","true");svg.setAttribute("focusable","false");
 use.setAttribute("href",iconBase+role);svg.append(use);return svg;
}
function setButtonLabel(id,value,role){
 const button=$(id),label=button.querySelector(".ui-label");
 if(label)label.textContent=value;else button.textContent=value;
 if(role){const use=button.querySelector("use");if(use)use.setAttribute("href",iconBase+role);}
}
function shuffle(items){
 const a=items.slice();
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
 return a;
}
function sample(){
 const selected=[];
 for(const topic of topics)for(const [type,n] of Object.entries(quotas))selected.push(...shuffle(BANK.filter(q=>q.topic===topic&&q.type===type)).slice(0,n));
 return shuffle(selected).map(q=>({id:q.id,order:shuffle(q.options.map((_,i)=>i))}));
}
function attach(){Q=s.selection.map(({id})=>byId.get(id));}
function validSelection(selection){
 return Array.isArray(selection)&&selection.length===TOTAL&&new Set(selection.map(x=>x?.id)).size===TOTAL&&selection.every(x=>{
  const q=byId.get(x?.id);
  return q&&Array.isArray(x.order)&&x.order.length===q.options.length&&new Set(x.order).size===q.options.length&&x.order.every(i=>Number.isInteger(i)&&i>=0&&i<q.options.length);
 });
}
function attemptId(){return globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+"-"+Math.random().toString(36).slice(2);}
function empty(){const now=Date.now();return {version:3,bankVersion:BANK_VERSION,integrity:{status:"active",incidents:[]},attemptId:attemptId(),selection:sample(),start:now,deadline:now+LIMIT,current:0,max:0,answers:Array.from({length:TOTAL},()=>[]),flags:Array(TOTAL).fill(false),times:Array(TOTAL).fill(0),since:now,screen:"question",ended:null,reason:null,submitted:null};}
function restore(){
 try{
  const raw=sessionStorage.getItem(KEY), previous=!raw&&sessionStorage.getItem(PREVIOUS), legacy=!raw&&!previous&&sessionStorage.getItem(LEGACY);if(!raw&&!previous&&!legacy)return;
  const t=JSON.parse(raw||previous||legacy);
  if(legacy&&t.version===1){t.version=2;t.bankVersion=BANK_VERSION;t.attemptId=attemptId();t.selection=BANK.slice(0,TOTAL).map(q=>({id:q.id,order:q.options.map((_,i)=>i)}));}
  if((previous||legacy)&&t.version===2){t.version=3;t.integrity={status:"resume",incidents:[]};}
  if(t.version!==3||t.bankVersion!==BANK_VERSION||!t.integrity||!["active","resume","warning","rejected"].includes(t.integrity.status)||!Array.isArray(t.integrity.incidents)||t.integrity.incidents.length>2||typeof t.attemptId!=="string"||!validSelection(t.selection)||!Number.isFinite(t.start)||!Number.isFinite(t.deadline)||t.deadline-t.start>LIMIT+1000||!Number.isInteger(t.current)||!Number.isInteger(t.max)||t.current<0||t.current>t.max||t.max>=TOTAL||!Array.isArray(t.answers)||t.answers.length!==TOTAL||!Array.isArray(t.flags)||t.flags.length!==TOTAL||!Array.isArray(t.times)||t.times.length!==TOTAL||!["question","finish"].includes(t.screen))return;
  if(t.answers.some((a,i)=>!Array.isArray(a)||a.some(v=>!Number.isInteger(v)||v<0||v>=byId.get(t.selection[i].id).options.length)||new Set(a).size!==a.length||(byId.get(t.selection[i].id).type!=="multi"&&a.length>1))||t.times.some(n=>!Number.isFinite(n)||n<0))return;
  s=t;attach();if(previous||legacy){save();if(stored){sessionStorage.removeItem(PREVIOUS);sessionStorage.removeItem(LEGACY);}}
 }catch(e){stored=false;}
}
function save(){if(!s)return;try{sessionStorage.setItem(KEY,JSON.stringify(s));}catch(e){stored=false;}$("storage-note").hidden=stored;}
function count(){return s.answers.filter(a=>a.length>0).length;}
function pad(n){return String(n).padStart(2,"0");}
function fmt(ms){const v=Math.max(0,Math.floor(ms/1000));return pad(Math.floor(v/60))+":"+pad(v%60);}
function remaining(){return Math.max(0,s.deadline-Date.now());}
function locked(){return s.ended!==null;}
function gated(){return !!s&&!locked()&&s.integrity.status!=="active";}
function rejected(){return !!s&&s.integrity.status==="rejected";}
function elapsedAt(i){return s.times[i]+(s.screen==="question"&&s.current===i&&!locked()&&Number.isFinite(s.since)?Math.max(0,Math.min(Date.now(),s.deadline)-s.since):0);}
function settle(at=Date.now()){if(s.screen==="question"&&!locked()&&Number.isFinite(s.since)){s.times[s.current]+=Math.max(0,Math.min(at,s.deadline)-s.since);}s.since=null;}
function setScreen(next){settle();s.screen=next;s.since=next==="question"&&!locked()?Date.now():null;screen=next;save();}
function stop(reason){if(locked())return;settle(reason==="timeout"?s.deadline:Date.now());s.ended=reason==="timeout"?s.deadline:Date.now();s.reason=reason;s.screen="finish";screen="finish";save();leaveFullscreen();}
function isFull(){return !!document.fullscreenElement;}
function capable(){return document.fullscreenEnabled!==false&&typeof document.documentElement.requestFullscreen==="function";}
function leaveFullscreen(){if(isFull()&&typeof document.exitFullscreen==="function"){try{Promise.resolve(document.exitFullscreen()).catch(()=>{});}catch(e){}}}
const reasons={fullscreen:"Saliste de pantalla completa.",visibility:"Cambiaste de pestaña o aplicación.",focus:"La ventana perdió el foco.",navigation:"Saliste o recargaste la página.",reload:"El intento se abrió nuevamente fuera de pantalla completa."};
function incident(reason,draw=true){
 if(!s||locked()||entering||s.integrity.status!=="active")return;
 if(remaining()<=0){stop("timeout");if(draw)render(true);return;}
 settle();s.integrity.incidents.push({reason,at:Date.now()});
 s.integrity.status=s.integrity.incidents.length>=2?"rejected":"warning";
 if(rejected())stop("integrity");
 save();if(draw)render(true);
}
async function enterProtected(){
 if(entering||s&&(locked()||rejected()))return;
 const message=s?$("guard-error"):$("start-error"), button=s?$("resume-protected"):$("start");
 message.textContent="";
 if(!capable()&&!isFull()){message.textContent="Este navegador no permite pantalla completa. Abre la actividad directamente en un navegador compatible, preferentemente en un computador.";return;}
 entering=true;button.disabled=true;
 try{
  if(!isFull())await document.documentElement.requestFullscreen({navigationUI:"hide"});
  if(!isFull()||document.hidden||!document.hasFocus())throw Error("fullscreen");
  if(!s){s=empty();attach();}
  else {if(remaining()<=0){stop("timeout");render(true);return;}s.integrity.status="active";s.since=s.screen==="question"?Date.now():null;}
  save();render(true);
 }catch(e){message.textContent="No se pudo activar pantalla completa con foco. Vuelve a intentarlo desde esta ventana.";}
 finally{entering=false;button.disabled=false;}
}
function guardAction(){
 if(!s||locked())return false;
 if(gated()||entering)return true;
 if(!isFull()){incident("fullscreen");return true;}
 if(document.hidden){incident("visibility");return true;}
 if(!document.hasFocus()){incident("focus");return true;}
 return false;
}
function showGuard(focus){
 const last=s.integrity.incidents.at(-1);
 $("guard-title").textContent=rejected()?"Intento rechazado":s.integrity.status==="resume"?"Restablecer pantalla completa":"Advertencia de integridad";
 const guardUse=document.querySelector(".guard-icon use");if(guardUse)guardUse.setAttribute("href",iconBase+(rejected()?"status_rejected":s.integrity.status==="resume"?"fullscreen":"warning"));
 $("guard-description").textContent=rejected()?"Se detectó una segunda salida del entorno protegido. El intento quedó invalidado y no puede entregarse. Debes comenzar uno nuevo.":s.integrity.status==="resume"?"Activa pantalla completa para continuar con tu intento.":" "+(reasons[last?.reason]||"Se interrumpió el entorno protegido.")+" Esta es tu única advertencia. Regresa a pantalla completa para continuar. Una nueva salida rechazará el intento.";
 $("guard-error").textContent="";
 $("resume-protected").hidden=rejected();
 $("restart-protected").hidden=!rejected();
 if(focus)$("guard-title").focus();
}
function enforce(){if(s&&!locked()&&remaining()<=0){stop("timeout");render(true);return true;}return false;}
function tick(){
 if(!s)return;
 if(enforce())return;
 if(!locked()&&s.integrity.status==="active"&&!entering){if(!isFull()){incident("fullscreen");return;}if(document.hidden){incident("visibility");return;}if(!document.hasFocus()){incident("focus");return;}}
 const clock=fmt(locked()?Math.max(0,s.deadline-s.ended):Math.ceil(remaining()/1000)*1000);
 if($("clock").textContent!==clock)$("clock").textContent=clock;
 $("clock").classList.toggle("urgent",!locked()&&remaining()<=300000);
 const individual=screen==="question"?fmt(elapsedAt(s.current)):"—";
 if($("question-clock").textContent!==individual)$("question-clock").textContent=individual;
}
function dashboard(){
 $("position").textContent=screen==="question"?(s.current+1)+" / "+TOTAL:"— / "+TOTAL;
 $("answered").textContent=count()+" / "+TOTAL;$("progress").value=count();
 $("phase").textContent=locked()?"Respuestas bloqueadas":screen==="finish"?"Revisión antes de entregar":"Cuestionario en curso";
 $("timer-message").textContent=s.reason==="timeout"?"Tiempo agotado. Puedes revisar y descargar tus respuestas, pero ya no modificarlas.":"";
 $("map-summary").textContent="· "+(s.max+1)+" visitadas, "+s.flags.filter(Boolean).length+" marcadas";
 $("storage-note").hidden=stored;
 $("finish-nav").disabled=s.max!==TOTAL-1&&!locked();
 tick();
}
function renderNumbers(){
 if(!navButtons.length){
  const wrap=$("numbers");
  navButtons=Array.from({length:TOTAL},(_,i)=>{
   const b=document.createElement("button");b.type="button";b.addEventListener("click",()=>go(i));wrap.append(b);return b;
  });
 }
 navButtons.forEach((b,i)=>{
  const done=s.answers[i].length>0, flagged=s.flags[i], current=i===s.current&&screen==="question", disabled=i>s.max;
  const state=[done,flagged,current,disabled].join(",");
  if(navStates[i]===state)return;
  navStates[i]=state;
  b.disabled=disabled;
  const number=document.createElement("span");number.className="number-label";number.textContent=String(i+1);
  const indicators=document.createElement("span");indicators.className="icon-indicators";indicators.setAttribute("aria-hidden","true");
  if(disabled)indicators.append(makeIcon("lock"));else{if(done)indicators.append(makeIcon("status_positive"));if(flagged)indicators.append(makeIcon("mark_review"));}
  b.replaceChildren(number,indicators);
  b.className=(done?"done":"pending")+(current?" current":"");
  if(current)b.setAttribute("aria-current","step");else b.removeAttribute("aria-current");
  b.setAttribute("aria-label","Pregunta "+(i+1)+(disabled?", no visitada":done?", respondida":", sin responder")+(flagged?", marcada":""));
 });
}
function answerStatus(){
 $("qstate").textContent=(s.answers[s.current].length?"Respuesta registrada.":"Sin responder.")+(s.flags[s.current]?" Marcada para revisión.":"");
 setButtonLabel("flag",s.flags[s.current]?"Quitar marca":"Marcar para revisar");$("flag").setAttribute("aria-pressed",String(s.flags[s.current]));
 $("clear").disabled=locked()||!s.answers[s.current].length;
 dashboard();renderNumbers();
}
// Lightweight, local, text-only lexical highlighting. Preserves source exactly.
const keywords=new Set("abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for if implements import instanceof int interface long native new package private protected public return short static super switch synchronized this throw throws transient try void volatile while var true false null SELECT FROM WHERE INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE DROP".split(" "));
function highlight(node,source){
 node.replaceChildren();
 const tokens=/(\/\/[^\n]*|\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|@[A-Za-z_$][\w$]*|\b\d+(?:\.\d+)?(?:[fFdDlL])?\b|[A-Za-z_$][\w$]*|[{}()[\];,.<>+=!&|*/%?:-])/g;
 let pos=0,m;
 while((m=tokens.exec(source))){
  if(m.index>pos)node.append(document.createTextNode(source.slice(pos,m.index)));
  const token=m[0];let cls=token.startsWith("//")||token.startsWith("/*")||token.startsWith("<!--")?"comment":/^["']/.test(token)?"string":token.startsWith("@")?"annotation":/^\d/.test(token)?"number":keywords.has(token)?"keyword":/^[A-Z][A-Za-z0-9_$]*$/.test(token)?"type":/^[A-Za-z_$]/.test(token)&&/^\s*\(/.test(source.slice(tokens.lastIndex))?"method":/^[^\w$]/.test(token)?"operator":"";
  if(cls){const span=document.createElement("span");span.className="tok-"+cls;span.textContent=token;node.append(span);}
  else node.append(document.createTextNode(token));
  pos=tokens.lastIndex;
 }
 if(pos<source.length)node.append(document.createTextNode(source.slice(pos)));
}
function showQuestion(focus){
 const q=Q[s.current];$("topic").textContent=q.topic;
 $("kind").textContent={single:"Alternativa única",multi:"Selección múltiple",tf:"Verdadero / falso"}[q.type];
 $("question-title").textContent=(s.current+1)+". "+q.prompt;
 $("snippet").hidden=!q.code;highlight($("code"),q.displayCode||q.code||"");$("snippet").scrollLeft=0;
 $("instruction").textContent=q.type==="multi"?"Selecciona todas las alternativas que consideres correctas.":"Selecciona una alternativa.";
 const choices=$("choices");choices.replaceChildren();
 s.selection[s.current].order.forEach((i,displayIndex)=>{
  const option=q.options[i];
  const label=document.createElement("label");label.className="choice";
  const input=document.createElement("input");input.type=q.type==="multi"?"checkbox":"radio";input.name="answer";input.value=String(i);input.checked=s.answers[s.current].includes(i);input.disabled=locked();
  const span=document.createElement("span");span.className="choice-content";
  if(q.codeOptions){
   const letter=document.createElement("span");letter.className="choice-letter";letter.textContent=String.fromCharCode(65+displayIndex)+".";
   const code=document.createElement("code");code.className="choice-code";highlight(code,q.displayOptions?.[i]||option);
   span.append(letter,code);
  }else span.textContent=(q.type==="tf"?"":String.fromCharCode(65+displayIndex)+". ")+option;
  label.append(input,span);choices.append(label);
  input.addEventListener("change",()=>{
   if(enforce()||locked()||guardAction())return;
   s.answers[s.current]=Array.from(choices.querySelectorAll("input:checked"),el=>Number(el.value)).sort((a,b)=>a-b);
   save();answerStatus();
  });
 });
 $("prev").disabled=s.current===0;$("next").disabled=locked()&&s.current>=s.max;
 setButtonLabel("next",s.current===TOTAL-1?"Revisar y finalizar":s.current===s.max?"Siguiente":"Siguiente visitada",s.current===TOTAL-1?"checks":"next");
 $("flag").disabled=locked();answerStatus();
 if(focus)$("question-title").focus();
}
function showFinish(focus){
 $("finish-summary").textContent=count()+" de "+TOTAL+" respondidas; "+(TOTAL-count())+" sin responder; "+s.flags.filter(Boolean).length+" marcadas; "+(s.max+1)+" visitadas.";
 $("finish-help").textContent=locked()?"Tus respuestas están bloqueadas. Puedes descargar la evidencia, incluso si quedaron preguntas pendientes.":"Todavía puedes corregir respuestas dentro del tiempo disponible. Al confirmar la entrega se bloquea el intento.";
 setButtonLabel("review",locked()?"Consultar preguntas visitadas":"Volver a revisar preguntas");
 setButtonLabel("download",locked()?"Descargar TXT":"Finalizar y descargar TXT");
 if(focus)$("finish-title").focus();
}
function render(focus=false){
 const guard=!!s&&(gated()||rejected());
 $("intro").hidden=!!s;$("dashboard").hidden=!s||rejected();$("navigator").hidden=!s||guard;$("integrity-panel").hidden=!guard;
 if(!s||guard){$("question-panel").hidden=true;$("finish-panel").hidden=true;if(guard){if(!rejected()){ screen=s.screen;dashboard();$("phase").textContent="Intento interrumpido";$("timer-message").textContent="El tiempo global continúa avanzando."; }showGuard(focus);}return;}
 screen=s.screen;
 $("question-panel").hidden=screen!=="question";$("finish-panel").hidden=screen!=="finish";
 if(screen==="question")showQuestion(focus);else{dashboard();renderNumbers();showFinish(focus);}
}
function go(i){
 if(!s||rejected()||enforce()||guardAction()||!Number.isInteger(i)||i<0||i>=TOTAL||i>s.max+1||locked()&&i>s.max)return;
 if(i>s.max&&(s.screen!=="question"||s.current!==s.max))return;
 settle();s.current=i;s.max=Math.max(s.max,i);s.screen="question";screen="question";s.since=locked()?null:Date.now();save();render(true);
}
function finish(){if(!s||rejected()||enforce()||guardAction()||s.max!==TOTAL-1&&!locked())return;setScreen("finish");render(true);}
$("start").addEventListener("click",()=>{if(!s)enterProtected();});
$("resume-protected").addEventListener("click",enterProtected);
$("prev").addEventListener("click",()=>go(s.current-1));
$("next").addEventListener("click",()=>{if(!s||rejected()||enforce()||guardAction())return;if(s.current===TOTAL-1)finish();else go(s.current+1);});
$("clear").addEventListener("click",()=>{if(enforce()||locked()||guardAction())return;s.answers[s.current]=[];save();showQuestion(false);});
$("flag").addEventListener("click",()=>{if(enforce()||locked()||guardAction())return;s.flags[s.current]=!s.flags[s.current];save();answerStatus();});
$("finish-nav").addEventListener("click",finish);
$("review").addEventListener("click",()=>go(s.current));
function restart(){
 s=null;Q=[];screen="intro";resetArmed=false;leaveFullscreen();try{sessionStorage.removeItem(KEY);sessionStorage.removeItem(PREVIOUS);sessionStorage.removeItem(LEGACY);}catch(e){}$("identity").reset();$("export-message").textContent="";setButtonLabel("reset","Reiniciar intento","restart");render();$("start").focus();
}
$("reset").addEventListener("click",()=>{if(!resetArmed){resetArmed=true;setButtonLabel("reset","Confirmar reinicio (borra el avance)","warning");return;}restart();});
$("restart-protected").addEventListener("click",restart);
function cleanRut(value){
 const v=value.trim().toUpperCase().replace(/[.\-\s]/g,"");
 if(!/^\d{7,8}[\dK]$/.test(v))return null;
 const body=v.slice(0,-1);if(!Number(body))return null;
 let sum=0,m=2;for(let i=body.length-1;i>=0;i--){sum+=Number(body[i])*m;m=m===7?2:m+1;}
 const d=11-sum%11, expected=d===11?"0":d===10?"K":String(d);
 return v.slice(-1)===expected?body+"-"+expected:null;
}
$("rut").addEventListener("input",()=> $("rut").setCustomValidity(""));
$("name").addEventListener("input",()=> $("name").setCustomValidity(""));
$("identity").addEventListener("submit",event=>{
 event.preventDefault();if(!s||rejected())return;
 if(enforce()||guardAction())return;
 const name=$("name").value.trim().replace(/\s+/g," "), rut=cleanRut($("rut").value);
 if(name.length<2){$("name").setCustomValidity("Ingresa tu nombre completo.");$("name").reportValidity();return;}
 if(!rut){$("rut").setCustomValidity("Revisa el RUT y su dígito verificador.");$("rut").reportValidity();return;}
 // The explicit finalization button is the confirmation; no native dialog that can steal focus.
 if(!locked())stop("submitted");
 if(!s.submitted)s.submitted=Date.now();save();render(false);
 const lines=["ACADEMIC LABS · ADÜMÜN","Actividad: Java — desafío integral","ID: java-integral-quiz","Versión: "+VERSION,"Intento: "+s.attemptId,"Incidencias de integridad: "+s.integrity.incidents.length,"Nombre: "+name,"RUT: "+rut,"Inicio: "+new Date(s.start).toISOString(),"Fin: "+new Date(s.ended).toISOString(),"Exportación: "+new Date().toISOString(),"Motivo de cierre: "+(s.reason==="timeout"?"Tiempo agotado":"Entrega voluntaria"),"Duración: "+fmt(s.ended-s.start),"Respondidas: "+count()+"/"+TOTAL,"Visitadas: "+(s.max+1)+"/"+TOTAL,"","RESPUESTAS",""];
 Q.forEach((q,i)=>{
  const ref="Q"+String(q.id).padStart(3,"0"), order=s.selection[i].order, optionRef=k=>ref+"-O"+(k+1), label=k=>q.type==="tf"?"":String.fromCharCode(65+order.indexOf(k))+". ";
  lines.push(String(i+1).padStart(2,"0")+". ["+ref+"] ["+q.topic+"] "+q.prompt);
  if(q.code)lines.push(q.code);
  order.forEach(k=>lines.push("  "+label(k)+"["+optionRef(k)+"] "+q.options[k]));
  const selected=order.filter(k=>s.answers[i].includes(k));
  lines.push("Respuesta: "+(selected.length?selected.map(k=>label(k)+"["+optionRef(k)+"] "+q.options[k]).join(" | "):"SIN RESPONDER"),"Referencias seleccionadas: "+(selected.length?selected.map(optionRef).join(", "):"NINGUNA"),"Visitada: "+(i<=s.max?"Sí":"No")+" · Marcada: "+(s.flags[i]?"Sí":"No")+" · Tiempo: "+fmt(s.times[i]),"");
 });
 lines.push("Evidencia generada localmente; no incluye calificación ni certifica autoría.");
 const blob=new Blob(["\uFEFF"+lines.join("\r\n")],{type:"text/plain;charset=utf-8"});
 const url=URL.createObjectURL(blob), a=document.createElement("a");a.href=url;a.download="java-integral-quiz-"+new Date().toISOString().slice(0,10)+".txt";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000);
 $("export-message").textContent="Archivo generado. Comprueba la descarga y entrégalo por el canal indicado por tu docente. Puedes volver a descargarlo o reiniciar para limpiar el intento.";
});
document.addEventListener("fullscreenchange",()=>{if(!isFull())incident("fullscreen");});
document.addEventListener("visibilitychange",()=>{if(document.hidden)incident("visibility");if(s)save();});
window.addEventListener("blur",()=>{const id=s?.attemptId;setTimeout(()=>{if(s?.attemptId===id&&!document.hasFocus())incident("focus");},120);});
window.addEventListener("pagehide",()=>{incident("navigation",false);if(s)save();});
window.addEventListener("pageshow",event=>{if(event.persisted&&s&&!locked()&&s.integrity.status==="active"&&!isFull())incident("navigation");});
restore();
if(s&&!locked()&&remaining()<=0)stop("timeout");
else if(s&&!locked()&&s.integrity.status==="active")incident("reload",false);
render();setInterval(()=>{if(s&&!locked())tick();},1000);
})();