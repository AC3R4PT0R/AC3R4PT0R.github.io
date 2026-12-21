// OUTPOST 01 • Oblique pixel artwork. One canvas unit equals one sprite pixel.
const ink='#0a100f', tire='#19211e', hub='#384639', shade='#283729';
const deep='#40523c', olive='#607651', sage='#819361', edge='#a2b17b';
const glass='#172f31', sky='#4a7771', gold='#fab65c', ivory='#e7e5bf';
const round=Math.round;

function brushes(r) {
  function line(x,y,X,Y,c) {
    const n=Math.max(1,Math.ceil(Math.max(Math.abs(x-X),Math.abs(y-Y))));
    for(let i=0;i<=n;i++)r(round(x+(X-x)*i/n),round(y+(Y-y)*i/n),1,1,c);
  }
  function poly(c,...pts){
    const ys=pts.map(p=>p[1]);
    for(let j=Math.min(...ys);j<Math.max(...ys);j++){
      const y=j+.5,x=[];
      pts.forEach(([a,b],i)=>{
        const [u,v]=pts[(i+1)%pts.length];
        if((b>y)!==(v>y))x.push(a+(u-a)*(y-b)/(v-b));
      });
      x.sort((a,b)=>a-b);
      for(let i=0;i<x.length;i+=2)r(round(x[i]),j,round(x[i+1])-round(x[i]),1,c);
    }
  }
  function oval(x,y,rx,ry,c){
    for(let j=-ry;j<=ry;j++){
      const s=round(rx*Math.sqrt(1-(j/(ry+.25))**2));
      r(x-s,y+j,s*2+1,1,c);
    }
  }
  return {line,poly,oval};
}

// Cache the stationary body as horizontal runs, including its stepped edges.
function buildBody(){
  const pixels=Array.from({length:62},()=>[]);
  const r=(x,y,w,h,c)=>{for(let i=y;i<y+h;i++)pixels[i].fill(c,x,x+w);};
  // Give each row a fixed extent for Array.fill.
  pixels.forEach(row=>row.length=118);
  const {line,poly,oval}=brushes(r);
  function box(x,y,w,h,d,face=olive){
    const dy=round(w/8),s=round(d*.38);
    poly(edge,[x,y],[x+w,y-dy],[x+w-d,y-dy-s],[x-d,y-s]);
    poly(deep,[x-d,y-s],[x,y],[x,y+h],[x-d,y+h-s]);
    poly(face,[x,y],[x+w,y-dy],[x+w,y+h-dy],[x,y+h]);
    line(x,y,x+w-1,y-dy,edge);
    line(x,y+h,x+w-1,y+h-dy,shade);
  }
  poly(ink,[1,50],[85,38],[115,48],[35,60],[15,57]);
  for(const x of [10,27,62,79])oval(x,47-round(x/8),7,8,ink);
  box(20,40,91,10,18,shade);
  line(22,45,110,34,ink);
  box(19,38,94,4,17,deep);
  box(55,39,17,9,6,olive);
  for(const i of [57,67])r(i,39-round((i-55)/8),2,9,shade);
  r(62,39,3,1,edge);
  // Power unit and rear storage
  box(44,22,15,13,12,olive);
  for(let j=0;j<5;j++)line(46,24+j*2,56,23+j*2,shade);
  box(97,17,14,11,10,olive);
  line(104,17,104,26,deep);
  r(101,20,2,1,ivory);r(105,20,2,1,ivory);
  r(110,31,3,2,'#db6847');
  // Cab roof, front and side have different projections.
  poly(deep,[2,22],[21,29],[21,46],[1,39],[1,30]);
  poly(olive,[21,29],[42,26],[42,42],[21,46]);
  poly(sage,[3,21],[22,28],[43,25],[25,18]);
  box(25,18,16,11,17,olive);
  box(26,14,9,2,8,deep);
  line(9,11,24,17,ivory);
  line(25,17,40,15,edge);
  poly(ink,[8,12],[25,18],[21,30],[3,23]);
  for(const a of [0,8]){
    poly(glass,[9+a,14+a*.375],[15+a,16+a*.375],[12+a,25+a*.375],[6+a,23+a*.375]);
    line(9+a,14+a*.375,14+a,16+a*.375,sky);
    line(12+a,16+a*.375,7+a,22+a*.375,'#365452');
  }
  line(16,16,13,25,sage);
  poly(ink,[26,19],[39,17],[39,26],[23,28]);
  poly(glass,[27,20],[38,18],[38,25],[25,27]);
  line(27,20,37,19,sky);line(32,20,27,26,'#32504e');
  line(35,19,35,25,deep);
  line(22,30,41,27,edge);
  line(24,31,24,37,deep);line(39,28,39,36,deep);
  r(35,29,3,1,ink);r(25,32,2,1,edge);
  // Split grille, lamps, bumper and mirror
  for(let j=0;j<5;j++)line(5,27+j*2,17,31+j*2,j%2?shade:ink);
  r(1,34,4,3,ink);r(1,35,3,2,ivory);
  r(16,39,5,3,ink);r(17,39,3,2,ivory);r(20,39,1,2,gold);
  line(1,38,20,45,edge);line(1,39,20,46,deep);line(1,40,20,47,shade);
  line(23,22,27,23,ink);r(26,21,3,6,shade);r(27,22,1,4,sky);
  for(const i of [10,16,22])r(i,round(10+(i-9)*.38),2,1,gold);
  r(42,10,2,23,shade);r(42,11,1,18,edge);r(41,9,3,2,ink);
  r(44,18,1,12,deep);line(45,17,47,3,deep);
  for(const x of [30,47,81,99]){
    const y=55-round(x/8);
    line(x-8,y-8,x+7,y-10,edge);
    line(x-8,y-7,x+7,y-9,deep);
    oval(x-2,y,8,8,ink);oval(x,y,7,8,ink);oval(x,y,6,7,tire);
    for(let j=-4;j<5;j+=2){
      const z=round(Math.sqrt(49-j*j));
      r(x+j,y-z,1,1,hub);r(x+j,y+z,1,1,hub);
    }
    oval(x+1,y,4,5,hub);oval(x+1,y,3,4,olive);
    r(x, y-4,3,1,edge);r(x,y+3,3,1,shade);
    r(x-1,y-2,5,5,deep);r(x,y-1,3,3,sage);
    r(x-2,y,1,1,ivory);r(x+4,y,1,1,edge);
  }
  // Turntable and rear stabiliser
  r(109,32,3,11,shade);r(109,33,1,9,sage);r(107,43,7,2,deep);
  oval(76,31,17,4,shade);oval(76,29,16,4,olive);oval(76,28,13,3,edge);
  const runs=[];
  pixels.forEach((row,y)=>{
    for(let x=0;x<row.length;){
      let end=x+1;
      while(end<row.length && row[end]===row[x])end++;
      if(row[x])runs.push([x,y,end-x,1,row[x]]);
      x=end;
    }
  });
  return runs;
}

