"use strict";
const KEY='dotnetFinalCBT:v1:', ls=localStorage, own=(o,k)=>Object.hasOwn(o,k);
let user=ls.getItem(KEY+'user')||'게스트';
const storageKey=()=>KEY+'data:'+user;
function empty(){return {completed:{},marks:{},practice:{},wrong:{},quiz:{},history:[],exam:null,last:'71'}}
function readStore(){return JSON.parse(ls.getItem(storageKey())||'null')||empty()}
let state=readStore();
function save(){
 try{ls.setItem(storageKey(),JSON.stringify(state))}
 catch{alert('저장 공간이 부족합니다. 학습기록에서 JSON으로 백업하세요.')}
}
function backup(){
 const f=new Blob([JSON.stringify({format:KEY,user,state})],{type:'application/json'});
 const a=document.createElement('a');a.download='dotnet-final-'+Date.now()+'.json';a.href=URL.createObjectURL(f);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function validate(obj){
 const ok=b=>{if(!b)throw Error('지원하지 않는 파일이거나 기록 형식이 올바르지 않습니다.')};
 const dict=o=>o&&Object.getPrototypeOf(o)===Object.prototype;
 const fields=(o,test)=>{ok(dict(o));for(const [k,v] of Object.entries(o))ok(test(k,v))};
 const answer=(k,d)=>own(byId,k)&&dict(d)&&(!own(d,'v')||Array.isArray(d.v)&&d.v.length<=byId[k].answers.length&&d.v.every(s=>s===null||typeof s==='string'))&&(!d.status||['정상 출력','무출력','컴파일 오류','실행 중 예외'].includes(d.status))&&(!own(d,'done')||typeof d.done==='boolean')&&(d.score==null||Number.isFinite(d.score)&&d.score>=0&&d.score<=1);
 ok(dict(obj)&&obj.format===KEY&&typeof obj.user==='string'&&dict(obj.state));
 const s=obj.state;ok(own(lessonMap,s.last)&&Array.isArray(s.history));
 fields(s.completed,(k,v)=>own(lessonMap,k)&&typeof v==='boolean');
 fields(s.marks,(k,v)=>(own(lessonMap,k)||own(byId,k))&&typeof v==='boolean');
 fields(s.wrong,(k,v)=>own(byId,k)&&typeof v==='boolean');
 fields(s.practice,(k,v)=>answer(k,v)&&!k.startsWith('C'));
 fields(s.quiz,(k,v)=>answer(k,v)&&k.startsWith('C'));
 let seen=new Set();
 for(let e of [...s.history,...(s.exam===null?[]:[s.exam])]){
  ok(dict(e)&&/^E\d+-[a-z0-9]+$/.test(e.id)&&!seen.has(e.id)&&/^(random|m[123]|s([1-9]|10))$/.test(e.set));seen.add(e.id);
  ok(Array.isArray(e.ids)&&e.ids.length&&new Set(e.ids).size===e.ids.length&&Number.isInteger(e.pos)&&e.pos>=0&&e.pos<e.ids.length);
  ok(Number.isSafeInteger(e.start)&&Number.isSafeInteger(e.end)&&e.end>e.start&&dict(e.choices));
  for(let k of e.ids)ok(own(byId,k)&&automatic.includes(byId[k])&&Array.isArray(e.choices[k])&&JSON.stringify([...e.choices[k]].sort())===JSON.stringify(byId[k].options.map(o=>o.id).sort()));
  fields(e.answers,(k,d)=>e.ids.includes(k)&&answer(k,d));
  fields(e.flags,(k,v)=>e.ids.includes(k)&&typeof v==='boolean');
  if(e!==s.exam)ok(Number.isFinite(e.score)&&Number.isSafeInteger(e.ended))
 }
 return s
}
async function restore(f){
 if(!f)return;
 try{const o=JSON.parse(await f.text()),s=validate(o);
 if(confirm(user+' 프로필의 진도·오답·북마크·풀이·응시 기록과 진행 중 시험을 모두 교체합니다.\n가져올 프로필 '+o.user+' · 강의 '+Object.values(s.completed).filter(Boolean).length+'개 완료 · 시험 '+s.history.length+'회\n계속할까요?')){
 ls.setItem(storageKey(),JSON.stringify(s));state=s;go('history');render()
 }}catch(e){alert('복원 실패 · '+e.message)}
}
if(typeof module!=='undefined')module.exports={empty,validate,KEY};
