/* the moment the countdown reaches zero */
const NEWYEAR=location.hash==='#midnight'?Date.now()+60000:new Date(2027,0,1).getTime();
const $=s=>document.querySelector(s);
let k=1.05;
function fit(){if(document.activeElement&&document.activeElement.id==='name')return;const w=innerWidth,h=innerHeight,s=Math.min(w/360,h/660);gsap.set('#stage',{scale:s});
  k=Math.max(1.02,Math.min(1.4,h*.86/(420*s),w*.92/(290*s)))}
addEventListener('resize',fit);fit();
$('#name').addEventListener('keydown',e=>{if(e.key==='Enter')open()});
$('#name').addEventListener('input',()=>$('#who').classList.remove('need'));
$('#name').addEventListener('blur',()=>setTimeout(fit,300));
const hide=()=>{$('#loader').style.opacity=0;$('#loader').style.pointerEvents='none'};
addEventListener('load',hide);setTimeout(hide,5000);

/* sound: generated in the browser, no audio files */
let ac,out,muted=false,music;
function note(f,t,len,vol){const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;o.type='triangle';g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g).connect(out);o.start(t);o.stop(t+len)}
function paper(delay,len,vol){if(!ac)return;const b=ac.createBuffer(1,ac.sampleRate*len,ac.sampleRate),d=b.getChannelData(0);d.forEach((_,i)=>d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/d.length));const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=2600;g.gain.value=vol;s.connect(f).connect(g).connect(out);s.start(ac.currentTime+delay)}
/* Jingle Bells with sleigh bells, generated in the browser */
function sleigh(at,vol){const n=ac.sampleRate*.09|0,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**2;
 const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=7500;f.Q.value=3;g.gain.value=vol;s.connect(f).connect(g).connect(out);s.start(at)}
function audio(){const C=window.AudioContext||window.webkitAudioContext;if(ac||!C)return;ac=new C();out=ac.createGain();out.gain.value=muted?0:.8;out.connect(ac.destination);
 const C5=523.25,D=587.33,E=659.25,F=698.46,G=783.99;
 /* [pitch, beats] */
 const song=[[E,1],[E,1],[E,2],[E,1],[E,1],[E,2],[E,1],[G,1],[C5,1.5],[D,.5],[E,4],
  [F,1],[F,1],[F,1.5],[F,.5],[F,1],[E,1],[E,1],[E,.5],[E,.5],[E,1],[D,1],[D,1],[E,1],[D,2],[G,2],
  [E,1],[E,1],[E,2],[E,1],[E,1],[E,2],[E,1],[G,1],[C5,1.5],[D,.5],[E,4],
  [F,1],[F,1],[F,1.5],[F,.5],[F,1],[E,1],[E,1],[E,.5],[E,.5],[G,1],[G,1],[F,1],[D,1],[C5,4]];
 const beat=.27;let n=0,next=ac.currentTime+.05;
 music=setInterval(()=>{while(next<ac.currentTime+.6){const [f,len]=song[n++%song.length],d=len*beat;
  note(f,next,d+.25,.09);note(f*2,next,d*.8,.025);note(f/4,next,d,.04);
  for(let b=0;b<len;b++){sleigh(next+b*beat,.22);sleigh(next+(b+.5)*beat,.1)}
  next+=d}},150)}
document.addEventListener('visibilitychange',()=>{ac&&ac[document.hidden?'suspend':'resume']()});
$('#sound').onclick=()=>{muted=!muted;$('#sound').setAttribute('aria-pressed',muted);$('#sound').textContent=muted?'SOUND OFF':'SOUND ON';if(out)out.gain.value=muted?0:.8};

const env=['.back','.pocket','.flap'];
const tl=gsap.timeline({paused:true,defaults:{ease:'power2.inOut'},onComplete:()=>{hold=gsap.delayedCall(3.5,enter)}});
const away=d=>()=>d*(innerWidth/Math.min(innerWidth/360,innerHeight/660)/2+340);
gsap.set(['.left','.right','.top','.bottom'],{transformOrigin:'50% 53%'});
tl.to(['#open','#who'],{autoAlpha:0,duration:.4},0)
 .to('.seal',{scale:.94,duration:.22,ease:'sine.inOut',yoyo:true,repeat:1},0)
 .add(()=>paper(0,.9,.25),.4)
 /* tension: the loops give a little before they let go */
 .to('.left',{x:-9,scaleX:.93,scaleY:1.04,skewY:2.5,duration:.6,ease:'sine.inOut'},.35)
 .to('.right',{x:9,scaleX:.93,scaleY:1.04,skewY:-2.5,duration:.6,ease:'sine.inOut'},.4)
 /* seal pops free, tips toward the camera, then drops */
 .to('.seal',{y:-14,scale:1.12,rotation:-7,rotationX:22,transformPerspective:700,duration:.5,ease:'power2.out'},.75)
 .to('.seal',{x:70,rotation:24,duration:1,ease:'sine.in'},1.25)
 .to('.seal',{y:520,duration:1,ease:'power2.in'},1.25)
 .to('.seal',{autoAlpha:0,duration:.25},2)
 .to('.left',{x:away(-1),rotation:-17,skewY:-5,scaleX:1.03,duration:1.7,ease:'power2.in'},.95)
 .to('.left',{y:190,duration:1.7,ease:'power3.in'},.95)
 .to('.right',{x:away(1),rotation:15,skewY:4,scaleX:1.02,duration:1.7,ease:'power2.in'},1.02)
 .to('.right',{y:170,duration:1.7,ease:'power3.in'},1.02)
 .to('.top',{y:-700,rotation:-4,skewX:3,duration:1.6,ease:'power2.in'},1.1)
 .to('.bottom',{y:700,rotation:3,skewX:-3,duration:1.6,ease:'power2.in'},1.2)
 .to(['.left','.right','.top','.bottom'],{autoAlpha:0,duration:.25},2.5)
 .to(env,{y:105,duration:1},2.4)
 .to('.flap',{rotationX:180,duration:1.7,ease:'sine.inOut',onUpdate:()=>gsap.set('.flap',{zIndex:gsap.getProperty('.flap','rotationX')>90?1:4})},2.5)
 .to('.flap',{scaleX:1.025,duration:.85,ease:'sine.inOut',yoyo:true,repeat:1},2.5)
 .set('.card',{visibility:'visible',y:215},3.4)
 .add(()=>paper(0,1.8,.18),3.7)
 .to('.card',{y:-270,duration:2.4,ease:'sine.inOut'},3.6)
 .to(env,{y:420,duration:1.9,ease:'sine.inOut'},5.3)
 .set('.cardclip',{zIndex:8,clipPath:'none'},5.95)
 .to('.card',{y:-170,duration:1.6,ease:'sine.inOut'},6)
 .to('#env',{scale:()=>k,duration:2.2,ease:'sine.inOut'},5.6);