const ramp=[shade,deep,olive,sage,edge];
const domeRamp=['#5d7050','#85976d','#adbd90','#cad6ae','#e4e9c8','#f4f5dc'];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const LIGHT=[-.6,-.8];                      // upper-left, in screen space

function drum(r,cx,top,h,R,ry,{topColor=sage,seams=[],mark=null,markColor=gold}={}){
  for(let x=-R-1;x<=R+1;x++){
    const e=ry*Math.sqrt(Math.max(0,1-x*x/((R+1)*(R+1))));
    r(cx+x,round(top-e)-1,1,round(2*e)+h+3,ink);
  }
  for(let x=-R;x<=R;x++){
    const u=x/R,e=ry*Math.sqrt(1-u*u);
    r(cx+x,round(top+e),1,h+1,ramp[u<-.6?4:u<-.2?3:u<.25?2:u<.65?1:0]);
    r(cx+x,round(top-e),1,Math.max(1,round(2*e)),topColor);
    r(cx+x,round(top+e),1,1,u<.2?edge:sage);
  }
  for(const a of seams){
    const s=Math.sin(a);
    if(s>.15)r(cx+round(R*Math.cos(a)),round(top+ry*s)+1,1,h-1,shade);
  }
  if(mark!==null && Math.sin(mark)>.15){
    const x=round(R*Math.cos(mark)),y=round(top+ry*Math.sin(mark));
    r(cx+x-1,y+2,3,Math.max(1,h-3),markColor);
  }
}

