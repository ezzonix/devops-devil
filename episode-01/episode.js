const pad=n=>String(n).padStart(2,'0');
function now(){const d=new Date(),h=d.getHours();let z='';try{z=new Intl.DateTimeFormat('en-IN',{timeZoneName:'short'}).formatToParts(d).find(p=>p.type==='timeZoneName').value}catch(e){}return`${d.toLocaleDateString('en-US',{weekday:'short'})} ${d.toLocaleDateString('en-US',{month:'short'})} ${String(d.getDate()).padStart(2,' ')} ${pad(h%12||12)}:${pad(d.getMinutes())}:${pad(d.getSeconds())} ${h<12?'AM':'PM'} ${z} ${d.getFullYear()}`}
const KERNEL='Linux day01 6.8.0-51-generic #52-Ubuntu SMP PREEMPT_DYNAMIC Thu Dec  5 13:09:44 UTC 2024 x86_64 x86_64 x86_64 GNU/Linux';
const C=[
 ['whoami','Who am I?','devil','Prints the user you are logged in as.','Check it before you change anything. Are you a normal user or root?','The user you are logged in as'],
 ['pwd','Where am I?','/home/devil','Print working directory: the folder you are in right now.','Lost in a server? Start here.','The folder you are in'],
 ['ls -a','What is in here?','.  ..  .bashrc  .env  app.py  docs','Lists everything. <strong>-a means all</strong>, so you also see hidden files. Their names start with a dot.','Your .env file is missing? It is probably just hidden.','All files, even the hidden ones'],
 ['hostname','Which machine is this?','day01','Prints the name of the machine.','With many servers open, check you are on the right one.','The name of the machine'],
 ['date','What time is it here?','Fri Jan  1 10:00:00 AM IST 2027','Prints the date, time and time zone of the machine.','Servers often run in UTC. Know it before you read logs.','Date, time and time zone'],
 ['uname -a','What is it running?',KERNEL,'Prints system information: the name Linux, the kernel version (6.8.0) and the processor type (x86_64).','Needed when you pick the right download for a server.','Linux kernel and processor type']];
$('#cmds').innerHTML=C.map((c,i)=>`<article class="cmd"><div class="q"><b>${i+1}</b><h3>${c[1]}</h3></div><div class="term"><div class="bar"><span>Terminal</span><button data-copy="${c[0]}" aria-label="Copy ${c[0]}">Copy</button></div><pre><span class="u">$</span> ${c[0]}\n${c[2]}</pre></div><p>${c[3]}</p><p class="when">${c[4]}</p></article>`).join('');
$$('#cmds [data-copy]').forEach(b=>b.onclick=()=>copy(b.dataset.copy,b));
$('#tab').innerHTML=C.map(c=>`<tr><td>${c[1]}</td><td><code>${c[0]}</code></td><td>${c[5]}</td></tr>`).join('');
$('#all').onclick=e=>copy(C.map(c=>`${c[0].padEnd(10)} # ${c[1]}`).join('\n'),e.target);
// practice terminal
const log=$('#log'),inp=$('#inp');let done=new Set,hist=[],hi=0;
const say=(s,cls)=>{const d=document.createElement('div');d.textContent=s;if(cls)d.className=cls;log.append(d);log.scrollTop=log.scrollHeight};
function draw(){$('#goal').innerHTML=C.map(c=>`<li class="${done.has(c[0])?'d':''}"><span>${c[0]}</span><span>${done.has(c[0])?'done':''}</span></li>`).join('');const n=done.size;$('#msg').textContent=n===6?'6 of 6. Horns earned!':`${n} of 6 done`;$('#play').classList.toggle('won',n===6);const nx=C.find(c=>!done.has(c[0]));inp.placeholder=nx?nx[0]:'help'}
function run(raw){const s=raw.trim().replace(/\s+/g,' ');const l=document.createElement('div');l.innerHTML='<span class="u">devil@day01</span>:<span class="p">~</span>$ ';l.append(raw);log.append(l);if(!s)return;hist.push(raw);hi=hist.length;
 const c=C.find(c=>c[0]===s);if(c){say(s==='date'?now():c[2]);const w=done.size;done.add(s);draw();if(w===5&&done.size===6)say('You know 6 Linux commands now. See you in Episode 2.','u');log.scrollTop=log.scrollHeight;return}
 if(s==='clear'){log.textContent='';return}if(s==='ls')return say('app.py  docs');if(s==='uname')return say('Linux');if(s==='help')return say('Try: '+C.map(c=>c[0]).join(', ')+', clear');
 const low=C.find(c=>c[0]===s.toLowerCase());say(`${s.split(' ')[0]}: command not found`);if(low)say('Hint: Linux cares about capital letters. Type it in small letters.');else if(s==='who am i')say('Hint: whoami is one word.');else if(/^(ls|uname) ?[-–—]?a$/.test(s))say(`Hint: add a space and a dash: ${s.startsWith('ls')?'ls -a':'uname -a'}`)}
$('#form').onsubmit=e=>{e.preventDefault();run(inp.value);inp.value='';log.scrollTop=log.scrollHeight};
inp.onkeydown=e=>{if(e.key==='ArrowUp'&&hi>0){inp.value=hist[--hi];e.preventDefault()}if(e.key==='ArrowDown'){hi=Math.min(hist.length,hi+1);inp.value=hist[hi]||''}};
$('.play .term').onclick=e=>{if(e.target.tagName!=='BUTTON'&&!String(getSelection()))inp.focus({preventScroll:true})};
$('#reset').onclick=()=>{done.clear();log.textContent='';draw();say('Type whoami and press Enter.')};draw();say('Type whoami and press Enter.');
