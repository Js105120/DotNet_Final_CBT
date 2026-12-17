"use strict";
const $=s=>document.querySelector(s),main=$('main'),dialog=$('dialog'), esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const paths={
 home:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 lessons:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',
 original:'M5 3h10l4 4v14H5z M14 3v5h5M9 12h6M9 16h6',
 bank:'M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
 exams:'M21 13a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 13l4-4M10 1h4M12 4V1',
 wrong:'M4 5v5h5M4 10a8.5 8.5 0 1 1 1 7M12 8v5l3 2',
 history:'M3 3v18h18M7 16v-4M12 16V6M17 16V9',
 summary:'M14 2L4 14h7l-1 8 10-13h-7z',
 source:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5m0-9v.5',
 theme:'M21 14a9 9 0 0 1-11-11 9 9 0 1 0 11 11Z',
 profile:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0',
 menu:'M3 5h18M3 12h18M3 19h18',star:'M6 3h12v18l-6-4-6 4z',arrow:'M4 12h16m-6-6 6 6-6 6',next:'M9 5l7 7-7 7',
 '07':'M9 4H5v16h4M15 4h4v16h-4M10 12h4','08':'M4 5h16M12 5v14M8 19h8',
 '09':'M2 4h20v16H2zM2 9h20M6 6.5h.1M9 6.5h.1','11':'M12 2l10 5v10l-10 5-10-5V7zM2 7l10 5 10-5M12 12v10'
};
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`;
const nav={home:'홈',lessons:'단원별 강의',original:'원문 연습문제',bank:'유형별 연습',exams:'모의고사·기말 세트',wrong:'오답노트',history:'학습기록',summary:'시험 직전 정리',source:'출처·정정 노트'};
const chKeys=Object.keys(chapters).sort(), title=(t,sub='')=>`<div class="title"><h1>${t}</h1><div class="muted">${sub}</div></div>`;
const btn=(a,t,cl='',more='')=>`<button class="${cl}" data-act="${a}" ${more}>${t}</button>`,link=(a,t,cl='btn')=>`<a class="${cl}" href="#${a}">${t}</a>`,pill=t=>`<span class="pill">${t}</span>`;
const bar=(a,b)=>`<progress value="${a}" max="${b}"></progress>`;
const count=o=>Object.values(o).filter(Boolean).length, done=l=>!!state.completed[l.id], rows=a=>a.join(''), pct=n=>Math.round(n*100)+'%',date=d=>new Date(d).toLocaleString('ko-KR');
const setName=id=>id==='random'?'랜덤 시험':(id.startsWith('m')?'모의고사 ':'기말 세트 ')+id.slice(1)+(id.startsWith('m')?'회':'');
const current=()=>location.hash.slice(1).split('/'), go=r=>{if(location.hash==='#'+r)render();else location.hash=r};
const code=c=>c?`<div class="code"><div class="codebar">C# <button data-act="wrap">줄바꿈</button></div><pre tabindex="0">${rows(c.split('\n').map((s,i)=>`<span class="line"><i>${i+1}</i><code>${esc(s).replace(/\b(int|using|if|double|char|for|return|class|bool|else|public|private|static|new|foreach|ref|void|string|in|true|false)\b/g,'<b>$1</b>').replace(/___\d+___/g,'<mark>$&</mark>')}</code></span>`))}</pre></div>`:'';
const star=id=>btn('star:'+id,icon('star')+(state.marks[id]?'저장됨':'북마크'),state.marks[id]?'active':'');
const sequence=(a,id,route)=>{let i=a.indexOf(id);return `<div class="row between">${i>0?link(route+a[i-1],'← 이전'):'<span></span>'}<small>${i+1} / ${a.length}</small>${i<a.length-1?link(route+a[i+1],'다음 →'):''}</div>`};
let filters={},page=0,list=[],mode='bank',lessonFilter='',toastTime,fromWrong='';
function toast(t){$('#toast').textContent=t;clearTimeout(toastTime);toastTime=setTimeout(()=>$('#toast').textContent='',2500)}
function layout(route){
 let tab=({lesson:'lessons',q:mode,exam:'exams',result:'history'})[route]||route;
 if(!own(nav,tab))tab='home';
 $('#side').innerHTML=link('home',`<span class="brandicon">${icon('bank')}</span> .NET <strong>CBT</strong>`,'brand')+`<nav>${rows(Object.entries(nav).map(([k,t],i)=>(['학습','','','','','복습과 기록','','','자료'][i]?`<small>${i===0?'학습':i===5?'복습과 기록':'자료'}</small>`:'')+link(k,icon(k)+t+(k==='wrong'&&count(state.wrong)?pill(count(state.wrong)):''),k===tab?'selected':'')))}</nav><div class="foot">닷넷프로그래밍 · 기말 대비<br>이 브라우저에만 기록됩니다.</div>`;
 $('header').innerHTML=`<div class="row">${btn('menu',icon('menu'),'mobile','aria-label="메뉴"')}<a href="#home" title="홈으로 이동"><strong>닷넷프로그래밍</strong></a><span class="crumb">/　${nav[tab]}</span></div><div class="row">${state.exam&&route!=='exam'?link('exam','시험 중','btn active'):''}${btn('theme',icon('theme'),'plain','aria-label="테마 변경"')}${btn('profile',icon('profile')+'<span>'+esc(user)+'</span>','user')}</div>`;
 document.title=nav[tab]+' · 닷넷 기말 CBT';
}
function home(){
 const last=lessonMap[state.last],n=count(state.completed),latest=state.history[0];
 return `<div class="hero"><div class="kicker">C#　 /　 FINAL EXAM</div><h1>닷넷프로그래밍 기말 CBT</h1><p>${n===23?'모든 강의를 마쳤어요. 모의고사로 실력을 확인해 보세요.':'CH '+last.chapterId+'　'+last.title}</p><div class="row">${link('lesson/'+last.id,(state.started?'이어서 학습':'첫 강의 시작')+icon('arrow'),'btn white')}${state.exam?link('exam','시험 이어서 풀기','btn glass'):btn('start:m1','모의고사 시작','glass')}</div></div>
 <section class="stats">${rows([['lessons','강의 진도',n+'<em> / 23강</em>'],['bank','문제은행',bank.length+'<em> 문항</em>'],['history','최근 점수',latest?latest.score+'<em> 점</em>':'—'],['wrong','복습할 오답',count(state.wrong)+'<em> 문항</em>']].map(([k,t,v])=>link(k,`<span>${icon(k)} ${t}</span><b>${v}</b>`,'metric')))}</section>
 <div class="row between section"><h2>단원별 학습</h2>${link('lessons','전체 강의 '+icon('next'),'more')}</div>
 <div class="cards">${rows(chKeys.map(ch=>{const a=lessons.filter(l=>l.chapterId===ch),v=a.filter(done).length;return link('lessons/'+ch,`<div class="row between"><span class="tile c${ch}">${icon(ch)}</span><small>CH ${ch}</small></div><h3>${chapters[ch]}</h3><div class="row between"><small>${v} / ${a.length}강</small><small>${bank.filter(q=>q.chapterId===ch).length}문항</small></div>${bar(v,a.length)}`,'box card')}))}</div>
 <div class="twocol section"><div><h2>바로 연습</h2><div class="box compact">${rows([['original','교재 원문 47문항'],['bank/B','코드 빈칸 채우기'],['bank/O','실행 결과 예측']].map(([k,t])=>link(k,icon(k.split('/')[0])+t+icon('next'),'entry')))}</div></div><div><div class="row between"><h2>최근 응시</h2>${link('history','학습기록 '+icon('next'),'more')}</div><div class="box compact">${records(3)}</div></div></div>`
}
function records(n){return rows(state.history.slice(0,n).map(h=>link('result/'+h.id,`<b>${setName(h.set)}</b> <small>${date(h.ended)}</small><strong>${h.score}점</strong>`,'entry')))||'<div class="empty">아직 응시 기록이 없습니다.<br>'+link('exams','모의고사 선택 →','more')+'</div>'}
function course(ch,summary=false){
 return title(summary?nav.summary:nav.lessons,summary?'핵심 규칙과 혼동하기 쉬운 차이를 비교하세요.':'소강의 23개 · 확인 문제 69개는 문제은행과 별도입니다.')+
 `<div class="row tabs">${rows(['',...chKeys,'star'].map(k=>link((summary?'summary':'lessons')+(k?'/'+k:''),k==='star'?'북마크':k?'CH '+k:'전체','btn '+(ch===k?'active':''))))}</div><input aria-label="강의 검색" id="lessonsearch" placeholder="개념, 예제 코드 검색" value="${esc(lessonFilter)}">`+
 rows(chKeys.filter(k=>!ch||ch==='star'||k===ch).map(k=>`<section class="course"><h2>CH ${k}　${chapters[k]}</h2>${rows(lessons.filter(l=>l.chapterId===k&&(ch!=='star'||state.marks[l.id])).map(l=>`<div class="box unit" data-l="${l.id}"><div class="row between">${link('lesson/'+l.id,(done(l)?'✓ ':'')+l.title,'unitname')} ${star(l.id)}</div>${summary?'<p>'+esc(l.rule)+'</p>'+esc(l.compare)+'<p class="warn">'+esc(l.mistake)+'</p>':'<small>슬라이드 '+l.slides+' · 확인 '+checks.filter(q=>q.relatedLessonId===l.id&&state.quiz[q.id]?.done).length+'/3</small>'}</div>`))}</section>`))+'<div id="noLesson" class="empty" hidden>조건에 맞는 강의가 없습니다.</div>'
}
function lesson(l){
 state.started=true;state.last=l.id;save();
 return `<div class="row between">${link('lessons/'+l.chapterId,'← CH '+l.chapterId+' '+chapters[l.chapterId],'more')}${star(l.id)}</div>`+title(l.title,l.goal)+
 `<article class="box"><small>선수 보충　${esc(l.pre)}</small><p>${esc(l.intro)}</p><div class="callout"><b>핵심 규칙</b>　${esc(l.rule)}</div><h3>코드 읽기</h3>${code(l.code)}<small>${env(l)}</small><h3>예상 결과</h3><pre class="answer">${esc(l.result)}</pre><h3>실행 순서와 변수 변화</h3><ol>${rows(l.steps.map(t=>'<li>'+esc(t)+'</li>'))}</ol><h3>실수하기 쉬운 부분</h3>${esc(l.mistake)}<h3>비교하며 기억하기</h3>${esc(l.compare)}</article>
 <h2 class="section">강의 확인 문제</h2>${rows(checks.filter(q=>q.relatedLessonId===l.id).map(q=>question(q,state.quiz[q.id]||{},'quiz')))}
 <div class="box"><div class="row">${btn('complete:'+l.id,done(l)?'✓ 완료됨 · 취소':'강의 완료','primary')}${link('bank/'+l.id,'관련 문제 풀기 →')}${fromWrong&&byId[fromWrong]?.relatedLessonId===l.id?btn('retry:'+fromWrong,'오답 재도전','active'):''}</div><p class="muted">${esc(l.sourceRefs[0])}</p></div>${sequence(lessons.map(l=>l.id),l.id,'lesson/')}`
}
function env(q){return 'C# 14 · .NET 10 · using System · 고정 입력 · InvariantCulture'+(q.chapterId==='09'?' · Windows Forms, Drawing 사용 · 명시된 코드만 실행':'')}
function sol(q){return q.type==='M'?(q.answers[0]==='0'?'해당 없음':q.answers[0].split(',').map(id=>q.options.find(o=>o.id===id)?.text).join(' / ')):q.type==='O'?q.outputStatus+(q.answers[0]?'\n'+q.answers[0]:''):q.answers.map((a,i)=>q.answers.length>1?(i+1)+'. '+a:a).join('\n')}
const states=['정상 출력','무출력','컴파일 오류','실행 중 예외'];
function question(q,d,where='practice',order){
 const exam=where==='exam',quiz=where==='quiz',res=where==='result',show=!exam&&(res||d.done),r=grade(q,d),id=q.id,v=d.v||[],l=lessonMap[q.relatedLessonId];
 const a=q.grading==='auto',review=q.needsReview;
 const opts=order?order.map(k=>q.options.find(o=>o.id===k)):q.options;
 const input=q.type==='M'?rows(opts.map((o,i)=>`<label class="option ${show&&q.answers[0].split(',').includes(o.id)?'correct':v[0]===o.id?'picked':''}"><input type="radio" value="${o.id}" name="${id}" data-v="0" ${v[0]===o.id?'checked':''}>${i+1}. ${esc(o.text)}</label>`)):
 q.type==='O'?`<label>실행 상태<select data-status><option value="">미응답</option>${rows(states.map(t=>`<option ${d.status===t?'selected':''}>${t}</option>`))}</select></label><label data-output ${['컴파일 오류','무출력'].includes(d.status)?'hidden':''}>콘솔 출력 · 예외라면 직전까지의 출력<textarea rows="3" data-v="0" spellcheck="false">${esc(v[0])}</textarea></label><small>공백과 빈 줄을 보존하세요. ${q.finalLF?'맨 끝 개행 한 번은 선택입니다.':'끝에 개행을 추가하지 마세요.'}</small>`:
 q.type==='S'?`<label>내 풀이<textarea rows="7" data-v="0">${esc(v[0])}</textarea></label>`:
 rows(q.answers.map((_,i)=>`<label>${i+1}. ${esc(q.labels[i]|| (q.type==='B'?'빈칸 '+(i+1):'답안'))} ${show&&a?(r.parts[i]?'✓ 정답':'✕ 오답'):''}<input data-v="${i}" spellcheck="false" autocomplete="off" value="${esc(v[i])}"></label>`))+'<small>대소문자를 구분합니다. 표시된 범위만 입력하세요. 숫자도 정확한 표기로 입력합니다.</small>';
 return `<article class="box question" id="item-${id}" data-id="${id}" data-where="${where}"><div class="row between"><div class="row">${pill(quiz?'확인 '+(Number(id.at(-1))+1):'CH '+q.chapterId+' · '+kinds[q.type])}${!quiz?'<small>'+id+' · '+q.difficulty+'</small>':''}${!a?pill(review?'검토 제외':'자기채점'):''}</div>${quiz||exam?'':star(id)}</div>
 <h3>${esc(q.prompt)}</h3>${q.context?'<p>'+esc(q.context)+'</p>':''}${(q.type==='T'&&q.id!=='R08-06')||q.type==='S'?q.code?'<pre class="answer wrap">'+esc(q.code)+'</pre>':'':code(q.code)}
 ${q.code&&['B','O'].includes(q.type)?'<small>'+env(q)+'</small>':''}
 <fieldset ${show?'disabled':''}>${input}</fieldset>
 ${exam?'':show?`<div class="feedback ${a&&r.score===1?'good':'bad'}"><b>${review?'검토 제외':!a?(d.score==null?'자기채점 대기':d.score?'자기채점 · 정답':'자기채점 · 복습 필요'):(!written(q,d)?'미응답':r.score===1?'정답':r.score?'부분 정답 '+pct(r.score):'오답')}</b>　<small>${q.answerStatus}</small><pre class="answer wrap">${esc(sol(q))}</pre><p>${esc(q.explanation)}</p>${!quiz?(q.diagnostic?'<p>'+esc(q.diagnostic)+'</p>':'')+'<small>주의　'+esc(q.commonMistakes)+'</small>':v[0]!==q.answers[0]?'<small>선택한 보기와 비교해 보세요. '+esc(l.rule)+'</small>':''}</div>
 <div class="row">${btn('retry:'+id,'다시 풀기')}${q.type==='S'?btn('self:'+id+':1','기준 충족')+btn('self:'+id+':0','복습 필요'):''}</div>`:btn('check:'+id,a?'답안 확인':review?'원문 검토 보기':'모범답안 보기','primary')}
 ${quiz||exam?'':'<p>'+link('lesson/'+l.id,'관련 강의 · '+l.title+' →','more')+'</p><small>'+esc(q.sourceRefs.join(' / '))+'</small>'}</article>`
}
function select(key,label,items){
 return `<select aria-label="${label}" data-filter="${key}"><option value="">${label}</option>${rows(Object.entries(items).map(([k,t])=>`<option value="${k}" ${filters[key]===k?'selected':''}>${esc(t)}</option>`))}</select>`
}
function catalog(k){
 return title(nav[k],k==='wrong'?'다시 맞히면 목록에서 빠지고 과거 시험 결과는 유지됩니다.':k==='original'?'사진 14장 · 인쇄 문항 47개 · 필기는 정답으로 사용하지 않았습니다.':'단원이나 유형을 선택하고 직접 답을 입력하세요.')+
 `<div class="filters"><input type="search" placeholder="문제, 코드, ID 검색" aria-label="문제 검색" value="${esc(filters.search)}" data-filter="search">
 ${select('ch','전체 단원',chapters)}${select('l','전체 개념',Object.fromEntries(lessons.map(l=>[l.id,l.title])))}${select('t','전체 유형',kinds)}${select('d','난이도',{'기초':'기초','보통':'보통','심화':'심화'})}${k==='original'?'':select('o','전체 출처',{original:'원문',generated:'신규'})}${select('s','풀이 상태',{new:'미풀이',done:'풀이 완료',star:'북마크',review:'검토 제외',self:'자기채점',pending:'채점 대기'})}${btn('reset','필터 초기화')}</div><div id="list"></div>`
}
const originals=bank.filter(q=>q.originKind==='original');
function askOriginalReset(){
 const n=originals.filter(q=>own(state.practice,q.id)).length;
 const wrong=originals.filter(q=>state.wrong[q.id]).length;
 if(!n&&!wrong)return toast('원문 문제는 모두 미풀이 상태입니다.');
 dialog.innerHTML=`<h2>원문 풀이 초기화</h2>
 <p><b>${esc(user)}</b> 프로필에서 필터와 관계없이 원문 ${originals.length}문항 전체를 미풀이로 돌립니다.</p>
 <p>작성 중인 답안과 채점·열람 기록 ${n}건이 삭제됩니다. 이 작업은 되돌릴 수 없습니다.</p>
 ${wrong?'<label><input type="checkbox" id="clearOriginalWrong"> 오답노트에서도 원문 '+wrong+'문항 삭제</label>':''}
 <p class="muted">북마크, 강의 진도, 신규 문제 풀이와 시험 기록은 유지됩니다.</p>
 <div class="row between">${btn('close','취소','','autofocus')}${btn('confirm-original','초기화하기','primary')}</div>`;
 dialog.showModal();
}
function resetOriginals(){
 const clearWrong=$('#clearOriginalWrong')?.checked;
 dialog.close();
 if(current()[0]!=='original')return;
 const next=readStore();
 for(const {id} of originals){
  delete next.practice[id];
  if(clearWrong)delete next.wrong[id];
 }
 try{ls.setItem(storageKey(),JSON.stringify(next))}
 catch{return toast('기록을 저장할 수 없어 초기화하지 못했습니다.')}
 state=next;
 if(clearWrong&&byId[fromWrong]?.originKind==='original')fromWrong='';
 filters={};page=0;render(true);
 toast('원문 '+originals.length+'문항을 미풀이로 초기화했습니다.');
}
function showList(){
 const f=filters;
 list=bank.filter(q=>{
 let d=state.practice[q.id];
 return (mode!=='original'||q.originKind==='original')&&(mode!=='wrong'||state.wrong[q.id])&&(!f.ch||q.chapterId===f.ch)&&(!f.t||q.type===f.t)&&(!f.o||q.originKind===f.o)&&(!f.l||q.relatedLessonId===f.l)&&(!f.d||q.difficulty===f.d)&&(!f.s||({new:!d?.done,done:d?.done,star:state.marks[q.id],review:q.needsReview,self:q.type==='S',pending:q.type==='S'&&d?.done&&d.score==null})[f.s])&&(!f.search||[q.prompt,q.id,q.code,lessonMap[q.relatedLessonId].title,...q.sourceRefs,...q.options.map(o=>o.text)].join(' ').toLowerCase().includes(f.search.toLowerCase()))
 }).map(q=>q.id);
 let max=Math.ceil(list.length/15);page=Math.min(page,Math.max(0,max-1));
 $('#list').innerHTML=`<div class="row between section"><b>${list.length}문항</b><div class="row">${mode==='original'?btn('reset-original','원문 풀이 초기화'):''}${list.length?link('q/'+list[0],'첫 문제 풀기 →','btn primary'):''}</div></div><div class="box compact">${rows(list.slice(page*15,page*15+15).map(id=>{
 const q=byId[id],d=state.practice[id];
 return link('q/'+id,`<div><small>${id}　 ${lessonMap[q.relatedLessonId].title} · ${kinds[q.type]} · ${q.difficulty} ${q.needsReview?' · 검토 제외':q.type==='S'?' · 자기채점':''}</small><div>${esc(q.type==='O'&&q.originKind==='generated'?q.code.replace(/class Program \{|static void Main\(\)\{/g,'').trim().slice(0,80):q.prompt)}</div></div>${state.marks[id]?icon('star'):''}${pill(d?.done?d.score==null?'열람':d.score===1?'정답':'복습':written(q,d)?'작성':'미풀이')}`,'entry')}
 ))||'<div class="empty">조건에 맞는 문제가 없습니다.</div>'}</div>${max>1?`<div class="row between">${btn('page:-1','이전','',''+(!page?'disabled':''))}${page+1} / ${max}${btn('page:1','다음','',page+1>=max?'disabled':'')}</div>`:''}`
}
function examMenu(){
 return title(nav.exams,'학습용 기본 설정입니다. 실제 기말고사 구성은 확인되지 않았습니다.')+
 (state.exam?`<div class="callout">${setName(state.exam.set)} 진행 중　${link('exam','이어서 풀기','btn primary')}</div>`:'')+
 `<section class="box"><h2>시험 설정</h2><div class="row">${chKeys.map(ch=>`<label><input type="checkbox" name="scope" checked value="${ch}"> CH ${ch}</label>`).join('')}</div>
 <div class="row"><label>문항 수<input id="qty" type="number" value="50" min="1" max="${automatic.length}"></label><label>시간(분)<input id="minutes" type="number" value="60" min="1" max="600"></label>
 <label><input type="checkbox" id="randQ"> 문제 섞기</label><label><input type="checkbox" checked id="randA"> 선지 섞기</label></div><p>자동채점 ${automatic.length}문항 중 선택합니다. 범위가 좁으면 가능한 수만 출제합니다.</p>${btn('start:random','랜덤 시험 시작','primary')}</section><h2>모의고사</h2><div class="examcards">${[1,2,3].map(i=>btn('start:m'+i,'모의고사 '+i+'회 '+icon('arrow'))).join('')}</div><h2>고정 기말 세트</h2><p class="muted">기본 50문항 기준 1세트와 10세트에 ${500-automatic.length}문항이 겹칩니다. 설정 변경 시 구성이 달라집니다.</p><div class="examcards">${Array.from({length:10},(_,i)=>btn('start:s'+(i+1),'세트 '+(i+1)+icon('arrow'))).join('')}</div>`
}
function start(id){
 if(state.exam)return go('exam');
 let n=$('#qty')?.valueAsNumber??50,m=$('#minutes')?.valueAsNumber??60,scope=Array.from(document.querySelectorAll('[name=scope]:checked'),n=>n.value);
 if(!Number.isInteger(n)||n<1||n>automatic.length||!Number.isInteger(m)||m<1||m>600||($('#qty')&&!scope.length))return toast('범위와 문항 수, 시간(1~600분)을 확인하세요.');
 let ids=selectSet(id,scope,n);
 if(!confirm(setName(id)+' · '+ids.length+'문항 · '+m+'분\n시작하면 화면을 벗어나도 시간이 흐릅니다. 미응답은 0점입니다.'))return;
 state.exam=newExam(id,ids,m,$('#randQ')?.checked,$('#randA')?.checked??true);save();go('exam')
}
function palette(){
 const e=state.exam, n=e.ids.filter(k=>written(byId[k],e.answers[k])).length;
 $('#pal').innerHTML=`<div class="row between"><b>답안 현황</b>${n} / ${e.ids.length}</div>${bar(n,e.ids.length)}<small>흰색 미응답 · 보라 작성 · 주황 검토</small><div class="numbers">${e.ids.map((k,i)=>btn('jump:'+i,i+1,(written(byId[k],e.answers[k])?'filled ':'')+(e.flags[k]?'flag ':'')+(e.pos===i?'here':''),'aria-label="'+(i+1)+'번 '+(e.flags[k]?'검토 ':written(byId[k],e.answers[k])?'작성':'미응답')+'"')).join('')}</div>${btn('submit','시험 제출','primary wide')}`
}
function exam(){
 const e=state.exam;if(!e)return examMenu();
 const i=e.pos,id=e.ids[i];
 return `<div class="row between clock"><h2>${setName(e.set)} · ${i+1}번</h2><b id="timer"></b></div><div class="exam"><div><div class="row between">${btn('flag',e.flags[id]?'검토 해제':'검토 표시',e.flags[id]?'flag':'')}<small>자동 저장 중</small></div>${question(byId[id],e.answers[id]||{},'exam',e.choices[id])}<div class="row between">${btn('jump:'+(i-1),'이전','',!i?'disabled':'')}${i===e.ids.length-1?btn('submit','시험 제출','primary'):btn('jump:'+(i+1),'다음 →','primary')}</div></div><div class="box" id="pal"></div></div>`
}
function submit(auto){
 let e=state.exam;if(!e)return;
 if(!auto&&!confirm('미응답 '+e.ids.filter(id=>!written(byId[id],e.answers[id])).length+'개 · 검토 '+count(e.flags)+'개\n제출 후에는 답안을 바꿀 수 없습니다. 제출할까요?'))return;
 if(readStore().exam?.id!==e.id){state=readStore();return go('history')}
 let h=finish(state);save();if(dialog.open)dialog.close();if(h)go('result/'+h.id)
}
function tick(){
 let e=state.exam;if(!e)return;
 let t=Math.ceil((e.end-Date.now())/1000);
 if(t<=0)return submit(true);
 if($('#timer'))$('#timer').textContent='남은 시간　'+Math.floor(t/60)+':'+String(t%60).padStart(2,'0')
}
function report(h,pos=0){
 if(!h)return historyView();
 const group=(key,titles)=>Object.entries(titles).map(([k,t])=>{
 const qs=h.ids.filter(id=>byId[id][key]===k);
 let score=qs.reduce((n,id)=>n+grade(byId[id],h.answers[id]).score,0);
 return qs.length?`<div>${t} · ${qs.length}문항　<b>${pct(score/qs.length)}</b>${bar(score,qs.length)}</div>`:''}).join('');
 const id=h.ids[pos]||h.ids[0];
 return title(setName(h.set)+'　'+h.score+'점',date(h.ended)+' · 자동채점 · 미응답 '+h.ids.filter(k=>!written(byId[k],h.answers[k])).length+'개')+`<div class="twocol"><div class="box">${group('chapterId',chapters)}</div><div class="box">${group('type',kinds)}</div></div>
 <div class="box"><b>문항별 결과</b>　<small>초록 정답 · 빨강 오답 및 부분 점수</small><div class="numbers">${h.ids.map((k,i)=>link('result/'+h.id+'/'+i,i+1,'btn '+(grade(byId[k],h.answers[k]).score===1?'good':'bad')+(k===id?' here':''))).join('')}</div></div>${question(byId[id],h.answers[id]||{},'result',h.choices[id])}${link('history','전체 기록')}</div>`
}
function historyView(){
 const h=state.history,avg=h.length?(h.reduce((n,x)=>n+x.score,0)/h.length).toFixed(1):'—';
 return title('학습기록',esc(user)+' · 현재 브라우저의 로컬 기록입니다.')+`<div class="box"><h2>시험 ${h.length}회　 평균 ${avg}　 최고 ${h.length?Math.max(...h.map(x=>x.score)):'—'}</h2><p>강의 확인 ${Object.values(state.quiz).filter(d=>d.done).length} / 69　·　자기채점 완료 ${bank.filter(q=>q.type==='S'&&state.practice[q.id]?.score!=null).length} / 3　·　채점 대기 ${bank.filter(q=>q.type==='S'&&state.practice[q.id]?.done&&state.practice[q.id].score==null).length}　·　검토 제외 ${bank.filter(q=>q.needsReview).length}</p>
 <div class="row">${btn('backup','JSON 백업','primary')}${btn('restore','백업 복원')}<input hidden type="file" id="file" accept=".json"></div></div><h2>복습이 필요한 개념</h2><div class="row section">${lessons.map(l=>[l,Object.keys(state.wrong).filter(k=>byId[k].relatedLessonId===l.id).length]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).map(([l,n])=>link('wrong/'+l.id,l.title+' · '+n)).join('')||'복습할 오답이 없습니다.'}</div><h2>지난 시험</h2><div class="box compact">${records(h.length)}</div>`
}
function notes(){
 return title(nav.source,'공식 해답 미제공 · 풀이로 도출한 답입니다. 아래에는 원문 풀이가 포함됩니다.')+`<div class="box">${chKeys.map(k=>'<p>'+esc(DATA.src[k][0])+'　'+DATA.src[k][1]+'장</p>').join('')}<details><summary>연습문제 사진 14장</summary>${DATA.src.photos.map((p,i)=>'<p>'+p+' · '+DATA.pages[i]+'쪽</p>').join('')}</details></div>
 <div class="box"><h2>강의 보충과 정정</h2><p>Ch07 24장　int aa[ ]를 int[] aa로 바로잡습니다. 23장의 aa[50-i]는 i=0에서 50번을 읽습니다. 전반부 50칸만 뒤집으려면 aa[49-i]입니다.</p><p>Ch08 84장　배열을 값 전달하면 참조 값이 복사됩니다. 86장　Next(1,45)는 44까지입니다. 45를 포함하려면 Next(1,46)입니다.</p><p>Ch11 34장　internal과 protected는 허용 대상이 달라 한 줄로 넓이를 비교할 수 없습니다.</p><p>Ch08 심화 11번의 dataTime.Hour는 dateTime.Hour로 통일했습니다. Ch11 심화 13번에서 인용한 506쪽은 제공되지 않았습니다.</p></div><h2>검토 제외 문항</h2>${bank.filter(q=>q.needsReview).map(q=>'<div class="box">'+link('q/'+q.id,q.id+' · '+esc(q.sourceRefs[0]),'more')+'<p>'+esc(q.explanation)+'</p></div>').join('')}`
}
function profile(){
 const users=new Set(['게스트',user,...Object.keys(ls).filter(k=>k.startsWith(KEY+'data:')).map(k=>k.slice((KEY+'data:').length))]);
 dialog.innerHTML=`<div class="row between"><h2>로컬 프로필</h2>${btn('close','닫기')}</div><p>같은 브라우저에서만 기록을 구분합니다.</p><div class="row">${[...users].map((u,i)=>btn('switch',esc(u),u===user?'active':'','data-name="'+esc(u)+'"')).join('')}</div><label>새 닉네임<input id="nick" maxlength="20"></label>${btn('switch','프로필 사용','primary')}`;dialog.showModal()
}
function filterCourses(){
 let n=0;document.querySelectorAll('.unit').forEach(el=>{el.hidden=!JSON.stringify(lessonMap[el.dataset.l]).toLowerCase().includes(lessonFilter.toLowerCase());if(!el.hidden)n++});
 document.querySelectorAll('.course').forEach(el=>el.hidden=!el.querySelector('.unit:not([hidden])'));$('#noLesson').hidden=!!n
}
let prior='';
function render(stay=false){
 document.body.classList.remove('open');document.documentElement.dataset.theme=ls.getItem(KEY+'theme')||'light';
 let [r,k='',p='']=current();r=r||'home';if(!own(nav,r)&&!['lesson','exam','result','q'].includes(r))r='home';
 if(state.exam&&Date.now()>=state.exam.end)return submit(true);
 if(!stay&&r!=='lesson'&&r!=='lessons'&&r!=='summary')lessonFilter='';
 if(['bank','original','wrong'].includes(r)){
  mode=r;
  if(!stay&&!(prior==='q'&&!k)){filters=own(kinds,k)?{t:k}:own(lessonMap,k)?{l:k}:{};page=0}
 }
 layout(r);
 let body;
 if(r==='lessons'||r==='summary')body=course(k,r==='summary');
 else if(r==='lesson'&&own(lessonMap,k))body=lesson(lessonMap[k]);
 else if(['bank','original','wrong'].includes(r))body=catalog(r);
 else if(r==='q'&&own(byId,k)&&!k.startsWith('C')){
  if(!list.includes(k)){list=[k];mode=byId[k].originKind==='original'?'original':'bank'}
  if(state.wrong[k])fromWrong=k;else fromWrong='';
  body=link(mode,'← '+nav[mode],'more')+question(byId[k],state.practice[k]||{})+sequence(list,k,'q/')
 }else if(r==='exams')body=examMenu();
 else if(r==='exam')body=exam();
 else if(r==='result')body=report(state.history.find(h=>h.id===k),Number(p));
 else if(r==='history')body=historyView();
 else if(r==='source')body=notes();
 else body=home();
 prior=r;main.innerHTML=body;
 if($('#list'))showList();if($('#lessonsearch'))filterCourses();
 if($('#pal')){palette();tick()}
 if(!stay){window.scrollTo(0,0);main.focus({preventScroll:true})}
 if(r==='result'&&p)main.querySelector('.question')?.scrollIntoView({block:'start'});
}
function target(where){return where==='exam'?state.exam.answers:where==='quiz'?state.quiz:state.practice}
document.addEventListener('input',ev=>{
 let el=ev.target, key=el.dataset.filter;
 if(key){filters[key]=el.value;page=0;showList();return}
 if(el.id==='lessonsearch'){lessonFilter=el.value;filterCourses();return}
 let art=el.closest('[data-id]');if(!art||art.dataset.where==='result')return;
 let {id,where}=art.dataset;
 if(where==='exam'&&Date.now()>=state.exam.end)return submit(true);
 let obj=target(where),d=obj[id]??={v:[]};d.v??=[];
 if(el.hasAttribute('data-status')){
  d.status=el.value;
  let hide=['무출력','컴파일 오류'].includes(el.value);
  art.querySelector('[data-output]').hidden=hide;if(hide){d.v=[''];art.querySelector('textarea').value=''}
 }else if(el.hasAttribute('data-v')){
  d.v[Number(el.dataset.v)]=el.value;
  if(byId[id].type==='O'&&!d.status&&el.value){d.status='정상 출력';art.querySelector('select').value=d.status}
 }
 save();if(where==='exam')palette()
});
document.addEventListener('change',ev=>{if(ev.target.id==='file'){restore(ev.target.files[0]);ev.target.value=''}});
document.addEventListener('click',ev=>{
 if(ev.target.closest('a'))document.body.classList.remove('open');
 if(ev.target.closest('.skip')){ev.preventDefault();main.focus();return}
 if(ev.target.closest('nav a[href="#bank"],nav a[href="#wrong"],nav a[href="#original"]')){filters={};page=0;if(ev.target.closest('a').hash===location.hash)render(true)}
 const b=ev.target.closest('[data-act]');if(!b)return;
 const [act,k,v]=b.dataset.act.split(':'),q=byId[k],e=state.exam;
 if(e&&Date.now()>=e.end)return submit(true);
 switch(act){
 case 'menu':document.body.classList.toggle('open');return;
 case 'theme':{let t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;ls.setItem(KEY+'theme',t);return}
 case 'profile':profile();return;
 case 'close':dialog.close();return;
 case 'switch':{
 let name=b.dataset.name||$('#nick').value.trim();if(!name)return;
 save();user=name;ls.setItem(KEY+'user',name);state=readStore();save();dialog.close();list=[];fromWrong='';go('home');return}
 case 'backup':backup();return;
 case 'restore':$('#file').click();return;
 case 'wrap':b.closest('.code').querySelector('pre').classList.toggle('wrap');return;
 case 'page':page+=Number(k);showList();window.scrollTo(0,0);return;
 case 'reset':filters={};page=0;render(true);return;
 case 'reset-original':return askOriginalReset();
 case 'confirm-original':return resetOriginals();
 case 'star':state.marks[k]=!state.marks[k];break;
 case 'complete':state.completed[k]=!state.completed[k];toast(state.completed[k]?'강의를 완료했습니다.':'완료 표시를 취소했습니다.');break;
 case 'check':{
 const quiz=k.startsWith('C'),d=(quiz?state.quiz:state.practice)[k]||{};
 if(!written(q,d)&&!q.needsReview)return toast('먼저 답안을 입력하세요.');
 const r=grade(q,d).score;
 if(quiz)state.quiz[k]={...d,done:true,score:r};else record(state,q,d,r);
 break}
 case 'retry':{
 let quiz=k.startsWith('C');delete (quiz?state.quiz:state.practice)[k];save();
 if(!quiz&&current()[0]!=='q')return go('q/'+k);
 break}
 case 'self':record(state,q,state.practice[k],Number(v));break;
 case 'start':return start(k);
 case 'jump':e.pos=Number(k);save();render();return;
 case 'flag':e.flags[e.ids[e.pos]]=!e.flags[e.ids[e.pos]];break;
 case 'submit':return submit(false)
 }
 save();render(true)
 if(act==='check')document.getElementById('item-'+k)?.querySelector('.feedback')?.scrollIntoView({block:'nearest'});
 if(act==='retry')document.getElementById('item-'+k)?.querySelector('fieldset input,fieldset select,fieldset textarea')?.focus()
});
window.addEventListener('hashchange',()=>render());
window.addEventListener('storage',e=>{if(e.key===storageKey()){state=readStore();render(true)}});
window.addEventListener('pageshow',()=>{state=readStore();render(true)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.body.classList.remove('open')});
setInterval(tick,1000);render();