// Radome: collar plus a lit hemisphere (fixed upper-left highlight).
function dome(r,cx,cy,R){
  drum(r,cx,cy-1,3,R,2,{topColor:deep});
  const c=cy-1;
  for(let j=-R-1;j<=1;j++)for(let i=-R-1;i<=R+1;i++){
    const d=Math.hypot(i,j);
    if(d>R+1.3)continue;
    if(d>R+.3){r(cx+i,c+j,1,1,ink);continue;}
    const nx=i/(R+.5),ny=j/(R+.5),nz=Math.sqrt(Math.max(0,1-nx*nx-ny*ny));
    const l=-.5*nx-.6*ny+.65*nz;
    r(cx+i,c+j,1,1,domeRamp[l>.9?5:l>.7?4:l>.45?3:l>.2?2:l>-.05?1:0]);
  }
}

function gun(r,mx,my,dx,dy,len,accent){
  const layer=new Map(),px=-dy,py=dx,lit=px*LIGHT[0]+py*LIGHT[1];
  const sgn=lit>=0?1:-1,k=.5+.5*Math.abs(lit);
  const put=(t,n,c)=>layer.set((round(my+dy*t+py*n)+512)*2048+round(mx+dx*t+px*n)+512,c);
  const paint=(t0,t1,w,colour)=>{
    for(let t=t0;t<=t1;t+=.5)for(let n=-w;n<=w;n+=.5)
      put(t,n,typeof colour==='function'?colour(n/w):colour);
  };
  const tone=boost=>u=>ramp[clamp(round(2.6+1.7*u*sgn*k-1.1*u*u+boost),0,4)];
  const parts=[[-3,8,4.2,0],[8,len-6,3.2,0],[len-6,len-4.5,3.8,.6]];
  for(const [a,b,w] of parts)paint(a-1,b+1,w+1,ink);
  paint(len-5,len+1,3.1,ink);
  for(const [a,b,w,boost] of parts)paint(a,b,w,tone(boost));
  for(let t=3;t<=7;t+=.5)for(const n of [-4,4])put(t,n*.9,deep);    // breech side plates
  paint(5,6.5,4.2,accent);                                           // accent band
  for(let t=len-15;t<=len-6.5;t+=.5)for(const n of [-1.3,1.3])put(t,n,shade);
  for(const t of [12,15,18])put(t,0,hub);                            // cooling slots
  for(const n of [-2,0,2]){                                          // bare barrels
    for(let t=len-4;t<=len;t+=.5)put(t,n,hub);
    put(len,n,edge);
  }
  layer.forEach((c,key)=>r(key%2048-512,((key/2048)|0)-512,1,1,c));
}

export function createTruck(accent='#b9e498'){
  const body=buildBody(), rest=-Math.PI*.82;
  let angle=rest,last=null;
  return function drawTruck(ctx,width,height,point=null,now=null){
    const left=width-119,top=height-61;
    const visible=point && point.x>=0 && point.x<=width && point.y>=0 && point.y<=height;
    const goal=visible?Math.atan2(Math.min(-1,point.y-top-18),point.x-left-76):rest;
    if(now===null)angle=rest;
    else angle+=(goal-angle)*(1-Math.exp(-Math.max(0,now-(last??now-33))/90));
    last=now;
    ctx.save();
    ctx.translate(left,top);
    const r=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h);};
    for(const run of body)r(...run);
    const dx=Math.cos(angle),dy=Math.sin(angle);
    const cx=76,len=round(31-3*Math.abs(dy));
    // Fixed pedestal, then the slewing head.
    drum(r,cx,20,7,9,3,{topColor:deep,seams:[.3,.5,.7].map(k=>k*Math.PI)});
    drum(r,cx,13,6,10,3,{topColor:sage,markColor:accent,mark:angle+Math.PI,
      seams:[0,1,2,3].map(k=>angle+Math.PI*(k/2+.25))});
    for(let a=-6;a<=6;a++)r(round(cx+a*dx),round(13+a*dy*.35),1,1,deep);   // gun rail on top
    // Gun sits forward of the axis, radome aft; whichever is nearer the viewer draws last.
    const mx=cx+round(3*dx),my=12+round(2*dy),bx=cx-round(5*dx),by=12-round(3*dy);
    if(dy>0){dome(r,bx,by,6);gun(r,mx,my,dx,dy,len,accent);}
    else{gun(r,mx,my,dx,dy,len,accent);dome(r,bx,by,6);}
    ctx.restore();
    return {x:left+mx+(len+1)*dx,y:top+my+(len+1)*dy,angle};
  };
}