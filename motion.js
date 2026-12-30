(()=>{
 const hero=document.querySelector('#home'),canvas=document.querySelector('#particles'),control=document.querySelector('#motion');
 const ctx=canvas.getContext('2d');
 if(!ctx){control.hidden=true;return}
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
 let paused=reduce.matches,visible=true,ready=document.readyState==='complete',last=0,clock=0,req=0,particles=[],w=0,h=0,px=.67,py=.43,over=false;
 const cursor={x:.67,y:.43};
 const tau=2*Math.PI;
 let seed=113;
 function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
 function resize(){
   w=hero.clientWidth; h=hero.offsetHeight;
   const scale=Math.min(1.5,devicePixelRatio||1);
   canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);
   ctx.setTransform(scale,0,0,scale,0,0);
   seed=113;
   particles=Array.from({length:Math.round(Math.min(480,w*h/1900))},()=>({
     x:rand(),y:rand(),depth:rand(),phase:rand()*tau,speed:rand()*.9+.2
   }));
   draw()
 }
 function draw(){
   const t=clock;
   ctx.clearRect(0,0,w,h);
   ctx.globalCompositeOperation='lighter';
   const glow=(x,y,r,alpha,color)=>{
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);g.addColorStop(1,'rgba(14,65,211,0)');ctx.fillStyle=g;ctx.globalAlpha=alpha;
    ctx.fillRect(x-r,y-r,2*r,2*r)
   };
   if(over)glow(px*w,py*h,Math.min(230,w*.32),.14,'#3d87ff');
   for(const p of particles){
    let x=((p.x+t*.004*p.speed)%1)*w+(px-.5)*p.depth*25;
    let y=p.y*h+Math.sin(t*.33+p.phase)*p.depth*20+(py-.5)*p.depth*18;
    const pulse=.56+.43*Math.sin(t*p.speed*1.9+p.phase);
    let a=(.18+p.depth*.72)*pulse*(x<w*.45?.39:1);
    if(over){
     const dx=x-px*w,dy=y-py*h,proximity=Math.max(0,1-Math.hypot(dx,dy)/146);
     x+=dx*proximity*.58; y+=dy*proximity*.58; a+=proximity*.6
    }
    const size=.42+Math.pow(p.depth,5)*1.06;
    if(p.depth>.96)glow(x,y,8,a*.7,'#205dff');
    ctx.globalAlpha=Math.min(1,a);ctx.fillStyle=p.depth>.88?'#c0eaff':'#5792ff';
    ctx.beginPath();ctx.arc(x,y,size,0,tau);ctx.fill()
   }
   // Each current is sampled independently so the light follows the trajectory.
   for(let j=0;j<7;j++){
    const stream=(u)=>{
     const x=(.52+u*.56)*w;
     const y=h*(.63+.027*j-.35*u+.095*Math.sin(6.2*u+.3*j+t*.22))+(py-.48)*39*(1-u);
     return [x,y]
    };
    for(let k=0;k<64;k++){
     const u=(k/64+t*(.009+.001*j)+.021*j)%1;
     const [x,y]=stream(u);
     ctx.globalAlpha=(.18+.14*Math.sin(k*3.7+j*2.3))*Math.min(1,u*2.2);
     ctx.fillStyle='#6ca5ff';ctx.fillRect(x,y,k%16===0?2:1.1,1);
    }
    const u=(t*.054+j*.194)%1;
    const [x,y]=stream(u);
    glow(x,y,13,.45*Math.sin(u*Math.PI),'#4171ff');
   }
   ctx.globalAlpha=1
 }
 function animate(now){
   if(!ready||!visible||paused||document.hidden){req=0;return}
   if(now-last>(w<=660?55:41)){
    clock+=Math.min(.07,(now-last)/1000);last=now;
    px+=(cursor.x-px)*.095;py+=(cursor.y-py)*.095;
    draw()
   }
   req=requestAnimationFrame(animate)
 }
 function update(){
   cancelAnimationFrame(req);req=0;
   document.body.classList.toggle('still',paused);
   control.classList.toggle('off',paused);
   control.title=paused?'播放粒子动效':'暂停粒子动效';
   control.setAttribute('aria-label',control.title);
   if(ready&&!paused&&visible&&!document.hidden)req=requestAnimationFrame(animate);
 }
 hero.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch')return;
  const rect=hero.getBoundingClientRect();
  cursor.x=(e.clientX-rect.x)/w;cursor.y=(e.clientY-rect.y)/h;over=true
 });
 hero.addEventListener('pointerleave',()=>{cursor.x=.67;cursor.y=.43;over=false});
 control.onclick=()=>{paused=!paused;update()};
 reduce.addEventListener('change',()=>{paused=reduce.matches;update()});
 document.addEventListener('visibilitychange',update);
 addEventListener('load',()=>{ready=true;update()},{once:true});
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;update()}).observe(hero);
 new ResizeObserver(resize).observe(hero);
 resize();update();
})()
