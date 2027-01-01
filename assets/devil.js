// The whole series lives here. New episode: add its folder, then set live:true and cmds here.
// The map, the all-Linux sheet and the back/next buttons update by themselves.
const SERIES=[
 {n:1,t:'First 6 commands',d:'whoami, pwd, ls -a, hostname, date, uname -a',live:true,cmds:[['whoami','The user you are logged in as'],['pwd','The folder you are in'],['ls -a','All files, even the hidden ones'],['hostname','The name of the machine'],['date','Date, time and time zone'],['uname -a','Linux kernel and processor type']]},
 {n:2,t:'Folder map',d:'/etc, /var/log, /home, /bin, /tmp and paths',live:true,cmds:[["cd /etc", "Where are the settings?"], ["ls /var/log", "Where are the logs?"], ["cd /home", "Where are users’ files?"], ["ls /bin", "Where are the basic commands?"], ["cd /tmp", "Where does scratch data go?"], ["cd ..", "How do I go one step back?"], ["cd ~", "How do I get home?"], ["cd ./docs", "What is a relative path?"], ["history", "What did I type before?"], ["clear", "Too much on screen?"]]},
 {n:3,t:'File commands',d:'Create, copy, move, read and delete files',live:true,cmds:[["mkdir -p app/logs", "How do I make folders inside folders?"], ["touch env.txt", "How do I make an empty file?"], ["nano env.txt", "How do I edit it?"], ["cp -r app backup", "How do I copy a folder?"], ["mv env.txt config.txt", "How do I rename or move?"], ["cat config.txt", "What is in this file?"], ["less .bashrc", "How do I read a long file?"], ["pwd", "Before deleting: where am I?"], ["ls backup", "Before deleting: what is inside?"], ["rm -r backup", "How do I delete a folder?"]]},
 {n:4,t:'Logs and pipes',d:'Find the one error in a giant log'},
 {n:5,t:'Permissions',d:'Users, groups, chmod, chown and 777'},
 {n:6,t:'Packages and PATH',d:'Install tools, fix "command not found"'},
 {n:7,t:'Processes and services',d:'Find what eats the CPU, restart a service'},
 {n:8,t:'IP and ports',d:'See what is listening and test it'},
 {n:9,t:'SSH keys',d:'Log in to a far away server, safely'},
 {n:10,t:'Go public',d:'Domain, firewall and reverse proxy'},
 {n:11,t:'Disk and logs',d:'Full disk, hidden files and live errors'},
 {n:12,t:'Bash and cron',d:'A script that restarts your server, every 5 minutes'},
 {n:13,t:'Deploy an app',d:'Mini project: app, Nginx, firewall and auto restart'}];
// Leave a link empty and its box stays hidden.
const LINKS=[
 ['TechBabe Codes','Instagram','https://www.instagram.com/techbabecodes','ig'],
 ['TechBabe Talks','Instagram','https://www.instagram.com/techbabetalks','ig'],
 ['TechBabe Codes','YouTube','https://www.youtube.com/@techbabecodes','yt'],
 ['LinkedIn','Let\'s connect','https://www.linkedin.com/in/chandsi/','in']];
