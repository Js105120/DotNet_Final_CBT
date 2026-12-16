"use strict";
const bank=DATA.questions, lessons=DATA.lessons, checks=DATA.checks, all=[...bank,...checks];
const byId=Object.fromEntries(all.map(q=>[q.id,q])), lessonMap=Object.fromEntries(lessons.map(l=>[l.id,l]));
const chapters={'07':'배열','08':'문자열과 메서드','09':'윈폼 프로그래밍','11':'객체지향 프로그래밍 기본'};
const kinds={B:'코드 빈칸',O:'실행 결과',T:'단답형',M:'객관식',S:'자유 코드'};
const automatic=bank.filter(q=>q.grading==='auto');
const lf=v=>v.replace(/\r\n?/g,'\n');
function same(q,v,a){
 if(q.type==='O')return lf(v)===a||q.finalLF&&lf(v)===a+'\n';
 if(q.type==='M')return a===v;
 v=v.trim();
 if(q.type==='B'||a.includes(',')){
  // Only permit spaces adjacent to listed punctuation. Do not rewrite string literals.
  const tidy=s=>s.split(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/).map((s,i)=>i%2?s:s.replace(/[ \t]*([,;=\[\].+*<()\-])[ \t]*/g,'$1')).join('');
  if(/(\+\s+\+|-\s+-|[<>=!]\s+=|\+\s+=|-\s+=)/.test(v))return false;
  return tidy(v)===tidy(a)
 }
 return v===a
}
function grade(q,d={}){
 if(q.grading!=='auto')return {pending:q.grading,score:null,parts:[]};
 let parts=q.accepted.map((vs,i)=>vs.some(a=>same(q,d.v?.[i]??'',a))&&(q.type!=='O'||d.status===q.outputStatus));
 return {parts,score:parts.filter(Boolean).length/parts.length}
}
function written(q,d){return !!(q.type==='O'?d?.status:d?.v?.some(v=>v?.trim()))}
function shuffle(arr,rng=Math.random){
 let a=[...arr]; for(let i=a.length-1;i>0;i--){let j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a
}
function seeded(n){return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296)}
function distribute(arr){
 let groups=Object.keys(chapters).map(ch=>arr.filter(q=>q.chapterId===ch)),a=[];
 while(groups.some(g=>g.length))groups.forEach(g=>{if(g.length)a.push(g.pop())});return a
}
const fixed=shuffle(automatic,seeded(1633)), mock=distribute(shuffle(automatic,seeded(991)));
function selectSet(id='random',scope=[],count=50){
 let a=id==='random'?shuffle(automatic):id.startsWith('m')?mock:fixed;
 let k=id==='random'?0:(Number(id.slice(1))-1)*50;
 let seen=new Set();
 return [...a.slice(k),...a.slice(0,k)].filter(q=>(!scope.length||scope.includes(q.chapterId))&&!seen.has(q.templateId)&&seen.add(q.templateId)).slice(0,count).map(q=>q.id)
}
function newExam(set,ids,min,randomQ,randomA){
 const start=Date.now(),order=randomQ?shuffle(ids):ids;
 return {set,id:'E'+start+'-'+Math.random().toString(36).slice(2),ids:order,choices:Object.fromEntries(order.map(id=>{let opts=byId[id].options.map(o=>o.id);return [id,randomA?shuffle(opts):opts]})),answers:{},flags:{},pos:0,start,end:start+min*60000}
}
function record(s,q,d,r){
 s.practice[q.id]={...d,done:true,score:r,date:Date.now()};
 if(r==null)return;
 if(r===1)delete s.wrong[q.id];else s.wrong[q.id]=true
}
function finish(s,now=Date.now()){
 const e=s.exam;if(!e||s.history.some(h=>h.id===e.id))return;
 let total=0;
 for(let id of e.ids){let q=byId[id],d=e.answers[id]||{},r=grade(q,d).score;total+=r;record(s,q,d,r)}
 const h={...e,ended:Math.min(e.end,now),score:Math.round(total*1000/e.ids.length)/10};
 s.history.unshift(h);s.exam=null;return h
}
if(typeof module!=='undefined')module.exports={bank,lessons,checks,all,byId,automatic,grade,selectSet,newExam,finish,lessonMap,chapters,kinds};
