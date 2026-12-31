(()=>{const c=document.getElementById('grid-rise-canvas');if(!c)return;const x=c.getContext('2d');let W,H,cols,rows,mx=.5,my=.5,t=0,raf=0,inView=false;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobileSafe=matchMedia('(max-width:820px), (hover:none) and (pointer:coarse)').matches;
const staticFrame=reduced;
const step=mobileSafe?.04:.016;
const dpr=()=>mobileSafe?Math.min(devicePixelRatio||1,2):(devicePixelRatio||1);
function tile(cx,cy,w,h,lift,col){x.beginPath();x.moveTo(cx,cy-lift-h/2);x.lineTo(cx+w/2,cy-lift);x.lineTo(cx,cy-lift+h/2);x.lineTo(cx-w/2,cy-lift);x.closePath();x.fillStyle=col;x.fill();x.strokeStyle='rgba(181,140,255,.14)';x.stroke()}
function draw(){x.clearRect(0,0,W,H);
const tw=W/cols,th=tw*.5,scale=dpr();
for(let r=0;r<rows;r++)for(let q=0;q<cols;q++){
 const cx=(q+.5)*tw+(r%2?tw/2:0),cy=H*.18+r*(H*.82/rows);
 const dx=q/cols-mx,dy=r/rows-my,d=Math.hypot(dx,dy);
 const wave=Math.sin(t*1.4+q*.55+r*.8)*.5+.5;
 const lift=(wave*10+Math.max(0,1-d*2.2)*34)*scale;
 const a=.05+wave*.10+Math.max(0,1-d*2.2)*.45;
 tile(cx,cy,tw*.94,th*.94,lift,`rgba(${120+wave*70},${85+wave*45},246,${a})`);
}}
function stop(){if(raf)cancelAnimationFrame(raf);raf=0}
function loop(){raf=0;if(!inView||document.hidden)return;t+=step;draw();raf=requestAnimationFrame(loop)}
function start(){if(!inView||document.hidden||raf)return;if(staticFrame){draw()}else{raf=requestAnimationFrame(loop)}}
function size(){const r=c.parentElement.getBoundingClientRect(),scale=dpr();W=c.width=Math.round(r.width*scale);H=c.height=Math.round(r.height*scale);cols=Math.ceil(r.width/34);rows=9;if(staticFrame&&inView&&!document.hidden)draw()}
size();addEventListener('resize',size);
if(!mobileSafe)c.parentElement.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();mx=(e.clientX-r.left)/r.width;my=(e.clientY-r.top)/r.height;if(reduced&&inView&&!raf&&!document.hidden)draw()});
/* Step 6: animate only while the footer canvas is in the viewport; stop the rAF loop otherwise (and while the tab is hidden). Stage 1: mobile animates with 2x DPR cap and desktop-only pointer follow; reduced motion stays static. */
new IntersectionObserver(e=>{inView=e[0].isIntersecting;if(inView)start();else stop()}).observe(c);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else start()});
})();