const ICON={ig:'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2.2A2.8 2.8 0 0 0 4.2 7v10A2.8 2.8 0 0 0 7 19.800h10a2.800 2.800 0 0 0 2.800-2.800V7A2.800 2.800 0 0 0 17 4.200H7ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2.200a2.800 2.800 0 1 0 0 5.600 2.800 2.800 0 0 0 0-5.600ZM17.300 5.500a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 0 1 0-2.400Z',yt:'M23 7.200a3 3 0 0 0-2.100-2.100C19 4.600 12 4.600 12 4.600s-7 0-8.900.5A3 3 0 0 0 1 7.200 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.800a3 3 0 0 0 2.100 2.100c1.900.5 8.900.5 8.900.5s7 0 8.900-.5a3 3 0 0 0 2.100-2.100 31 31 0 0 0 .5-4.800 31 31 0 0 0-.5-4.800ZM9.700 15.300V8.700l5.800 3.300-5.800 3.300Z',in:'M4.900 3.500a2.200 2.200 0 1 1 0 4.400 2.200 2.200 0 0 1 0-4.400ZM3 9.500h3.800V21H3V9.500Zm6.200 0h3.600v1.600c.6-1 1.900-1.900 3.700-1.900 3.800 0 4.500 2.500 4.500 5.700V21h-3.800v-5.400c0-1.300 0-2.900-1.800-2.900s-2.100 1.400-2.100 2.800V21H9.200V9.500Z'};
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],root=document.body.dataset.root||'.',here=+document.body.dataset.ep||0;
if($('#flow'))$('#flow').innerHTML=SERIES.map(e=>{const h=e.n===here,a=e.live&&!h;return`<li class="${e.live?'live':''} ${h?'here':''}"><span class="n">${e.n}</span><div class="c"><span class="tag">${h?'you are here':e.live?'open':'soon'}</span><h3>${a?`<a href="${root}/episode-${String(e.n).padStart(2,'0')}/">${e.t}</a>`:e.t}</h3><p>${e.d}</p></div></li>`}).join('');
if($('#soc')){const L=LINKS.filter(l=>l[2]);$('#soc').innerHTML=L.map(l=>`<a href="${l[2]}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${ICON[l[3]]}"/></svg>${l[0]}<small>${l[1]}</small></a>`).join('');$('#soc').style.setProperty('grid-template-columns',innerWidth>760?`repeat(${L.length},1fr)`:'')}
async function copy(t,b){let ok=true;try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();ok=document.execCommand('copy');a.remove()}const o=b.textContent;b.textContent=ok?'Copied':'Press and hold to copy';b.classList.add('ok');setTimeout(()=>{b.textContent=o;b.classList.remove('ok')},1400)}
$$('[data-copy]').forEach(b=>b.onclick=()=>copy(b.dataset.copy,b));
$$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button').forEach(x=>x.setAttribute('aria-selected',x===b));$$('.pane').forEach(p=>p.hidden=p.id!==b.dataset.p)});
if($('.tabs')){const u=navigator.userAgent,k=/Macintosh/.test(u)?'mac':/Linux|X11/.test(u)&&!/Android/.test(u)?'lin':'win';$(`[data-p=${k}]`).click()}
$$('[data-print]').forEach(b=>b.onclick=()=>print());
if(here){const l=document.createElement('link');l.rel='stylesheet';l.href=`${root}/assets/sheet.css`;document.head.append(l)}
// short explanation of every topic: each episode folder has a topics.js that calls topics([...])
function topics(T){const s=document.createElement('section');s.id='topics';s.innerHTML=`<div class="w"><h2>In short</h2><div class="tps">${T.map(t=>`<div><h3>${t[0]}</h3><p>${t[1]}</p></div>`).join('')}</div></div>`;$('main').prepend(s);
 const n=$('.sheet .note');if(n)n.insertAdjacentHTML('afterend',`<div class="why">${T.map(t=>`<p><b>${t[0]}</b> ${t[1]}</p>`).join('')}</div>`)}
if(here){const s=document.createElement('script');s.src='topics.js';document.body.append(s)}
const page=e=>`${root}/episode-${String(e.n).padStart(2,'0')}/`;
// bottom of every episode page: previous, all of Linux, next
if(here){const step=(n,back)=>{const e=SERIES[n-1];if(!e)return'';const t=back?`\u2190 Episode ${n}`:`Episode ${n} \u2192`;return e.live?`<a class="btn o" href="${page(e)}">${t}</a>`:`<span class="btn o soon">${t} soon</span>`};
 const s=document.createElement('section');s.innerHTML=`<div class="w"><nav class="row step" aria-label="Episodes">${step(here-1,true)}<a class="btn" href="${root}/linux/">All Linux cheat sheet</a>${step(here+1)}</nav></div>`;$('main').append(s)}
// linux/ : one closed line per episode, tap to open
if($('#all-linux')){$('#all-linux').innerHTML=SERIES.map(e=>e.live?`<details ${e.n===1?'open':''}><summary><b>Episode ${e.n}</b><span>${e.t}</span></summary><table><tbody>${e.cmds.map(c=>`<tr><td><code>${c[0]}</code></td><td>${c[1]}</td></tr>`).join('')}</tbody></table><div class="row"><button class="btn o" data-ep-copy="${e.n}">Copy</button><a class="btn" href="${page(e)}">Open Episode ${e.n}</a></div></details>`:`<div class="off"><b>Episode ${e.n}</b><span>${e.t}</span><i>soon</i></div>`).join('');
 $$('[data-ep-copy]').forEach(b=>b.onclick=()=>copy(SERIES[b.dataset.epCopy-1].cmds.map(c=>`${c[0].padEnd(10)} # ${c[1]}`).join('\n'),b));
 addEventListener('beforeprint',()=>$$('details').forEach(d=>d.open=true))}
