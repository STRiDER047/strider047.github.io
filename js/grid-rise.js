(()=>{const c=document.getElementById('grid-rise-canvas');if(!c)return;const x=c.getContext('2d');let W,H,cols,rows,mx=.5,my=.5,t=0,run=true;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function size(){const r=c.parentElement.getBoundingClientRect();W=c.width=r.width*devicePixelRatio;H=c.height=r.height*devicePixelRatio;cols=Math.ceil(r.width/34);rows=9}
size();addEventListener('resize',size);
c.parentElement.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();mx=(e.clientX-r.left)/r.width;my=(e.clientY-r.top)/r.height});
new IntersectionObserver(e=>run=e[0].isIntersecting).observe(c);
function tile(cx,cy,w,h,lift,col){x.beginPath();x.moveTo(cx,cy-lift-h/2);x.lineTo(cx+w/2,cy-lift);x.lineTo(cx,cy-lift+h/2);x.lineTo(cx-w/2,cy-lift);x.closePath();x.fillStyle=col;x.fill();x.strokeStyle='rgba(181,140,255,.14)';x.stroke()}
function frame(){requestAnimationFrame(frame);if(!run&&!reduced)return;t+=reduced?0:.016;x.clearRect(0,0,W,H);
const tw=W/cols,th=tw*.5;
for(let r=0;r<rows;r++)for(let q=0;q<cols;q++){
 const cx=(q+.5)*tw+(r%2?tw/2:0),cy=H*.18+r*(H*.82/rows);
 const dx=q/cols-mx,dy=r/rows-my,d=Math.hypot(dx,dy);
 const wave=Math.sin(t*1.4+q*.55+r*.8)*.5+.5;
 const lift=(wave*10+Math.max(0,1-d*2.2)*34)*devicePixelRatio;
 const a=.05+wave*.10+Math.max(0,1-d*2.2)*.45;
 tile(cx,cy,tw*.94,th*.94,lift,`rgba(${120+wave*70},${85+wave*45},246,${a})`);
}}
frame();})();
