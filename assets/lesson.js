// one engine for every episode page; the commands come from data.js
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const C=CMDS.map(c=>({c:c[0],q:c[1],o:c[2],m:c[3],cwd:c[4]}));
$('#cmds').innerHTML=C.map((x,i)=>`<article class="cmd"><div class="q"><b>${i+1}</b><h3>${esc(x.q)}</h3></div><div class="term"><div class="bar"><span>Terminal</span><button data-i="${i}">Copy</button></div><pre><span class="u">$</span> ${esc(x.c)}${x.o?'\n'+esc(x.o):''}</pre></div><p>${esc(x.m)}</p></article>`).join('');
$$('#cmds button').forEach(b=>b.onclick=()=>copy(C[b.dataset.i].c,b));
$('#tab').innerHTML=C.map(x=>`<tr><td>${esc(x.q)}</td><td><code>${esc(x.c)}</code></td></tr>`).join('');
$('#all').onclick=e=>copy(C.map(x=>`${x.c}   # ${x.q}`).join('\n'),e.target);
const log=$('#log'),inp=$('#inp');let done=new Set,hist=[],hi=0,cwd='~';
const say=(s,cls)=>{const d=document.createElement('div');d.textContent=s;if(cls)d.className=cls;log.append(d);log.scrollTop=log.scrollHeight};
const prompt=()=>`<span class="u">devil@linux</span>:<span class="p">${cwd}</span>$ `;
function draw(){const n=done.size;$('#goal').innerHTML=C.map(x=>`<li class="${done.has(x.c)?'d':''}"><span>${esc(x.c)}</span><span>${done.has(x.c)?'done':''}</span></li>`).join('');
 $('#msg').textContent=n===C.length?`${n} of ${n}. Horns earned!`:`${n} of ${C.length} done`;$('#play').classList.toggle('won',n===C.length);const nx=C.find(x=>!done.has(x.c));inp.placeholder=nx?nx.c:'help';$('.in > span').innerHTML=prompt()}
function run(raw){const s=raw.trim().replace(/\s+/g,' ');const l=document.createElement('div');l.innerHTML=prompt();l.append(raw);log.append(l);if(!s)return;hist.push(raw);hi=hist.length;
 const x=C.find(x=>x.c===s);if(x){if(x.cwd)cwd=x.cwd;if(s==='clear')log.textContent='';else if(x.o)say(x.o);const w=done.size;done.add(s);draw();if(w<C.length&&done.size===C.length)say('All commands done. Horns earned!','u');log.scrollTop=log.scrollHeight;return}
 if(s==='clear'){log.textContent='';return}if(s==='help')return say('Try these:\n'+C.map(x=>x.c).join('\n'));
 const low=C.find(x=>x.c.toLowerCase()===s.toLowerCase());say(low?'Linux cares about capital letters: type '+low.c:'This practice terminal only knows this episode’s commands. Type help to see them.')}
$('#form').onsubmit=e=>{e.preventDefault();run(inp.value);inp.value='';log.scrollTop=log.scrollHeight};
inp.onkeydown=e=>{if(e.key==='ArrowUp'&&hi>0){inp.value=hist[--hi];e.preventDefault()}if(e.key==='ArrowDown'){hi=Math.min(hist.length,hi+1);inp.value=hist[hi]||''}};
$('.play .term').onclick=e=>{if(e.target.tagName!=='BUTTON'&&!String(getSelection()))inp.focus({preventScroll:true})};
const start=()=>{done.clear();log.textContent='';cwd='~';draw();say('Type help to see the commands.')};$('#reset').onclick=start;start();
