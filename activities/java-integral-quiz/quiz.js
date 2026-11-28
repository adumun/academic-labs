(() => {
"use strict";
const BANK=window.JAVA_QUIZ_QUESTIONS, TOTAL=60, LIMIT=3600000, VERSION="1.1.0", KEY="academic-labs:java-integral-quiz:1.1.0", LEGACY="academic-labs:java-integral-quiz:1.0.0";
const cache=new Map(), $=id=>{if(!cache.has(id))cache.set(id,document.getElementById(id));return cache.get(id);};
if(!Array.isArray(BANK)||BANK.length!==180||BANK.some((q,i)=>q.id!==i+1||!["single","multi","tf"].includes(q.type)||!Array.isArray(q.options)||q.options.length!==(q.type==="tf"?2:4)||new Set(q.options).size!==q.options.length)){
  $("fatal").hidden=false;$("fatal").textContent="No fue posible cargar el banco completo de preguntas. Recarga antes de comenzar."; $("start").disabled=true;return;
}
const byId=new Map(BANK.map(q=>[q.id,q])), topics=[...new Set(BANK.map(q=>q.topic))], quotas={single:6,multi:2,tf:2};
if(topics.length!==6||topics.some(topic=>Object.entries(quotas).some(([type,n])=>BANK.filter(q=>q.topic===topic&&q.type===type).length!==n*3))){
 $("fatal").hidden=false;$("fatal").textContent="No fue posible cargar el cuestionario. Recarga antes de comenzar.";$("start").disabled=true;return;
}
let s=null, stored=true, screen="intro", Q=[], navButtons=[], navStates=[];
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
function empty(){const now=Date.now();return {version:2,bankVersion:VERSION,attemptId:attemptId(),selection:sample(),start:now,deadline:now+LIMIT,current:0,max:0,answers:Array.from({length:TOTAL},()=>[]),flags:Array(TOTAL).fill(false),times:Array(TOTAL).fill(0),since:now,screen:"question",ended:null,reason:null,submitted:null};}
function restore(){
 try{
  const raw=sessionStorage.getItem(KEY), legacy=!raw&&sessionStorage.getItem(LEGACY);if(!raw&&!legacy)return;
  const t=JSON.parse(raw||legacy);
  if(legacy&&t.version===1){t.version=2;t.bankVersion=VERSION;t.attemptId=attemptId();t.selection=BANK.slice(0,TOTAL).map(q=>({id:q.id,order:q.options.map((_,i)=>i)}));}
  if(t.version!==2||t.bankVersion!==VERSION||typeof t.attemptId!=="string"||!validSelection(t.selection)||!Number.isFinite(t.start)||!Number.isFinite(t.deadline)||t.deadline-t.start>LIMIT+1000||!Number.isInteger(t.current)||!Number.isInteger(t.max)||t.current<0||t.current>t.max||t.max>=TOTAL||!Array.isArray(t.answers)||t.answers.length!==TOTAL||!Array.isArray(t.flags)||t.flags.length!==TOTAL||!Array.isArray(t.times)||t.times.length!==TOTAL||!["question","finish"].includes(t.screen))return;
  if(t.answers.some((a,i)=>!Array.isArray(a)||a.some(v=>!Number.isInteger(v)||v<0||v>=byId.get(t.selection[i].id).options.length)||new Set(a).size!==a.length||(byId.get(t.selection[i].id).type!=="multi"&&a.length>1))||t.times.some(n=>!Number.isFinite(n)||n<0))return;
  s=t;attach();if(legacy){save();if(stored)sessionStorage.removeItem(LEGACY);}
 }catch(e){stored=false;}
}
function save(){if(!s)return;try{sessionStorage.setItem(KEY,JSON.stringify(s));}catch(e){stored=false;}$("storage-note").hidden=stored;}
function count(){return s.answers.filter(a=>a.length>0).length;}
function pad(n){return String(n).padStart(2,"0");}
function fmt(ms){const v=Math.max(0,Math.floor(ms/1000));return pad(Math.floor(v/60))+":"+pad(v%60);}
function remaining(){return Math.max(0,s.deadline-Date.now());}
function locked(){return s.ended!==null;}
function elapsedAt(i){return s.times[i]+(s.screen==="question"&&s.current===i&&!locked()&&Number.isFinite(s.since)?Math.max(0,Math.min(Date.now(),s.deadline)-s.since):0);}
function settle(at=Date.now()){if(s.screen==="question"&&!locked()&&Number.isFinite(s.since)){s.times[s.current]+=Math.max(0,Math.min(at,s.deadline)-s.since);}s.since=null;}
function setScreen(next){settle();s.screen=next;s.since=next==="question"&&!locked()?Date.now():null;screen=next;save();}
function stop(reason){if(locked())return;settle(reason==="timeout"?s.deadline:Date.now());s.ended=reason==="timeout"?s.deadline:Date.now();s.reason=reason;s.screen="finish";screen="finish";save();}
function enforce(){if(s&&!locked()&&remaining()<=0){stop("timeout");render(true);return true;}return false;}
function tick(){
 if(!s)return;
 if(enforce())return;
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
  b.disabled=disabled;b.textContent=(i+1)+(done?" ✓":"")+(flagged?" ⚑":"");
  b.className=(done?"done":"pending")+(current?" current":"");
  if(current)b.setAttribute("aria-current","step");else b.removeAttribute("aria-current");
  b.setAttribute("aria-label","Pregunta "+(i+1)+(disabled?", no visitada":done?", respondida":", sin responder")+(flagged?", marcada":""));
 });
}
function answerStatus(){
 $("qstate").textContent=(s.answers[s.current].length?"Respuesta registrada.":"Sin responder.")+(s.flags[s.current]?" Marcada para revisión.":"");
 $("flag").textContent=s.flags[s.current]?"Quitar marca":"Marcar para revisar";$("flag").setAttribute("aria-pressed",String(s.flags[s.current]));
 $("clear").disabled=locked()||!s.answers[s.current].length;
 dashboard();renderNumbers();
}
function showQuestion(focus){
 const q=Q[s.current];$("topic").textContent=q.topic;
 $("kind").textContent={single:"Alternativa única",multi:"Selección múltiple",tf:"Verdadero / falso"}[q.type];
 $("question-title").textContent=(s.current+1)+". "+q.prompt;
 $("snippet").hidden=!q.code;$("code").textContent=q.code||"";
 $("instruction").textContent=q.type==="multi"?"Selecciona todas las alternativas que consideres correctas.":"Selecciona una alternativa.";
 const choices=$("choices");choices.replaceChildren();
 s.selection[s.current].order.forEach((i,displayIndex)=>{
  const option=q.options[i];
  const label=document.createElement("label");label.className="choice";
  const input=document.createElement("input");input.type=q.type==="multi"?"checkbox":"radio";input.name="answer";input.value=String(i);input.checked=s.answers[s.current].includes(i);input.disabled=locked();
  const span=document.createElement("span");span.textContent=(q.type==="tf"?"":String.fromCharCode(65+displayIndex)+". ")+option;
  label.append(input,span);choices.append(label);
  input.addEventListener("change",()=>{
   if(enforce()||locked())return;
   s.answers[s.current]=Array.from(choices.querySelectorAll("input:checked"),el=>Number(el.value)).sort((a,b)=>a-b);
   save();answerStatus();
  });
 });
 $("prev").disabled=s.current===0;$("next").disabled=locked()&&s.current>=s.max;
 $("next").textContent=s.current===TOTAL-1?"Revisar y finalizar":s.current===s.max?"Siguiente →":"Siguiente visitada →";
 $("flag").disabled=locked();answerStatus();
 if(focus)$("question-title").focus();
}
function showFinish(focus){
 $("finish-summary").textContent=count()+" de "+TOTAL+" respondidas; "+(TOTAL-count())+" sin responder; "+s.flags.filter(Boolean).length+" marcadas; "+(s.max+1)+" visitadas.";
 $("finish-help").textContent=locked()?"Tus respuestas están bloqueadas. Puedes descargar la evidencia, incluso si quedaron preguntas pendientes.":"Todavía puedes corregir respuestas dentro del tiempo disponible. Al confirmar la entrega se bloquea el intento.";
 $("review").textContent=locked()?"Consultar preguntas visitadas":"Volver a revisar preguntas";
 $("download").textContent=locked()?"Descargar TXT":"Finalizar y descargar TXT";
 if(focus)$("finish-title").focus();
}
function render(focus=false){
 $("intro").hidden=!!s;$("dashboard").hidden=!s;$("navigator").hidden=!s;
 if(!s){$("question-panel").hidden=true;$("finish-panel").hidden=true;return;}
 screen=s.screen;
 $("question-panel").hidden=screen!=="question";$("finish-panel").hidden=screen!=="finish";
 if(screen==="question")showQuestion(focus);else{dashboard();renderNumbers();showFinish(focus);}
}
function go(i){
 if(!s||enforce()||!Number.isInteger(i)||i<0||i>=TOTAL||i>s.max+1||locked()&&i>s.max)return;
 if(i>s.max&&(s.screen!=="question"||s.current!==s.max))return;
 settle();s.current=i;s.max=Math.max(s.max,i);s.screen="question";screen="question";s.since=locked()?null:Date.now();save();render(true);
}
function finish(){if(!s||enforce()||s.max!==TOTAL-1&&!locked())return;setScreen("finish");render(true);}
$("start").addEventListener("click",()=>{if(s)return;s=empty();attach();save();render(true);});
$("prev").addEventListener("click",()=>go(s.current-1));
$("next").addEventListener("click",()=>{if(enforce())return;if(s.current===TOTAL-1)finish();else go(s.current+1);});
$("clear").addEventListener("click",()=>{if(enforce()||locked())return;s.answers[s.current]=[];save();showQuestion(false);});
$("flag").addEventListener("click",()=>{if(enforce()||locked())return;s.flags[s.current]=!s.flags[s.current];save();answerStatus();});
$("finish-nav").addEventListener("click",finish);
$("review").addEventListener("click",()=>go(s.current));
$("reset").addEventListener("click",()=>{if(!confirm("¿Reiniciar? Se borrará el avance de este intento. Descarga primero la evidencia si necesitas conservarla."))return;try{sessionStorage.removeItem(KEY);sessionStorage.removeItem(LEGACY);}catch(e){}s=null;Q=[];screen="intro";$("identity").reset();$("export-message").textContent="";render();$("start").focus();});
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
 event.preventDefault();if(!s)return;
 if(enforce())return;
 const name=$("name").value.trim().replace(/\s+/g," "), rut=cleanRut($("rut").value);
 if(name.length<2){$("name").setCustomValidity("Ingresa tu nombre completo.");$("name").reportValidity();return;}
 if(!rut){$("rut").setCustomValidity("Revisa el RUT y su dígito verificador.");$("rut").reportValidity();return;}
 if(!locked()&&!confirm("¿Finalizar y bloquear las respuestas? Quedarán "+(TOTAL-count())+" preguntas sin responder."))return;
 if(!locked())stop("submitted");
 if(!s.submitted)s.submitted=Date.now();save();render(false);
 const lines=["ACADEMIC LABS · ADÜMÜN","Actividad: Java — desafío integral","ID: java-integral-quiz","Versión: "+VERSION,"Intento: "+s.attemptId,"Nombre: "+name,"RUT: "+rut,"Inicio: "+new Date(s.start).toISOString(),"Fin: "+new Date(s.ended).toISOString(),"Exportación: "+new Date().toISOString(),"Motivo de cierre: "+(s.reason==="timeout"?"Tiempo agotado":"Entrega voluntaria"),"Duración: "+fmt(s.ended-s.start),"Respondidas: "+count()+"/"+TOTAL,"Visitadas: "+(s.max+1)+"/"+TOTAL,"","RESPUESTAS",""];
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
window.addEventListener("pagehide",()=>{if(s){if(!locked()&&remaining()<=0)stop("timeout");save();}});
document.addEventListener("visibilitychange",()=>{if(s){enforce();save();}});
restore();
if(s&&!locked()&&remaining()<=0)stop("timeout");
render();setInterval(()=>{if(s&&!locked())tick();},1000);
})();