function open(){if(tl.progress())return;
  const input=$('#name'),name=input.value.trim();
  if(!name){$('#who').classList.add('need');input.focus();return}
  const sign=$('#signer');
  sign.textContent=name;sign.style.fontSize=name.length>16?'18px':'';
  const d=$('#dear2');d.textContent='Dear '+name+',';d.hidden=false;
  input.blur();$('#env').blur();audio();
  const stage=$('#stage');
  if(stage.classList.contains('naming')){
    /* step 1: greet by name, then bring in the envelope */
    const gr=$('#greet');gr.textContent=name;gr.dataset.to='Dear';
    stage.classList.remove('naming');$('#open').textContent='OPEN YOUR INVITATION';
    gsap.fromTo('#greet',{autoAlpha:0,y:24},{autoAlpha:1,y:0,duration:1,ease:'power2.out'});
    gsap.fromTo('#env',{autoAlpha:0,y:70,scale:.9},{autoAlpha:1,y:0,scale:1,duration:1.2,delay:.35,ease:'power3.out',clearProps:'all'});
    return}
  if(gsap.isTweening('#env'))return;
  tl.timeScale(matchMedia('(prefers-reduced-motion: reduce)').matches?4:1.25).play()}
$('#env').onclick=$('#open').onclick=open;
$('#env').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}};
let hold,zoom;
const root=document.documentElement,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
history.scrollRestoration='manual';scrollTo(0,0);
if(window.ScrollTrigger)gsap.registerPlugin(ScrollTrigger);
function enter(){
  const card=$('.card'),r=card.getBoundingClientRect(),fly=card.cloneNode(true),s0=r.width/290;
  fly.id='fly';gsap.to('#stage',{opacity:.3,duration:2.4,delay:.3});fly.removeAttribute('style');document.body.append(fly);fly.querySelector('canvas').getContext('2d').drawImage(card.querySelector('canvas'),0,0);card.style.visibility='hidden';
  const fx=145,fy=210,S=Math.max(innerWidth/290,innerHeight/420)*1.5,x0=r.left+fx*s0,y0=r.top+fy*s0,p={v:0};
  const draw=()=>{const s=s0*Math.pow(S/s0,p.v);gsap.set(fly,{force3D:false,transformOrigin:'0 0',scale:s,x:x0+(innerWidth/2-x0)*p.v-fx*s,y:y0+(innerHeight/2-y0)*p.v-fy*s})};
  draw();
  zoom=gsap.timeline()
    .to(p,{v:1,duration:calm?.3:3.6,ease:'sine.inOut',onUpdate:draw})
    .set('#intro',{display:'none'})
    .add(()=>snowTo(document.body,true))
    .to(fly,{opacity:0,duration:.8})
    .add(()=>{fly.remove();root.classList.remove('locked');window.ScrollTrigger&&ScrollTrigger.refresh()})
    .from('.hero > *',{opacity:0,y:28,duration:1,stagger:.15,ease:'power2.out'},'-=.6');
}
if(window.ScrollTrigger&&!calm){
  document.querySelectorAll('section:not(.hero) > *, footer > *, .proj').forEach(el=>{
    if(el.classList.contains('gallery'))return;
    gsap.from(el,{autoAlpha:0,y:40,duration:1,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%'}})});
  document.querySelectorAll('.photo').forEach(el=>gsap.fromTo(el,{backgroundPositionY:'0%',clipPath:'inset(12% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'top 45%',scrub:true}}));
}
$('#replay').onclick=()=>{
  hold&&hold.kill();zoom&&zoom.kill();scrollTo(0,0);root.classList.add('locked');
  gsap.killTweensOf('#stage');gsap.set('#stage',{opacity:1});snowTo($('#intro'),false);
  gsap.set('#intro',{display:'block'});
  /* rewind first, then wipe every animated style so the envelope is closed again */
  tl.pause(0);const parts=['.seal','.rib','.back','.pocket','.flap','.card','.cardclip','#env'];
  gsap.set(parts,{clearProps:'all'});tl.invalidate();gsap.set(['.left','.right','.top','.bottom'],{transformOrigin:'50% 53%'});
  gsap.set(['#open','#who'],{autoAlpha:1});
  $('#stage').classList.add('naming');$('#open').textContent='CONTINUE';
};

/* photos: add the files to assets/, then set PHOTOS to true */
const PHOTOS=false;
if(PHOTOS)document.querySelectorAll('img[data-photo]').forEach(i=>{i.onload=()=>{i.hidden=false;i.nextElementSibling.hidden=true};i.src=i.dataset.photo});

/* snowfall: one canvas for the whole experience */
let snowTo;
(()=>{
  const intro=$('#intro'),cv=document.createElement('canvas'),x=cv.getContext('2d');
  cv.id='snow';cv.setAttribute('aria-hidden','true');intro.prepend(cv);
  const still=matchMedia('(prefers-reduced-motion: reduce)'),rnd=(a,b)=>a+Math.random()*(b-a);
  const sprite=(core,rgb='255,255,255')=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);
    r.addColorStop(0,`rgb(${rgb})`);r.addColorStop(core,`rgba(${rgb},.8)`);r.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=r;g.fillRect(0,0,64,64);return c};
  const sharp=sprite(.55),soft=sprite(.12),gold=sprite(.5,'176,134,68');
  let over=false,onIvory=false;
  //           per Mpx, radius, fall px/s, opacity, wind response
  const layers=[[190,[.6,1.3],[12,26],[.15,.4],.45,sharp],[75,[1.5,2.8],[30,55],[.35,.7],1,sharp],[16,[4,9],[55,92],[.14,.34],1.6,soft]];
  let W=0,H=0,flakes=[],raf=0,last=0,t=0;
  function make(l,anywhere){const [,r,v,a,w,img]=layers[l],glow=l>0&&Math.random()<.07;
    return{l,img,w,glow,r:rnd(...r),v:rnd(...v),a:rnd(...a),x:rnd(-40,W+40),y:anywhere?rnd(0,H):rnd(-60,-10),p:rnd(0,6.28),f:rnd(.3,1.1),s:rnd(5,18)}}
  function size(){W=innerWidth;H=innerHeight;const d=Math.min(devicePixelRatio||1,2);cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);
    const area=Math.min(W*H/1e6,2.2);flakes=layers.flatMap((c,l)=>Array.from({length:Math.round(c[0]*area)},()=>make(l,true)));draw(0)}
  function draw(dt){t+=dt;x.clearRect(0,0,W,H);
    if(over){const el=document.elementFromPoint(W/2,H/2)?.closest('section,footer');onIvory=!!el&&el.matches('.ivory')}
    const wind=14*Math.sin(t*.11)+9*Math.sin(t*.047+2)+5*Math.sin(t*.29+4);
    for(let i=0;i<flakes.length;i++){let f=flakes[i];
      f.y+=f.v*dt;f.x+=(wind*f.w+Math.sin(t*f.f+f.p)*f.s)*dt;
      if(f.y>H+20)f=flakes[i]=make(f.l,false);
      if(f.x>W+40)f.x=-40;else if(f.x<-40)f.x=W+40;
      if(f.glow){x.globalAlpha=.1+.06*Math.sin(t*1.4+f.p);x.drawImage(soft,f.x-f.r*5,f.y-f.r*5,f.r*10,f.r*10)}
      if(over&&i%2)continue;
      x.globalAlpha=f.a*(over?.75:1);x.drawImage(over&&onIvory?gold:f.img,f.x-f.r,f.y-f.r,f.r*2,f.r*2)}}
  function loop(now){draw(Math.min((now-last)/1000,.05));last=now;raf=requestAnimationFrame(loop)}
  function sync(){cancelAnimationFrame(raf);raf=0;
    if(!document.hidden&&!still.matches){last=performance.now();raf=requestAnimationFrame(loop)}}
  addEventListener('resize',size);document.addEventListener('visibilitychange',sync);still.addEventListener?.('change',sync);
  snowTo=(parent,o)=>{over=o;onIvory=false;cv.classList.toggle('over',o);parent.prepend(cv)};
  size();sync();
})();

/* countdown to midnight, 1 January 2027, in the visitor's own time */
(()=>{const end=NEWYEAR;
  /* after midnight the countdown gives way to the New Year greeting */
  let done=false;function newYear(){if(done)return;done=true;const sec=$('.xmas');
    sec.querySelector('.count').hidden=true;$('#cd-title').textContent='2027 is here';
    sec.querySelector('.merry').innerHTML='Happy<br>New Year<span>.</span>';
    sec.querySelector('.count + p').textContent='As 2027 begins, we wish you and your loved ones a warm and joyful season, and a new year filled with growth and new beginnings.'}
  function tick(){let s=Math.max(0,Math.floor((end-Date.now())/1000));
    if(!s)newYear();
    for(const [k,n] of [['d',86400],['h',3600],['m',60],['s',1]]){$('#cd-'+k).textContent=String(Math.floor(s/n)).padStart(2,'0');s%=n}}
  tick();setInterval(tick,1000)})();

/* Santa: the photo is bent like a mesh, boots stay planted and the sack stretches */
(()=>{
  const cv=$('.card canvas'),g=cv.getContext('2d'),img=new Image(),W=900,H=724,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let boost=0,t=0,last=0;
  const flakes=Array.from({length:70},()=>[Math.random()*W,Math.random()*H,1+Math.random()*3,25+Math.random()*55]);
  const smooth=v=>{v=Math.min(Math.max(v,0),1);return v*v*(3-2*v)};
  function draw(dt){t+=dt;boost*=Math.exp(-dt*1.6);
    const c=(t%2.4)/2.4,tug=c<.45?smooth(c/.45):1-smooth((c-.45)/.55),a=calm?0:-(20+34*boost)*tug;
    const X=(x,y)=>x+a*(x<=0?0:x<360?1:1-smooth((x-360)/540))*(1-smooth((y-470)/190));
    g.clearRect(0,0,W,H);
    for(let y=0;y<H;y+=24){const h=Math.min(24,H-y);
      for(let x=0;x<W;x+=30){const l=X(x,y+h/2),r=x+30>=W?W:X(x+30,y+h/2);g.drawImage(img,x,y,30,h,l,y,r-l+1,h+.6)}}
    g.fillStyle='#fff';
    for(const f of flakes){f[1]=(f[1]+f[3]*(1+2*boost)*dt)%H;g.globalAlpha=.8;g.beginPath();g.arc(f[0]+Math.sin(t+f[3])*9,f[1],f[2],0,7);g.fill()}
    g.globalAlpha=1}
  function loop(now){const dt=Math.min((now-last)/1000||0,.05);last=now;
    if($('#intro').style.display!=='none'&&$('.card').style.visibility==='visible')draw(dt);
    requestAnimationFrame(loop)}
  img.onload=()=>{draw(0);requestAnimationFrame(loop)};img.src=cv.dataset.src;
  $('.card').addEventListener('click',()=>{boost=1;t=0;paper(0,.7,.2);if(hold&&hold.isActive())hold.restart(true)});
})();

/* gifts and gold stars burst out of the sack */
(()=>{
  const c=$('.card .fx'),g=c.getContext('2d');let bits=[],last=0,done=false;
  const R=(a,b)=>a+Math.random()*(b-a);
  function bells(){if(!ac)return;const t=ac.currentTime;[0,.13,.26,.45].forEach((d,i)=>[2093,2637,3136].forEach(f=>note(f*(i===3?1.12:1),t+d,.5,.018)))}
  function burst(){bells();for(let i=0;i<70;i++)bits.push({x:R(330,460),y:R(540,600),vx:R(-240,230),vy:R(-760,-260),a:R(0,7),w:R(-6,6),s:i<12?R(20,34):R(5,13),gift:i<12,col:['#e9c27a','#fbe6b0','#b8282f','#8c0716'][i%4],life:R(1.6,2.6)})}
  function star(s){g.beginPath();for(let i=0;i<8;i++){const r=i%2?s*.32:s,a=i*Math.PI/4;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.fill()}
  function loop(now){const dt=Math.min((now-last)/1000||0,.05);last=now;
    if(tl.progress()<1)done=false;else if(!done){done=true;if(!matchMedia('(prefers-reduced-motion: reduce)').matches)burst()}
    g.clearRect(0,0,580,840);
    bits=bits.filter(b=>(b.life-=dt)>0);
    for(const b of bits){b.vy+=620*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.w*dt;
      g.save();g.translate(b.x,b.y);g.rotate(b.a);g.globalAlpha=Math.min(1,b.life*1.5);
      if(b.gift){const s=b.s;g.fillStyle=b.col.startsWith('#e')||b.col.startsWith('#f')?'#c9a15a':'#9c0d1f';g.fillRect(-s/2,-s/2,s,s);g.fillStyle=b.col.startsWith('#e')||b.col.startsWith('#f')?'#8c0716':'#f1d490';g.fillRect(-s*.08,-s/2,s*.16,s);g.fillRect(-s/2,-s*.08,s,s*.16)}
      else{g.fillStyle=b.col;star(b.s)}
      g.restore()}
    requestAnimationFrame(loop)}
  requestAnimationFrame(loop);
  $('.card').addEventListener('click',()=>{if(bits.length<150)burst()});
})();

/* finale: Santa hauls the whole sack in, then the camera dives into the velvet */
(()=>{
  const cv=document.createElement('canvas'),g=cv.getContext('2d'),man=new Image(),sack=new Image();cv.id='walk';cv.setAttribute('aria-hidden','true');document.body.append(cv);
  man.src='assets/santa-solo.webp';sack.src='assets/sack.webp';
  let raf=0,revealed=false,t0=0,W,H,flakes=[];
  const clamp=v=>Math.min(Math.max(v,0),1),ease=v=>{v=clamp(v);return v*v*(3-2*v)};
  function reveal(){$('#skip').hidden=true;revealed=true;$('#intro').style.display='none';snowTo(document.body,true);root.classList.remove('locked');
    window.ScrollTrigger&&ScrollTrigger.refresh();gsap.from('.hero > *',{opacity:0,y:28,duration:1.2,stagger:.15,delay:.4})}
  function frame(now){
    const t=(now-t0)/1000,tall=W<H,s=Math.min(W/(tall?1350:1720),H*.6/815),zoom=ease((t-4.5)/2.2);
    /* five heavy heaves: strain first, then the sack gives and slides */
    const u=clamp((t-.4)/4)*5,i=Math.min(Math.floor(u),4),f=u-i;
    const walk=(i+ease((f-.3)/.7))/5,strain=u<5?Math.sin(Math.PI*clamp(f/.75)):0;
    g.clearRect(0,0,W,H);
    if(!revealed){
      const by=H*.66-668*s,ground=by+668*s,sky=g.createLinearGradient(0,0,0,H),hz=clamp(ground/H-.02);
      sky.addColorStop(0,'#bfc5d0');sky.addColorStop(hz,'#eef0f4');sky.addColorStop(1,'#d9dde5');
      g.globalAlpha=ease(t/.8);g.fillStyle=sky;g.fillRect(0,0,W,H);
      const bx=tall?10-30*s:W/2-877*s,fx=1227,fy=335,Z=Math.max(W,H)/(s*140),k=s*Math.pow(Z,zoom);
      const sx=bx+fx*s,sy=by+fy*s,cx=sx+(W/2-sx)*zoom,cy=sy+(H/2-sy)*zoom,off=(1-walk)*(W/s);
      g.save();g.translate(cx,cy);g.scale(k,k);g.translate(off-fx,-fy);
      const shade=(x,rx,a)=>{g.save();g.translate(x,668);g.scale(1,.08);const c=g.createRadialGradient(0,0,0,0,0,rx);c.addColorStop(0,`rgba(40,35,55,${a})`);c.addColorStop(1,'rgba(40,35,55,0)');g.fillStyle=c;g.beginPath();g.arc(0,0,rx,0,7);g.fill();g.restore()};
      /* drag trail behind the sack */
      const tr=g.createLinearGradient(1500,0,2900,0);tr.addColorStop(0,'rgba(120,128,150,.3)');tr.addColorStop(1,'rgba(120,128,150,0)');g.fillStyle=tr;g.fillRect(1500,650,1400,24);
      shade(1100,720,.55);shade(270,260,.4);
      /* sack sits on the ground, its neck stretches while he strains */
      g.save();g.translate(1714,676);g.scale(1+.009*strain,1-.006*strain);g.drawImage(sack,-1392,-793,1392,793);g.restore();
      /* Santa leans into the pull around his front boot */
      g.save();g.translate(180,660);g.rotate(-.04*strain);g.scale(1,1-.02*strain);g.drawImage(man,-180,-660,900,724);g.restore();
      /* snow kicked up by the boots and the sack as they move */
      const kick=u<5?Math.sin(Math.PI*clamp((f-.3)/.7)):0;
      g.fillStyle='#fff';
      for(let n=0;n<60;n++){const e=(f*1.6+n*.137)%1,x=(n%3?1650:n%2?170:440)+e*(40+n*2.3),y=668-Math.sin(e*3.14)*(20+n%7*11);g.globalAlpha=kick*(1-e);g.beginPath();g.arc(x,y,4+n%5*2,0,7);g.fill()}
      g.restore();
      g.textAlign='center';g.fillStyle='#521522';g.globalAlpha=ease(t/.8)*(1-ease(zoom*3));
      g.font=`${Math.min(64,W*.13)}px 'Great Vibes', cursive`;const ty=Math.max(H*.15,by-125*s-70);g.fillText('Happy New Year',W/2,ty);
      g.font=`700 ${Math.min(15,W*.036)}px Montserrat, Arial`;g.fillStyle='#161012';g.fillText(($('#signer').textContent||'').toUpperCase(),W/2,ty+34)}
    /* velvet red takes over, so there is no edge between the photo and the next page */
    const red=ease((t-5.8)/.9),out=1-ease((t-7.6)/1.1);
    g.globalAlpha=red*out;g.fillStyle='#310d17';g.fillRect(0,0,W,H);
    g.globalAlpha=ease((t-6.3)/.6)*out;g.fillStyle='#f1d490';g.textAlign='center';const fs=Math.min(58,W*.105);g.font=`${fs}px 'Great Vibes', cursive`;
    g.fillText('A New Year.',W/2,H*.47);g.fillText('A New Vision.',W/2,H*.47+fs*1.3);
    g.fillStyle='#fff';for(const f of flakes){f[1]=(f[1]+f[3]/60)%H;g.globalAlpha=.7*(revealed?out:ease(t/.8));g.beginPath();g.arc(f[0]+Math.sin(t+f[3])*12,f[1],f[2],0,7);g.fill()}
    g.globalAlpha=1;
    if(!revealed&&t>7.6)reveal();
    if(t<8.7)raf=requestAnimationFrame(frame);else{cv.style.display='none';raf=0}}
  enter=function(){
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){reveal();return}
    const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);
    revealed=false;flakes=Array.from({length:80},()=>[Math.random()*W,Math.random()*H,1+Math.random()*3,30+Math.random()*60]);
    cv.style.display='block';t0=performance.now();raf=requestAnimationFrame(frame)};
  const skip=$('#skip');tl.eventCallback('onStart',()=>{skip.hidden=false});
  skip.onclick=()=>{tl.pause();hold&&hold.kill();cancelAnimationFrame(raf);raf=0;cv.style.display='none';reveal()};
  $('#replay').addEventListener('click',()=>{skip.hidden=true;cancelAnimationFrame(raf);raf=0;cv.style.display='none';revealed=false});
})();

/* hero: scroll cue and seal parallax */
(()=>{const hero=document.querySelector('.hero'),medal=hero.querySelector('.medal'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  hero.querySelector('.cue').onclick=()=>hero.nextElementSibling.scrollIntoView({behavior:calm?'auto':'smooth'});
  if(calm||!matchMedia('(hover:hover)').matches)return;
  hero.addEventListener('pointermove',e=>{medal.style.translate=`${(e.clientX/innerWidth-.5)*14}px ${(e.clientY/innerHeight-.5)*10}px`});})();

/* christmas section: fireworks, swinging baubles, lively countdown */
(()=>{const sec=document.querySelector('.xmas'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const cv=document.createElement('canvas');cv.className='fw';cv.setAttribute('aria-hidden','true');sec.append(cv);const g=cv.getContext('2d');
  const R=(a,b)=>a+Math.random()*(b-a),cols=['#ffe3a6','#e9c27a','#c6a66a','#fbf3e4'];
  let bits=[],raf=0,last=0;
  function ring(x,y){const col=cols[Math.random()*4|0];for(let i=0;i<46;i++){const a=i/46*6.283,v=R(70,230);bits.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:R(.8,1.5),col:i%5?col:'#fff'})}}
  function chime(){if(ac)[1047,1319,1568].forEach((f,i)=>note(f,ac.currentTime+i*.08,.5,.03))}
  function loop(now){const dt=Math.min((now-last)/1000||0,.05);last=now;g.clearRect(0,0,cv.width,cv.height);
    bits=bits.filter(b=>(b.life-=dt)>0);
    for(const b of bits){b.vx*=.97;b.vy=b.vy*.97+150*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;g.globalAlpha=Math.min(1,b.life);g.strokeStyle=b.col;g.lineWidth=2.4;g.beginPath();g.moveTo(b.x,b.y);g.lineTo(b.x-b.vx*.05,b.y-b.vy*.05);g.stroke()}
    raf=bits.length?requestAnimationFrame(loop):0}
  function burst(x,y){if(calm||bits.length>600)return;if(cv.width!==sec.clientWidth||cv.height!==sec.clientHeight){cv.width=sec.clientWidth;cv.height=sec.clientHeight}
    ring(x,y);chime();if(!raf){last=performance.now();raf=requestAnimationFrame(loop)}}
  function show(n=8){for(let i=0;i<n;i++)setTimeout(()=>{const b=sec.getBoundingClientRect();burst(R(.12,.88)*b.width,R(60,innerHeight*.6)-Math.min(0,b.top))},i*280)}
  sec.addEventListener('click',e=>{if(e.target.closest('button'))return;const b=sec.getBoundingClientRect();burst(e.clientX-b.left,e.clientY-b.top)});
  sec.querySelector('#party').onclick=()=>show(12);
  /* digits pop on every change */
  sec.querySelectorAll('.count b').forEach(b=>new MutationObserver(()=>{if(!calm)b.animate([{transform:'translateY(-30%)',opacity:0},{transform:'none',opacity:1}],{duration:350,easing:'ease-out'})}).observe(b,{childList:true,characterData:true,subtree:true}));
  /* welcome volley the first time, and a big one at midnight */
  let seen=false;new IntersectionObserver(([e],o)=>{if(e.isIntersecting&&!root.classList.contains('locked')){o.disconnect();show(3)}},{threshold:.5}).observe(sec);
})();

/* journey and skyline */
(()=>{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const once=(el,fn)=>new IntersectionObserver(([e],o)=>{if(e.isIntersecting&&!root.classList.contains('locked')){o.disconnect();fn()}},{threshold:.35}).observe(el);
  const j=document.querySelector('.journey'),year=j.querySelector('.years span:last-child'),cards=[...j.querySelectorAll('li')];
  once(j.querySelector('.years'),()=>{j.classList.add('go');if(calm)return;const t0=performance.now();
    (function up(n){const p=Math.min((n-t0)/1800,1);year.textContent=Math.round(2010+17*p);if(p<1)requestAnimationFrame(up)})(t0)});
  const pick=li=>cards.forEach(c=>c.classList.toggle('on',c===li));
  cards.forEach(li=>{li.tabIndex=0;li.onclick=li.onfocus=li.onmouseenter=()=>pick(li)});pick(cards[0]);
  const sec=document.querySelector('.next'),city=sec.querySelector('.city'),btn=sec.querySelector('#build');
  city.innerHTML='<b class="sky2027">2027</b><svg class="crane" viewBox="0 0 120 200" fill="none" stroke="#c6a66a" stroke-width="1.5"><path d="M30 200V20M42 200V20M30 200l12-20-12-20 12-20-12-20 12-20-12-20 12-20-12-20 12-20M6 30h112M36 4 6 30M36 4l82 26M36 4v26M6 30h14v12H6z"/><g class="hook"><path d="M96 30v62"/><path d="M82 92h28v12H82z" fill="#c6a66a"/></g></svg>';
  const towers=[34,55,44,72,100,66,50,82,38].map((h,i)=>{const t=document.createElement('i');t.className=['slope','step','spire'][i%3]+(i===4?' main':'');t.style.cssText=`--h:${h}%;transition-delay:${i*70}ms`;
    if(i===4)t.innerHTML='<img src="assets/logo.png" alt="">';
    for(let w=0;w<Math.round(h/2.4);w++){const s=document.createElement('s');s.style.opacity=Math.random()<.35?1:.12;t.append(s)}
    t.onclick=()=>{t.querySelectorAll('s').forEach(s=>s.style.opacity=1);if(ac)note(523*(1+i/8),ac.currentTime,.6,.05)};city.append(t);return t});
  const info=document.createElement('p');info.id='level';info.setAttribute('aria-live','polite');btn.after(info);
  const bar=document.createElement('div');bar.id='bar';bar.setAttribute('aria-hidden','true');bar.innerHTML='<span></span>'.repeat(4);btn.after(bar);
  let lv=0;
  const set=n=>{lv=n;city.style.setProperty('--g',[0,.6,.73,.87,1][n]);city.classList.toggle('done',n===4);
    [...bar.children].forEach((x,i)=>x.classList.toggle('on',i<Math.max(n,1)));
    info.textContent=n===4?'Higher, together.':`Level ${n||1} of 4 · tap to build`;btn.textContent=n===4?'BUILD AGAIN ↺':'BUILD HIGHER ↑'};
  set(0);once(city,()=>set(1));
  btn.onclick=()=>{if(lv===4){towers.forEach(t=>t.querySelectorAll('s').forEach(s=>s.style.opacity=Math.random()<.35?1:.12));set(1);return}
    set(lv+1);if(ac)note(392*(1+lv/4),ac.currentTime,.7,.07);if(lv===4)towers.forEach((t,i)=>setTimeout(t.onclick,900+i*130))};
})();

/* employee message: share it or save it as a card */
(()=>{const box=$('#wish'),who=$('#from'),note=$('#note');
  who.addEventListener('focus',()=>{if(!who.value)who.value=$('#signer').textContent});
  const get=()=>{const text=box.value.trim();note.textContent=text?'':'Write your message first';if(!text)box.focus();return text&&{text,name:who.value.trim()||$('#signer').textContent.trim()}};
  $('#save').onclick=async()=>{const m=get();if(!m)return;
    await document.fonts.load("500 60px 'Cormorant Garamond'");
    const c=document.createElement('canvas');c.width=1080;c.height=1350;const g=c.getContext('2d'),bg=g.createLinearGradient(0,0,0,1350);
    bg.addColorStop(0,'#09090b');bg.addColorStop(.6,'#521522');bg.addColorStop(1,'#310d17');g.fillStyle=bg;g.fillRect(0,0,1080,1350);
    g.strokeStyle='#c6a66a';g.lineWidth=2;g.strokeRect(50,50,980,1250);g.textAlign='center';
    const seal=new Image();seal.src='assets/seal.webp';await seal.decode().catch(()=>{});if(seal.naturalWidth)g.drawImage(seal,440,110,200,200);
    g.fillStyle='#c6a66a';g.font="500 34px 'Cormorant Garamond',serif";g.fillText('MEMAAR HEIGHTS  ·  2027',540,380);
    g.fillStyle='#f3ebdd';g.font="500 54px 'Cormorant Garamond',serif";g.direction=/[\u0600-\u06FF]/.test(m.text)?'rtl':'ltr';
    const lines=[];for(const part of m.text.split('\n')){let line='';for(const ch of part.split(' ')){const t=line?line+' '+ch:ch;
      if(g.measureText(t).width>860&&line){lines.push(line);line=ch}else line=t;
      while(g.measureText(line).width>860){let n=line.length;while(g.measureText(line.slice(0,n)).width>860)n--;lines.push(line.slice(0,n));line=line.slice(n)}}lines.push(line)}
    const step=Math.min(80,620/lines.length);if(step<60)g.font=`500 ${step*.72}px 'Cormorant Garamond',serif`;
    lines.forEach((l,i)=>g.fillText(l,540,520+i*step));
    g.direction='ltr';g.fillStyle='#c6a66a';g.font="64px 'Great Vibes',cursive";g.fillText(m.name,540,1230);
    const a=document.createElement('a');a.download='memaar-2027-wish.png';a.href=c.toDataURL('image/png');a.click()};
})();

/* wish wall. Paste the Google Apps Script web app link here to collect every wish (see WISHES-SETUP.md) */
/* the claude.ai preview cannot reach other sites, so it keeps wishes on the device */
const WISH_URL=/claude/.test(location.hostname)?'':'https://script.google.com/macros/s/AKfycbwWSRdZDqCD2ZFZ_qHOWLKTZMG4B97gJnWfs_rHKp1gmkO5KNrSQBDW33BKz2WiTMVt/exec';
(()=>{const box=$('#wish'),who=$('#from'),sky=$('#sky'),read=$('#read'),status=$('#note'),btn=$('#light'),KEY='memaar-wishes';
  if(/claude/.test(location.hostname))$('#save').hidden=true;
  const left=()=>$('#left').textContent=220-box.value.length;box.addEventListener('input',()=>{left();status.textContent=''});
  document.querySelectorAll('.chips button').forEach(c=>c.onclick=()=>{box.value=c.textContent;left();status.textContent=''});
  const local=()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch{return[]}};
  let wishes=[];
  function add(w,fresh){const b=document.createElement('button');b.type='button';b.className='lantern'+(fresh?' fresh':'');
    b.style.animationDelay=fresh?'0s':`-${Math.random()*4}s`;b.textContent=(w.name||'✦').trim().split(' ')[0];
    b.onclick=()=>{sky.querySelectorAll('.on').forEach(x=>x.classList.remove('on'));b.classList.add('on');read.textContent='“'+w.text+'”'+(w.name?' — '+w.name:'');if(ac)note(1047,ac.currentTime,.5,.04)};
    sky.prepend(b);return b}
  const tally=()=>$('#tally').textContent=wishes.length?wishes.length+' wishes lit · tap a lantern to read its wish':'Be the first to light one';
  function render(){sky.textContent='';wishes.slice(-40).forEach(w=>add(w));tally()}
  async function load(){if(WISH_URL){try{wishes=await(await fetch(WISH_URL)).json()}catch{status.textContent='Could not load the wishes, please try again'}}else wishes=local();render()}
  btn.onclick=async()=>{const text=box.value.trim();if(!text){status.textContent='Write your message first';box.focus();return}
    const w={text,name:who.value.trim()||$('#signer').textContent.trim()};btn.disabled=true;status.textContent='';
    try{
      if(WISH_URL){const r=await(await fetch(WISH_URL,{method:'POST',body:JSON.stringify(w)})).json();if(!r.ok)throw 0}
      else{try{localStorage.setItem(KEY,JSON.stringify([...local(),w].slice(-40)))}catch{}}
      wishes.push(w);tally();add(w,true).click();box.value='';left();status.textContent=WISH_URL?'Your wish was saved ✦':'Saved on this device only ✦';
    }catch{status.textContent='Your message was not sent, please try again'}
    btn.disabled=false};
  load();
})();

/* midnight: a full-screen moment wherever the visitor is. Add #midnight to the link to rehearse it (ends after one minute) */
(()=>{const end=NEWYEAR;
  if(Date.now()>=end)return;
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const box=document.createElement('div');box.id='midnight';box.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-label','Happy New Year 2027');
  box.innerHTML='<canvas aria-hidden="true"></canvas><div class="hny"><p>MEMAAR HEIGHTS</p><h2>Happy<br>New Year</h2><strong>2027</strong><p class="who" dir="auto"></p><button type="button">CONTINUE</button></div>';
  document.body.append(box);
  const cv=box.querySelector('canvas'),g=cv.getContext('2d'),hny=box.querySelector('.hny');
  const R=(a,b)=>a+Math.random()*(b-a),cols=['#ffe3a6','#e9c27a','#fbf3e4','#ff5a6a','#c6a66a'];
  let bits=[],raf=0,last=0,closed=false,party=0,next=0;
  function ring(){const x=R(.1,.9)*innerWidth,y=R(.08,.55)*innerHeight,col=cols[Math.random()*cols.length|0];
    for(let i=0;i<60;i++){const a=i/60*6.283,v=R(60,260);bits.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:R(.9,1.8),col:i%6?col:'#fff'})}
    if(ac)note([1047,1319,1568,2093][Math.random()*4|0],ac.currentTime,.7,.05)}
  function loop(now){const dt=Math.min((now-last)/1000||0,.05);last=now;
    if(cv.width!==innerWidth||cv.height!==innerHeight){cv.width=innerWidth;cv.height=innerHeight}
    g.clearRect(0,0,cv.width,cv.height);
    if(party&&now<party&&now>next){next=now+R(180,420);ring()}
    bits=bits.filter(b=>(b.life-=dt)>0);
    for(const b of bits){b.vx*=.97;b.vy=b.vy*.97+140*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;g.globalAlpha=Math.min(1,b.life);g.strokeStyle=b.col;g.lineWidth=2.6;g.beginPath();g.moveTo(b.x,b.y);g.lineTo(b.x-b.vx*.06,b.y-b.vy*.06);g.stroke()}
    raf=closed?0:requestAnimationFrame(loop)}
  function open(){if(!box.hidden)return;box.hidden=false;document.activeElement&&document.activeElement.blur();last=performance.now();raf=requestAnimationFrame(loop)}
  function strike(){clearInterval(timer);open();
    hny.querySelector('.who').textContent=$('#signer').textContent;
    if(!calm){party=performance.now()+20000;for(let i=0;i<5;i++)ring()}
    if(ac){ac.resume();[0,.5,1,1.5].forEach(d=>[523,659,784,1047].forEach(f=>note(f,ac.currentTime+d,1.4,.05)))}
    navigator.vibrate&&navigator.vibrate([200,100,200,100,400])}
  hny.querySelector('button').onclick=()=>{closed=true;cancelAnimationFrame(raf);box.remove()};
  const timer=setInterval(()=>{const left=Math.ceil((end-Date.now())/1000);
    if(left<=0)strike()
  },200);
})();
