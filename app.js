'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const stills=new Set(['orbita.jpg','market.png','strategies.png','dashboard.png','studio.png','threads.jpg','synbio.webp','habitat.webp','aestpulse.png','clinic.png']);
const stem=file=>file.replace(/\.[^.]+$/,'');
const asset=file=>window.portfolioAssets?.[file]||'assets/'+(stills.has(file)?'details/'+stem(file)+'.webp':file);
const thumbnail=file=>window.portfolioAssets?.[file]||'assets/thumbs/'+stem(file)+'.webp';
let releaseMotion=()=>{};
const bar=$('#topbar'), nav=$('#navigation'), menu=$('#menuButton');
function setMenu(state=false){
 bar.classList.toggle('expanded',state);
 menu.setAttribute('aria-expanded',String(state));
 menu.setAttribute('aria-label',state?'关闭导航':'打开导航');
 menu.innerHTML=icon(state?'close':'menu');
}
menu.onclick=()=>setMenu(!bar.classList.contains('expanded'));
document.addEventListener('keydown',e=>{if(e.key==='Escape') setMenu()});
document.addEventListener('click',e=>{if(!e.composedPath().includes(menu)&&bar.classList.contains('expanded')) setMenu()});
const sections=$$('main>section'),links=$$('#navigation a');
function scrollState(){
 bar.classList.toggle('solid',scrollY>30);
 let visible=sections.filter(s=>s.getBoundingClientRect().top<=Math.min(innerHeight*.4,200)).pop()||sections[0];
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-18)visible=sections[sections.length-1];
 links.forEach(a=>{
  if(a.hash==='#'+visible.id)a.setAttribute('aria-current','location');
  else a.removeAttribute('aria-current');
 });
}
addEventListener('scroll',scrollState,{passive:true});
addEventListener('resize',scrollState);
const clock=new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
function tick(){$('#time').textContent=clock.format(Date.now())}
tick();setInterval(tick,1000);
function openDialog(id){
 const d=$('#'+id), current=$('dialog[open]');
 if(current)current.close();
 setMenu(); d.showModal();d.scrollTop=0;
}
let toastTimer;
function toast(message){
 const t=$('#toast');($('dialog[open]')||document.body).append(t);
 t.textContent=message;t.classList.add('on');clearTimeout(toastTimer);
 toastTimer=setTimeout(()=>t.classList.remove('on'),2350);
}
$$('dialog').forEach(d=>{
 d.querySelector('.dismiss').onclick=()=>d.close();
 d.addEventListener('click',e=>{
  const b=d.getBoundingClientRect();
  if(e.target===d&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)) d.close();
 });
 d.addEventListener('close',()=>{
  if(d.id==='project')releaseMotion();
  d.querySelectorAll('video').forEach(v=>v.pause());
  if(d.contains($('#toast')))$('#toast').classList.remove('on')
 });
});
$$('[data-open]').forEach(b=>b.onclick=()=>openDialog(b.dataset.open));
$$('[data-copy]').forEach(b=>b.onclick=async()=>{
 try{await navigator.clipboard.writeText(b.dataset.copy)}
 catch{
  const el=document.createElement('textarea');
  el.value=b.dataset.copy;el.style.cssText='position:fixed;opacity:0;inset:0';
  ($('dialog[open]')||document.body).append(el);el.select();
  const ok=document.execCommand('copy');el.remove();
  if(!ok){toast('请长按联系方式复制');return}
 }
 toast(b.dataset.copy.includes('@')?'已复制邮箱':'已复制手机号')
});
function card(p){
 let visual;
 if(p.id==='story')visual='<img alt="" decoding="async" data-src="'+(window.portfolioAssets?.['creative-workflow.svg']||'assets/creative-workflow.svg')+'">';
 else if(p.id==='vecto')visual='<span class="phones">'+['dashboard.png','studio.png','threads.jpg'].map(f=>'<img alt="" decoding="async" data-src="'+thumbnail(f)+'">').join('')+'</span>';
 else visual='<img alt="" decoding="async" data-src="'+thumbnail(p.photo)+'">';
 return '<button class="project" data-project="'+p.id+'" aria-haspopup="dialog"><span class="preview '+p.id+'">'+visual+'</span><span class="project-name"><strong>'+p.name+'</strong>'+icon('plus')+'</span><span class="project-desc">'+p.tagline+'</span></button>';
}
const list=$('#project-list');
list.innerHTML=projects.map(card).join('');
// Keep project cards in the layout, and request their images only near the viewport.
const previews=$$('.preview img[data-src], .bio img[data-src]');
function loadPreview(img){img.src=img.dataset.src;delete img.dataset.src}
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){loadPreview(entry.target);observer.unobserve(entry.target)}});
 },{rootMargin:'180px 0px'});
 previews.forEach(img=>observer.observe(img));
}else previews.forEach(loadPreview);
// Warm animated project media when there is clear intent to view it.
const motionFiles=new Map();
function motionFile(file,priority='low'){
 if(location.protocol==='file:'||!window.fetch)return Promise.resolve(null);
 let entry=motionFiles.get(file);
 if(!entry){
  entry={ready:false};
  entry.promise=fetch(asset(file),{priority}).then(response=>response.ok?response.blob():null)
   .catch(()=>null).then(blob=>{
    entry.ready=!!blob;
    if(!blob&&motionFiles.get(file)===entry)motionFiles.delete(file);
    return blob
   });
  motionFiles.set(file,entry)
 }
 return entry.promise
}
function canWarmMotion(){
 const connection=navigator.connection;
 return !matchMedia('(prefers-reduced-motion: reduce)').matches && !connection?.saveData &&
  !['slow-2g','2g'].includes(connection?.effectiveType)
}
function warmProject(id){
 const project=projects.find(p=>p.id===id);
 if(location.protocol!=='file:'&&canWarmMotion()&&project?.motion?.[0]?.kind==='animated')motionFile(project.gallery[0][0]);
}
$$('.project').forEach(card=>{
 let hoverTimer;
 const warm=()=>warmProject(card.dataset.project);
 card.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hoverTimer=setTimeout(warm,160)});
 card.addEventListener('pointerleave',()=>clearTimeout(hoverTimer));
 card.addEventListener('focusin',warm);
 card.addEventListener('pointerdown',warm,{passive:true});
});
// Start the small CRM download as visitors approach or choose the work section.
$$('a[href="#work"]').forEach(link=>link.addEventListener('click',()=>warmProject('clinic')));
const workSection=$('#work');
if(workSection&&'IntersectionObserver' in window){
 const nearWork=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){warmProject('clinic');nearWork.unobserve(entry.target)}});
 },{threshold:0.01});
 nearWork.observe(workSection);
}
// After the home page loads, warm project media in small background batches.
const preparedImages=new Map();
function warmStill(url){
 if(preparedImages.has(url))return preparedImages.get(url).done;
 const image=new Image();
 image.decoding='async';image.fetchPriority='low';
 const done=new Promise(resolve=>{
  image.onload=()=>{image.decode().catch(()=>{}).finally(resolve)};
  image.onerror=()=>{preparedImages.delete(url);resolve()};
 });
 preparedImages.set(url,{image,done});image.src=url;
 return done;
}
function scheduleProjectMedia(){
 if(location.protocol==='file:')return;
 const connection=navigator.connection;
 if(connection?.saveData||['slow-2g','2g'].includes(connection?.effectiveType))return;
 const stillUrls=new Set(),animated=new Set();
 $$('.preview img').forEach(img=>{const url=img.dataset.src||img.getAttribute('src');if(url)stillUrls.add(url)});
 projects.forEach(project=>{
  (project.gallery||[]).forEach(([file],i)=>{
   const motion=project.motion?.[i];
   if(motion?.kind==='animated'){
    stillUrls.add(asset(motion.poster));
    if(canWarmMotion())animated.add(file);
   }else if(motion?.kind==='video'){
    if(motion.poster)stillUrls.add(asset(motion.poster));
   }else stillUrls.add(asset(file));
  });
 });
 const jobs=[...stillUrls].map(url=>()=>warmStill(url));
 [...animated].forEach(file=>jobs.push(()=>motionFile(file)));
 let active=0;
 const idle=fn=>window.requestIdleCallback?requestIdleCallback(fn,{timeout:1500}):setTimeout(fn,100);
 const pump=()=>{
  if(document.hidden){document.addEventListener('visibilitychange',()=>{if(!document.hidden)idle(pump)},{once:true});return}
  while(active<2&&jobs.length){
   const job=jobs.shift();active++;
   Promise.resolve().then(job).catch(()=>{}).finally(()=>{
    active--;if(jobs.length)idle(pump);
   });
  }
 };
 if(jobs.length)idle(pump);
}
if(document.readyState==='complete')scheduleProjectMedia();
else addEventListener('load',scheduleProjectMedia,{once:true});
list.onclick=e=>{const b=e.target.closest('[data-project]');if(b)showProject(b.dataset.project)};
$$('.filter button').forEach(b=>b.onclick=()=>{
 const tag=b.dataset.tag;
 $$('.filter button').forEach(x=>x.setAttribute('aria-pressed',String(b===x)));
 list.classList.toggle('filtered',tag!=='all');
 [...list.children].forEach((child,i)=>child.hidden=tag!=='all'&&!projects[i].tags.includes(tag));
});
function renderStory(){
 const steps=[
 ['姐姐交出钥匙','弟弟','姐姐习惯性地摸了摸包，想起早晨那次交接，转身拨通了弟弟的电话。'],
 ['姐姐留着钥匙','姐姐','姐姐从包里摸出钥匙，拧开门锁，顺手按亮了玄关的灯。'],
 ['弟弟归还钥匙','姐姐','姐姐拿出午后弟弟还给她的钥匙，打开了家门。']
 ];
 $('.case-visual').innerHTML='<div class="scene"><span class="scene-caption">剧情记忆 · 交互示例</span><p>姐弟俩只有一把家门钥匙。早晨，钥匙在姐姐手中。选择接下来发生的事件。</p><div class="scenario">'+steps.map(([title])=>'<button>'+title+'</button>').join('')+'</div><div class="result"><b></b><p class="typed" aria-hidden="true"></p></div><div class="story-announcement" role="status" aria-live="polite" aria-atomic="true"></div><small>示例按预设剧情切换，演示状态如何约束下一场续写。</small></div>';
 const scene=$('.scene'), output=scene.querySelector('.typed'), status=scene.querySelector('.story-announcement');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let frame=0;
 const update=i=>{
  cancelAnimationFrame(frame);
  $$('.scenario button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  const heading='当前持有人 · '+steps[i][1], text='傍晚，姐姐独自回到家门前。'+steps[i][2];
  scene.querySelector('.result b').textContent=heading;
  status.textContent=heading+'。'+text;
  output.textContent='';output.classList.remove('typing');
  if(reduced.matches){output.textContent=text;return}
  const chars=Array.from(text), start=performance.now();
  output.classList.add('typing');output.textContent=chars[0];
  const draw=now=>{
   if(!scene.isConnected||!$('#project').open)return;
   const count=reduced.matches?chars.length:Math.min(chars.length,1+Math.floor((now-start)/32));
   output.textContent=chars.slice(0,count).join('');
   if(count<chars.length)frame=requestAnimationFrame(draw);
   else output.classList.remove('typing');
  };
  frame=requestAnimationFrame(draw);
 };
 $$('.scenario button').forEach((b,i)=>b.onclick=()=>update(i));update(0);
}
function gallery(p){
 const narrow=p.id==='vecto';
 const alt=i=>p.name+' · '+p.gallery[i][1];
 $('.case-visual').innerHTML='<div class="gallery '+(narrow?'portrait':'')+'"><figure class="screen"></figure></div><div class="media-note"></div><div class="gallery-tabs" role="group" aria-label="切换项目画面">'+p.gallery.map(([,t])=>'<button>'+t+'</button>').join('')+'</div>';
 const select=i=>{
  releaseMotion();releaseMotion=()=>{};
  const screen=$('.gallery .screen'),[file]=p.gallery[i],motion=p.motion?.[i],note=$('.media-note');
  screen.querySelectorAll('video').forEach(v=>v.pause());
  screen.replaceChildren();note.replaceChildren();note.hidden=!motion;
  screen.classList.toggle('marked',file==='threads.jpg');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(motion?.kind==='video'){
   const video=document.createElement('video');
   video.controls=true;video.muted=true;video.loop=true;video.playsInline=true;video.preload='metadata';
   video.poster=asset(motion.poster);video.setAttribute('aria-label',alt(i));
   video.src=asset(file);screen.append(video);
   if(!reduced)video.play().catch(()=>{});
  }else{
   const picture=document.createElement('img');picture.alt=alt(i);
   picture.src=asset(motion?.kind==='animated'?motion.poster:file);
   screen.append(picture);
   if(motion?.kind==='animated'){
    let playing=!reduced,attempt=0,objectUrl=null;
    const stop=()=>{
     attempt++;
     if(objectUrl){URL.revokeObjectURL(objectUrl);objectUrl=null}
    };
    releaseMotion=()=>{playing=false;stop()};
    const play=()=>{
     const current=++attempt;
     motionFile(file,'high').then(blob=>{
      if(!playing||current!==attempt||!screen.contains(picture))return;
      const animation=new Image();animation.alt=alt(i);animation.decoding='async';
      animation.onload=()=>{if(playing&&current===attempt&&screen.contains(picture))screen.replaceChildren(animation)};
      animation.onerror=()=>{if(current===attempt&&screen.contains(picture)){playing=false;stop();update()}};
      // A fresh object URL starts the animation at its first frame on every opening.
      animation.src=blob?(objectUrl=URL.createObjectURL(blob)):asset(file)
     })
    };
    const toggle=document.createElement('button');
    const update=()=>{toggle.textContent=playing?'暂停动画':'播放动画';toggle.setAttribute('aria-pressed',String(playing))};
    toggle.onclick=()=>{playing=!playing;if(playing)play();else{stop();screen.replaceChildren(picture)}update()};
    update();note.append(toggle);
    if(playing)play()
   }
  }
  if(motion){const credit=document.createElement('span');credit.textContent=motion.credit;note.prepend(credit)}
  $$('.gallery-tabs button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 };
 $$('.gallery-tabs button').forEach((b,i)=>b.onclick=()=>select(i));
 select(0);
}
function showProject(id){
 const p=projects.find(x=>x.id===id);
 if(!p)return;
 releaseMotion();releaseMotion=()=>{};
 $$('#detail video').forEach(v=>v.pause());
 const cta=p.url?'<a class="btn primary" target="_blank" rel="noopener noreferrer" href="'+p.url+'">'+icon('external')+'访问项目</a>':'<a class="btn primary" href="'+asset('narrative.pdf')+'" download="Agent驱动自动化创作平台-叙事世界模型案例.pdf">'+icon('download')+'下载案例 PDF</a>';
 const source=p.sourceUrl?'<a class="btn secondary" target="_blank" rel="noopener noreferrer" href="'+p.sourceUrl+'">'+icon('external')+'查看 GitHub 仓库</a>':'';
 $('#detail').innerHTML='<p class="over">'+p.kicker+'</p><h2 id="project-title">'+p.name+'</h2><p class="case-sub">'+p.type+'</p><div class="case-intro">'+p.intro+'</div><div class="case-visual"></div><div class="detail-body">'+p.body.map(([h,d])=>'<h3>'+h+'</h3><p>'+d+'</p>').join('')+'</div><div class="actions">'+cta+source+'<button class="btn secondary" id="next-project">下一个项目</button></div>';
 if(p.id==='story')renderStory();else gallery(p);
 $('#next-project').onclick=()=>showProject(projects[(projects.indexOf(p)+1)%projects.length].id);
 const d=$('#project');
 if(!d.open)openDialog('project');
 else{d.scrollTop=0;d.querySelector('.dismiss').focus({preventScroll:true})}
}
function suggestions(matches){
 $('#suggestions').replaceChildren();
 for(const item of matches){
  const b=document.createElement('button'); b.textContent=item.q;
  b.onclick=()=>{ $('#search-form input').value='';reply(item) };
  $('#suggestions').append(b)
 }
}
function reply(item){
 const box=$('#answer');
 if(!item){
  box.textContent='简历中没有找到匹配的内容。可以换个关键词，或查看下面的问题。';
  suggestions(faq.slice(0,5));return;
 }
 const isProject=projects.some(p=>p.id===item.target);
 const labels={work:'浏览作品',experience:'查看工作经历',skills:'查看技能',about:'了解更多',contact:'联系方式',downloads:'选择简历版本'};
 box.innerHTML='<strong>'+item.q+'</strong><p>'+item.a+'</p><button>'+(isProject?'查看项目':labels[item.target])+'</button>';
 box.querySelector('button').onclick=()=>{
  if(isProject)return showProject(item.target);
  if(['contact','downloads'].includes(item.target))return openDialog(item.target);
  $('#answers').close();location.hash=item.target;
  document.getElementById(item.target).scrollIntoView();
 };
 suggestions(faq.filter(x=>x!==item).slice(0,3));
 $('#answers').scrollTop=0;
}
suggestions(faq.slice(0,5));
$('#search-form').onsubmit=e=>{
 e.preventDefault();
 const query=$('#search-form input').value.trim().toLowerCase();
 if(!query)return;
 const score=item=>item.keys.reduce((s,k)=>s+(query.includes(k)?k.length:0),0);
 const best=faq.slice().sort((a,b)=>score(b)-score(a))[0];
 reply(score(best)>0?best:null);
};
scrollState();
