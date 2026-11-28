(() => {
"use strict";
const Q=window.JAVA_QUIZ_QUESTIONS, TOTAL=60, LIMIT=3600000, KEY="academic-labs:java-integral-quiz:1.0.0";
const $=id=>document.getElementById(id);
if(!Array.isArray(Q)||Q.length!==TOTAL||Q.some((q,i)=>q.id!==i+1||!["single","multi","tf"].includes(q.type)||!Array.isArray(q.options)||q.options.length!==(q.type==="tf"?2:4))){
  $("fatal").hidden=false;$("fatal").textContent="No fue posible cargar el banco completo de preguntas. Recarga antes de comenzar."; $("start").disabled=true;return;
}
let s=null, stored=true, screen="intro";
const empty=()=>({version:1,start:Date.now(),deadline:Date.now()+LIMIT,current:0,max:0,answers:Array.from({length:TOTAL},()=>[]),flags:Array(TOTAL).fill(false),times:Array(TOTAL).fill(0),since:Date.now(),screen:"question",ended:null,reason:null,submitted:null});
function restore(){
 try{
  const raw=sessionStorage.getItem(KEY);if(!raw)return;
  const t=JSON.parse(raw);
  if(t.version!==1||!Number.isFinite(t.start)||!Number.isFinite(t.deadline)||t.deadline-t.start>LIMIT+1000||!Number.isInteger(t.current)||!Number.isInteger(t.max)||t.current<0||t.current>t.max||t.max>=TOTAL||!Array.isArray(t.answers)||t.answers.length!==TOTAL||!Array.isArray(t.flags)||t.flags.length!==TOTAL||!Array.isArray(t.times)||t.times.length!==TOTAL||!["question","finish"].includes(t.screen))return;
  if(t.answers.some((a,i)=>!Array.isArray(a)||a.some(v=>!Number.isInteger(v)||v<0||v>=Q[i].options.length)||new Set(a).size!==a.length||(Q[i].type!=="multi"&&a.length>1))||t.times.some(n=>!Number.isFinite(n)||n<0))return;
  s=t;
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
 $("clock").textContent=fmt(locked()?Math.max(0,s.deadline-s.ended):Math.ceil(remaining()/1000)*1000);
 $("clock").classList.toggle("urgent",!locked()&&remaining()<=300000);
 $("question-clock").textContent=screen==="question"?fmt(elapsedAt(s.current)):"—";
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
 const wrap=$("numbers");wrap.replaceChildren();
 Q.forEach((q,i)=>{
  const b=document.createElement("button");b.type="button";b.disabled=i>s.max;
  b.textContent=(i+1)+(s.answers[i].length?" ✓":"")+(s.flags[i]?" ⚑":"");
  b.classList.add(s.answers[i].length?"done":"pending");if(i===s.current&&screen==="question"){b.classList.add("current");b.setAttribute("aria-current","step");}
  b.setAttribute("aria-label","Pregunta "+(i+1)+(i>s.max?", no visitada":s.answers[i].length?", respondida":", sin responder")+(s.flags[i]?", marcada":""));
  b.addEventListener("click",()=>go(i));wrap.append(b);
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
 q.options.forEach((option,i)=>{
  const label=document.createElement("label");label.className="choice";
  const input=document.createElement("input");input.type=q.type==="multi"?"checkbox":"radio";input.name="answer";input.value=String(i);input.checked=s.answers[s.current].includes(i);input.disabled=locked();
  const span=document.createElement("span");span.textContent=(q.type==="tf"?"":String.fromCharCode(65+i)+". ")+option;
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
 dashboard();renderNumbers();if(screen==="question")showQuestion(focus);else showFinish(focus);
}
function go(i){
 if(!s||enforce()||!Number.isInteger(i)||i<0||i>=TOTAL||i>s.max+1||locked()&&i>s.max)return;
 if(i>s.max&&(s.screen!=="question"||s.current!==s.max))return;
 settle();s.current=i;s.max=Math.max(s.max,i);s.screen="question";screen="question";s.since=locked()?null:Date.now();save();render(true);
}
function finish(){if(!s||enforce()||s.max!==TOTAL-1&&!locked())return;setScreen("finish");render(true);}
$("start").addEventListener("click",()=>{if(s)return;s=empty();save();render(true);});
$("prev").addEventListener("click",()=>go(s.current-1));
$("next").addEventListener("click",()=>{if(enforce())return;if(s.current===TOTAL-1)finish();else go(s.current+1);});
$("clear").addEventListener("click",()=>{if(enforce()||locked())return;s.answers[s.current]=[];save();showQuestion(false);});
$("flag").addEventListener("click",()=>{if(enforce()||locked())return;s.flags[s.current]=!s.flags[s.current];save();answerStatus();});
$("finish-nav").addEventListener("click",finish);
$("review").addEventListener("click",()=>go(s.current));
$("reset").addEventListener("click",()=>{if(!confirm("¿Reiniciar? Se borrará el avance de este intento. Descarga primero la evidencia si necesitas conservarla."))return;try{sessionStorage.removeItem(KEY);}catch(e){}s=null;screen="intro";$("identity").reset();$("export-message").textContent="";render();$("start").focus();});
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
 const lines=["ACADEMIC LABS · ADÜMÜN","Actividad: Java — desafío integral","ID: java-integral-quiz","Versión: 1.0.0","Nombre: "+name,"RUT: "+rut,"Inicio: "+new Date(s.start).toISOString(),"Fin: "+new Date(s.ended).toISOString(),"Exportación: "+new Date().toISOString(),"Motivo de cierre: "+(s.reason==="timeout"?"Tiempo agotado":"Entrega voluntaria"),"Duración: "+fmt(s.ended-s.start),"Respondidas: "+count()+"/"+TOTAL,"Visitadas: "+(s.max+1)+"/"+TOTAL,"","RESPUESTAS",""];
 Q.forEach((q,i)=>{
  lines.push(String(i+1).padStart(2,"0")+". ["+q.topic+"] "+q.prompt);
  if(q.code)lines.push(q.code);
  q.options.forEach((v,j)=>lines.push("  "+(q.type==="tf"?"":String.fromCharCode(65+j)+". ")+v));
  lines.push("Respuesta: "+(s.answers[i].length?s.answers[i].map(j=>(q.type==="tf"?"":String.fromCharCode(65+j)+". ")+q.options[j]).join(" | "):"SIN RESPONDER"),"Visitada: "+(i<=s.max?"Sí":"No")+" · Marcada: "+(s.flags[i]?"Sí":"No")+" · Tiempo: "+fmt(s.times[i]),"");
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
render();setInterval(tick,250);
})();