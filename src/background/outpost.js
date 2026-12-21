import { skyPhase, outpost } from './outpost-config.js';

const colours = {
  dawn: ['#172328','#bf9068','#685a50','#414638','#ecbe8d'],
  day: ['#15251f','#648369','#3c5847','#2a4335','#c6daa3'],
  dusk: ['#171e22','#c27948','#714e40','#433c35','#ffcb76'],
  night: ['#0d161a','#304951','#283b40','#1d3031','#bed9ce']
};
// How strongly each phase tints the man-made structures.
const AMBIENT = { day:['#fff2cf',.04], dawn:['#ecbe8d',.24], dusk:['#c27948',.28], night:['#0d161a',.5] };
const LIT_RIM = { day:.22, dawn:.5, dusk:.55, night:.1 };    // sun-facing rim strength
const SHADOW_LEN = { day:.45, dawn:1.7, dusk:1.7, night:.5 };

const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
const hex = h => [1,3,5].map(i => parseInt(h.slice(i,i+2),16));
const mix = (a,b,t) => {
  const A = hex(a), B = hex(b);
  return '#' + A.map((v,i) => Math.round(v+(B[i]-v)*clamp(t,0,1)).toString(16).padStart(2,'0')).join('');
};
const BAYER = [[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]].map(r => r.map(v => (v+.5)/16));
const hash = (a,b) => { const s = Math.sin(a*12.9898+b*78.233)*43758.5453; return s-Math.floor(s); };

function pen(ctx) {
  const r = (x,y,a,b,c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x),Math.round(y),Math.round(a),Math.round(b));
  };
  const px = (x,y,c) => r(x,y,1,1,c);
  const line = (x,y,X,Y,c) => {
    const n = Math.max(1,Math.ceil(Math.hypot(X-x,Y-y)));
    for (let i=0;i<=n;i++) px(x+(X-x)*i/n,y+(Y-y)*i/n,c);
  };
  const spans = pts => {
    const ys = pts.map(p => p[1]), out = [];
    for (let j=Math.floor(Math.min(...ys)); j<Math.max(...ys); j++) {
      const row = j+.5, cuts = [];
      pts.forEach(([x,y],i) => {
        const [X,Y] = pts[(i+1)%pts.length];
        if ((y>row)!==(Y>row)) cuts.push(x+(X-x)*(row-y)/(Y-y));
      });
      cuts.sort((a,b) => a-b);
      for (let i=0;i+1<cuts.length;i+=2) out.push([j,Math.round(cuts[i]),Math.round(cuts[i+1])]);
    }
    return out;
  };
  const poly = (c,pts) => { for (const [j,a,b] of spans(pts)) r(a,j,b-a,1,c); };
  const disc = (cx,cy,R,c) => {
    for (let j=-R;j<=R;j++) { const s = Math.round(Math.sqrt(Math.max(0,R*R-j*j))); r(cx-s,cy+j,2*s+1,1,c); }
  };
  return { r, px, line, spans, poly, disc };
}

function geometry(w,h,phase) {
  const ground = h-9, depth = Math.min(96,h*.31), horizon = ground-depth*.63;
  const sx = w*.59, sy = phase==='night' ? h*.29 : phase==='day' ? h*.37 : horizon-depth*.24;
  const radius = Math.max(5,Math.floor(depth*.14));
  const bx = Math.round(w*.44), by = ground-3;
  const tx = bx-46, th = Math.floor(Math.min(h*.3,62));
  return { w,h,ground,depth,horizon,sx,sy,radius,bx,by,tx,th };
}

function palette(phase) {
  const [sky,haze,far,near,sun] = colours[phase], [ac,aa] = AMBIENT[phase];
  const t = c => mix(c,ac,aa);
  return {
    sky,haze,far,near,sun,t, dark: phase!=='day',
    ink:'#101a17', forest: mix('#182a23',near,.4), lamp:'#eab16b', rim: mix(sun,'#ffffff',.25),
    wallLit:t('#9aa78a'), wall:t('#74846f'), wallShade:t('#455546'),
    roofLit:t('#b0bd9f'), roof:t('#7f9079'), roofShade:t('#4b5c50'),
    metal:t('#556655'), metalLit:t('#8c9977'), road:t('#202b24')
  };
}

// Dithered gradient, drawn opaque and composited translucent so the page shows through.
function drawSky(ctx,g,P) {
  const { w,h,horizon,depth } = g, p = pen(ctx);
  const N = 9, bottom = Math.ceil(horizon+depth*.2);
  const stops = Array.from({length:N},(_,i) => mix(P.sky,P.haze,(i/(N-1))**1.6));
  for (let y=0;y<bottom;y++) {
    const t = y/bottom*(N-1), i = Math.min(N-2,Math.floor(t)), cov = (t-i-.45)/.55;
    p.r(0,y,w,1,stops[i]);
    if (cov>0) for (let x=0;x<w;x++) if (BAYER[y&3][x&3]<cov) p.px(x,y,stops[i+1]);
  }
  p.r(0,bottom,w,h-bottom,P.haze);
}

function drawCelestial(ctx,g,P,phase,rand) {
  const { w,h,horizon,depth,sx,sy,radius:R } = g, p = pen(ctx);
  if (P.dark) {
    ctx.globalAlpha = 1;
    if (phase==='night') {                       // milky way band
      for (let i=0;i<w*h/900;i++) {
        const along = rand()*w*1.2-w*.1, spread = (rand()+rand()+rand()-1.5)*h*.075;
        const y = horizon*.12+(along/w)*horizon*.5+spread;
        if (y<0 || y>horizon*.85) continue;
        ctx.globalAlpha = .05+rand()*.28*Math.max(0,1-Math.abs(spread)/(h*.1));
        p.px(along,y,mix(P.sky,'#a9ccd0',.75));
      }
    }
    for (let i=0;i<w*h/1900;i++) {
      const x = rand()*w, y = rand()*horizon*.91, big = rand()<.07;
      const c = rand()<.2 ? '#ffe9c8' : rand()<.3 ? '#cfe3ff' : '#d3e3cb';
      ctx.globalAlpha = big ? .9 : .17+rand()*.58;
      p.px(x,y,c);
      if (big) { ctx.globalAlpha = .35; p.px(x-1,y,c); p.px(x+1,y,c); p.px(x,y-1,c); p.px(x,y+1,c); }
    }
  }
  // Wide low-sun glow along the horizon.
  if (phase==='dawn' || phase==='dusk') {
    for (let k=0;k<5;k++) {
      const rx = w*(.45-k*.07), ry = depth*(.75-k*.12);
      ctx.globalAlpha = .07;
      for (let j=-Math.floor(ry);j<=ry;j++) {
        const a = rx*Math.sqrt(1-(j/ry)**2);
        p.r(sx-a,horizon+j-depth*.1,2*a,1,P.sun);
      }
    }
  }
  for (const [m,a] of [[3.4,.04],[2.4,.05],[1.6,.07]]) {
    ctx.globalAlpha = a;
    for (let j=-Math.floor(R*m);j<=R*m;j++) {
      const s = Math.sqrt((R*m)**2-j*j);
      p.r(sx-s,sy+j,2*s,1,P.sun);
    }
  }
  ctx.globalAlpha = 1;
  if (phase==='night') {                          // moon: shaded sphere with craters
    const craters = [[-.3,-.2,.2],[.25,.1,.24],[0,.5,.15],[-.5,.35,.13],[.45,-.4,.13],[-.1,-.55,.1]];
    for (let j=-R;j<=R;j++) for (let i=-R;i<=R;i++) {
      if (Math.hypot(i,j)>R+.2) continue;
      const nx = i/R, ny = j/R, nz = Math.sqrt(Math.max(0,1-nx*nx-ny*ny));
      const l = -.45*nx-.3*ny+.85*nz;
      let c = l>.6 ? P.sun : l>.35 ? mix(P.sun,P.sky,.22) : l>.1 ? mix(P.sun,P.sky,.45) : mix(P.sun,P.sky,.68);
      for (const [cx,cy,cr] of craters) if (Math.hypot(nx-cx,ny-cy)<cr) c = mix(c,P.sky,.3);
      p.px(sx+i,sy+j,c);
    }
  } else {
    const low = phase!=='day';
    for (let j=-R;j<=R;j++) {
      if (low && j>R*.1 && ((j+R)%4)<Math.min(3,Math.floor(j/(R*.28)))) continue;   // retro slats
      const b = Math.sqrt(R*R-j*j);
      p.r(sx-b,sy+j,2*b,1,mix(P.sun,P.haze,.28));
      const c = Math.sqrt(Math.max(0,(R-1.4)**2-j*j));
      p.r(sx-c,sy+j,2*c,1,j<-R*.35 ? mix(P.sun,'#ffffff',.4) : P.sun);
    }
  }
}

function ridges(ctx,p,g,P,phase,rand) {
  const { w,h,horizon,depth,sx } = g, litAmt = LIT_RIM[phase];
  const defs = [
    { col:mix(P.far,P.haze,.55), off:-.1, amp:1.05, ph:3,  mist:.5,  mesa:false },
    { col:P.far,                 off:.07, amp:1,    ph:10, mist:.35, mesa:true  },
    { col:P.near,                off:.22, amp:.8,   ph:17, mist:0,   mesa:false }
  ];
  for (const d of defs) {
    const ys = [];
    for (let x=0;x<=w;x++) {
      const q = x/depth+d.ph;
      let c = .15*Math.sin(q*4)+.06*Math.sin(q*9)+.024*Math.sin(q*26)+rand()*.018;
      if (d.mesa && Math.sin(q*1.7+1)>.55) c = Math.max(c,-.05);   // flat-topped mesas
      ys.push(Math.round(horizon+depth*(c*d.amp+d.off)));
    }
    const lit = mix(d.col,P.rim,litAmt);
    for (let x=0;x<w;x++) {
      const y = ys[x], next = ys[x+1], facing = x<sx ? next>y : next<y;
      p.r(x,y,1,h-y,d.col);
      if (facing) p.r(x,y,1,2,lit); else if (next===y) p.px(x,y,lit);
      if (y>(ys[x-1]??y) && rand()>.34) { ctx.globalAlpha=.22; p.r(x,y+2,1,2+rand()*3,P.haze); ctx.globalAlpha=1; }
    }
    if (d.mist) {                                  // valley haze
      const y0 = horizon+depth*d.off, y1 = horizon+depth*(d.off+.34);
      for (let y=Math.floor(y0);y<y1;y+=2) { ctx.globalAlpha = d.mist*((y-y0)/(y1-y0))**1.4; p.r(0,y,w,2,P.haze); }
      ctx.globalAlpha = 1;
    }
  }
}

function scrub(p,g,P,rand) {
  const { w,ground,depth } = g, top = mix(P.forest,P.far,.45);
  for (let x=0;x<w;x+=2) {
    const y = ground-depth*(.12+.035*Math.sin(x/27)+rand()*.04);
    p.r(x,y,2,ground-y+1,P.forest);
    p.r(x,y,2,1,top);
  }
  for (let x=4;x<w;x+=9+Math.floor(rand()*8)) {         // rounded bushes
    const R = 3+Math.floor(rand()*3), y = ground-depth*.11-rand()*depth*.05;
    p.disc(x,y,R,P.forest);
    p.r(x-R+1,y-R,R,1,top); p.px(x-R,y-R+1,top);
  }
  for (let i=0;i<w/14;i++) p.r(rand()*w,ground-5-rand()*5,2+rand()*2,2,mix(P.forest,'#0a100f',.4));  // rocks
}

function fence(p,g,P) {
  const { w,ground } = g, fy = ground-9;
  for (let y=fy;y<fy+7;y++) for (let x=0;x<w;x+=2) if (((x>>1)+y)&1) p.px(x,y,mix(P.metal,P.ink,.3));
  p.r(0,fy-1,w,1,P.metalLit); p.r(0,fy+7,w,1,P.metal);
  for (let x=3;x<w;x+=14) { p.r(x,fy-3,2,12,P.metal); p.px(x,fy-3,P.metalLit); }
}

function box(p,x,y,w,h,d,c) {
  const s = Math.round(d*.38);
  if (d) {
    p.poly(c.top,[[x,y],[x+w,y],[x+w-d,y-s],[x-d,y-s]]);
    p.poly(c.side,[[x-d,y-s],[x,y],[x,y+h],[x-d,y+h-s]]);
  }
  p.r(x,y,w,h,c.front);
  p.r(x,y,w,1,c.top);
  p.r(x+w-1,y,1,h,c.rim);
}

function tank(p,x,y,L,H,P) {
  const tones = [mix(P.metalLit,P.rim,.3),P.metalLit,P.metal,mix(P.metal,P.ink,.35),mix(P.metal,P.ink,.6)];
  const cap = H*.3;
  p.r(x+4,y+H-1,3,P.ink?4:4,P.wallShade); p.r(x+L-7,y+H-1,3,4,P.wallShade);   // saddles
  for (let j=0;j<H;j++) {
    const v = (j+.5)/H*2-1, inset = Math.round(cap*(1-Math.sqrt(Math.max(0,1-v*v))));
    p.r(x+inset-1,y+j,L-2*inset+2,1,P.ink);
    p.r(x+inset,y+j,L-2*inset,1,tones[Math.min(4,Math.floor(((j+.5)/H)**.9*5))]);
  }
  for (const f of [.33,.66]) p.r(x+L*f,y+1,1,H-2,mix(P.metal,P.ink,.45));
  p.r(x+3,y+1,L-8,1,mix(P.metalLit,P.rim,.5));
  p.r(x+L*.5-1,y-2,3,2,P.metal); p.r(x+L*.5,y-3,1,1,P.metalLit);               // hatch
}

function hangar(p,g,P) {
  const { bx,by } = g, W = 62, H = 12, Rz = 9, x0 = bx-30, x1 = x0+W, d = 14, cx = bx+1;
  const top = x => by-H-Rz*Math.sqrt(Math.max(0,1-((x+.5-cx)/(W/2))**2));
  const prof = [[x0,by],[x0,by-H]];
  for (let x=x0;x<=x1;x+=2) prof.push([x,top(x)]);
  prof.push([x1,by-H],[x1,by]);
  const S = p.spans(prof);
  for (let t=d;t>=1;t--) {                         // sweep the arch back and to the left
    const dy = Math.round(t*.38);
    for (const [j,a,b] of S) p.r(a-t,j-dy,b-a,1,P.wallShade);
    for (let x=x0;x<=x1;x++) {
      const u = (x-cx)/(W/2);
      let c = u>.3 ? P.roofLit : u>-.25 ? P.roof : P.roofShade;
      if (t%3===0) c = mix(c,P.roofShade,.38);
      p.r(x-t,Math.round(top(x))-dy,1,2,c);
    }
  }
  for (const [j,a,b] of S) p.r(a,j,b-a,1,P.wall);  // front face
  for (let x=x0+2;x<x1;x+=3) { const y = Math.round(top(x))+1; p.r(x,y,1,by-y,mix(P.wall,P.wallShade,.35)); }
  for (let x=x0;x<x1;x++) p.px(x,Math.round(top(x)),P.wallLit);
  p.r(x1-1,Math.round(top(x1-1)),1,by-Math.round(top(x1-1)),mix(P.wallLit,P.rim,.4));
  p.r(x0,by-2,W,2,P.wallShade);
  const dx0 = bx-24, dw = 22, dh = 11;               // roll-up door, half open
  p.r(dx0-1,by-dh-1,dw+2,dh+1,P.ink);
  p.r(dx0,by-dh,dw,4,mix(P.ink,P.wallShade,.2));
  for (let j=0;j<4;j++) p.r(dx0,by-dh+5+j*2,dw,1,j%2?P.metal:P.metalLit);
  p.r(dx0,by-dh+4,dw,1,P.wallShade);
  for (let i=0;i<dw;i+=2) { p.r(dx0+i,by-dh-3,2,2,i%4?P.ink:mix('#d3a64d',P.ink,.1)); }   // hazard header
  for (let i=0;i<4;i++) {                            // windows
    const wx = bx+8+i*5;
    p.r(wx-1,by-12,5,5,P.wallShade); p.r(wx,by-11,3,3,P.ink); p.px(wx+3,by-12,P.wallLit);
  }
  p.r(bx+8,by-6,19,1,P.wallShade);
}

function annex(p,g,P) {
  const { bx,by } = g, x = bx+32, c = { front:P.wall, top:P.roofLit, side:P.wallShade, rim:P.wallLit };
  box(p,x,by-15,22,15,6,c);
  p.r(x,by-15,22,2,P.roof); p.r(x,by-13,22,1,P.wallShade);                  // parapet
  box(p,x+3,by-19,7,4,3,{front:P.metal,top:P.metalLit,side:P.wallShade,rim:P.metalLit}); // AC unit
  for (let i=0;i<3;i++) p.r(x+4+i*2,by-18,1,2,P.ink);
  p.r(x+16,by-27,1,12,P.ink); p.r(x+14,by-24,5,1,P.ink); p.r(x+15,by-27,3,1,P.ink); // mast
  p.r(x+3,by-10,5,4,P.ink); p.r(x+4,by-9,3,2,P.wallShade);                   // window
  p.r(x+13,by-10,6,10,P.ink); p.r(x+14,by-9,4,9,mix(P.wallShade,P.ink,.3));  // door
  p.r(x,by-2,22,2,P.wallShade);
}

function container(p,x,y,P,col) {
  const c = { front:P.t(col), top:P.t(mix(col,'#ffffff',.25)), side:P.t(mix(col,'#000000',.45)), rim:P.t(mix(col,'#ffffff',.2)) };
  box(p,x,y,22,10,6,c);
  for (let i=2;i<21;i+=2) p.r(x+i,y+1,1,9,mix(c.front,c.side,.45));
  p.r(x,y+9,22,1,c.side);
}

function tower(p,g,P) {
  const { tx,by,th } = g, ink = P.ink, topY = by-th+6;
  p.ctx.globalAlpha = .45;                           // guy wires
  for (const s of [-1,1]) p.line(tx+s*1,by-th*.72,tx+s*38,by-1,ink);
  p.ctx.globalAlpha = 1;
  for (const s of [-1,1]) p.line(tx+s*6,by,tx+s*2,topY,ink);
  const n = 7;
  for (let j=0;j<n;j++) {                            // X-bracing between horizontal struts
    const ya = by-(by-topY)*j/n, yb = by-(by-topY)*(j+1)/n;
    const wa = 6-4*j/n, wb = 6-4*(j+1)/n;
    p.line(tx-wa,ya,tx+wb,yb,ink); p.line(tx+wa,ya,tx-wb,yb,ink);
    p.r(tx-wa,ya,wa*2+1,1,ink);
  }
  for (let y=topY;y<by;y+=3) p.px(tx+Math.round(2+4*(y-topY)/(by-topY))-1,y,P.metal);   // lit right leg
  p.r(tx-6,topY-2,13,2,P.metal); p.r(tx-6,topY-4,1,2,ink); p.r(tx+6,topY-4,1,2,ink); p.r(tx-6,topY-4,13,1,ink); // platform
  p.r(tx,by-th-5,1,topY-(by-th-5),ink);
  p.r(tx-5,by-th+1,11,1,ink); p.r(tx-5,by-th-1,2,5,P.metal); p.r(tx+4,by-th-1,2,5,P.metal);   // panel antennas
  p.r(tx-2,by-th-2,1,3,P.metal); p.r(tx+2,by-th-2,1,3,P.metal);
  p.r(tx+1,by-th-9,1,5,ink);
}

function lampPost(p,x,by,P) {
  p.r(x,by-30,2,30,P.ink); p.px(x+1,by-28,P.metal);
  p.r(x-3,by-32,8,3,P.ink); p.r(x-2,by-31,6,1,P.metalLit);
}

function acacias(p,g,P,rand) {
  const { w,ground,depth } = g, lit = mix(P.forest,P.rim,.28);
  for (const x of [w*.09,w*.19,w*.64,w*.93]) {
    const tall = depth*(.17+rand()*.19);
    p.r(x,ground-tall,2,tall,P.ink);
    for (let j=-2;j<=2;j++) {
      const xx = x+j*tall*.31, yy = ground-tall+Math.abs(j)*2;
      p.line(x,ground-tall*.45,xx,yy,P.ink);
      for (let k=-3;k<=3;k++) {                        // layered flat canopy
        const s = Math.round(7*Math.sqrt(1-(k/3.6)**2)), y = yy-1+Math.abs(k)>>1;
        p.r(xx-s,yy+Math.abs(k)*.3,s*2+1,1,P.ink);
      }
      p.r(xx-7,yy+1,15,2,P.ink); p.r(xx-5,yy-2,11,2,P.forest); p.r(xx-3,yy-3,6,1,lit);
    }
  }
}

function ground(p,g,P,rand) {
  const { w,h,ground:gy } = g;
  p.r(0,gy-4,w,6,P.ink);
  for (let x=0;x<w;x+=2) if (rand()<.55) p.r(x,gy-5-(rand()<.35?1:0),1,2,P.forest);   // grass tufts
  p.r(0,gy,w,1,P.metal);
  p.r(0,gy+1,w,h-gy-1,P.road);
  for (let i=0;i<w*(h-gy)/9;i++) p.px(rand()*w,gy+2+rand()*(h-gy-5),rand()<.5?mix(P.road,'#3a463c',.6):mix(P.road,P.ink,.45));
  for (let x=0;x<w;x+=25) p.r(x,gy+4,12,1,P.t('#555e47'));
  p.r(0,h-2,w,2,P.ink);
}

function shadows(ctx,p,g,P,phase) {
  const { sx,ground:gy,bx,tx,th,w } = g, L = SHADOW_LEN[phase];
  ctx.globalAlpha = phase==='night' ? .16 : .3;
  const cast = (x0,x1,ht) => {
    const dir = (x0+x1)/2<sx ? -1 : 1, len = ht*L*dir;
    p.poly(P.ink,[[x0,gy+1],[x1,gy+1],[x1+len,gy+7],[x0+len,gy+7]]);
  };
  cast(bx-30,bx+32,22); cast(bx+32,bx+54,16); cast(tx-1,tx+2,th);
  for (const x of [w*.09,w*.19,w*.64,w*.93]) cast(x-2,x+2,24);
  if (bx-88>4) cast(bx-88,bx-54,14);
  ctx.globalAlpha = 1;
}

const cache = new Map();
function layers(w,h,phase) {
  const key = w+'x'+h+':'+phase;
  let hit = cache.get(key);
  if (!hit) {
    const g = geometry(w,h,phase), P = palette(phase);
    let seed = 137; const rand = () => (seed=seed*16807%2147483647)/2147483647;
    const make = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
    const sky = make(), back = make(), front = make();
    drawSky(sky.getContext('2d'),g,P);
    drawCelestial(back.getContext('2d'),g,P,phase,rand);
    const fc = front.getContext('2d'), p = pen(fc);
    p.ctx = fc;
    ridges(fc,p,g,P,phase,rand);
    scrub(p,g,P,rand);
    fence(p,g,P);
    if (g.bx-118>6) tank(p,g.bx-118,g.by-12,24,9,P);
    if (g.bx-88>4) tank(p,g.bx-88,g.by-15,34,12,P);
    if (g.bx+110<w-125) { container(p,g.bx+62,g.by-10,P,'#a05a3a'); container(p,g.bx+62,g.by-20,P,'#3f6e73'); }
    annex(p,g,P);
    hangar(p,g,P);
    // Rooftop pedestal for the dish.
    p.r(g.bx+19,g.by-28,5,8,P.metal); p.r(g.bx+17,g.by-22,9,2,P.ink); p.r(g.bx+19,g.by-28,1,8,P.metalLit);
    tower(p,g,P);
    for (const x of lamps(g)) lampPost(p,x,g.by,P);
    acacias(p,g,P,rand);
    ground(p,g,P,rand);
    shadows(fc,p,g,P,phase);
    hit = { sky, back, front, g, P };
    cache.set(key,hit);
    if (cache.size>8) cache.delete(cache.keys().next().value);
  }
  return hit;
}
const lamps = g => [g.bx-66,g.bx+82].filter(x => x>6 && x<g.w-125);

function cloud(ctx,p,x,y,s,i,P) {
  const n = 4+i%3, bumps = [];
  for (let k=0;k<n;k++) {
    const rk = s*(.1+.09*hash(i,k));
    bumps.push([x+k*s/(n-1),y-rk*.55,rk]);
  }
  const top = Math.min(...bumps.map(b => b[1]-b[2]));
  const lit = mix(P.sun,'#ffffff',.3), mid = mix(P.haze,P.sun,.35), shade = mix(P.haze,P.sky,.4);
  for (let yy=Math.floor(top);yy<=y;yy++) {
    const iv = [];
    for (const [cx,cy,rk] of bumps) {
      const dy = yy-cy; if (Math.abs(dy)>rk) continue;
      const hw = Math.sqrt(rk*rk-dy*dy); iv.push([cx-hw,cx+hw]);
    }
    iv.sort((a,b) => a[0]-b[0]);
    const f = (yy-top)/Math.max(1,y-top), c = f<.28 ? lit : f<.7 ? mid : shade;
    let cur = null;
    for (const v of iv) {
      if (cur && v[0]<=cur[1]) cur[1] = Math.max(cur[1],v[1]);
      else { if (cur) p.r(cur[0],yy,cur[1]-cur[0],1,c); cur = [v[0],v[1]]; }
    }
    if (cur) p.r(cur[0],yy,cur[1]-cur[0],1,c);
  }
}

function dish(ctx,p,cx,cy,time,P) {
  const phi = time*.55, E = .6, ce = Math.cos(E), se = Math.sin(E), R = 10;
  const n = [Math.sin(phi)*ce,Math.cos(phi)*ce,se];
  const ux = Math.cos(phi), vx = se*Math.sin(phi), vz = -ce;
  const rim = k => Array.from({length:28},(_,i) => {
    const a = i/28*Math.PI*2;
    return [cx+k*R*(ux*Math.cos(a)+vx*Math.sin(a)),cy-k*R*(vz*Math.sin(a))];
  });
  const front = n[1]>0, F = [cx+R*.9*n[0],cy-R*.9*se];
  const struts = () => {
    for (const a of [0,1,2,3]) { const q = rim(1)[a*7]; p.line(q[0],q[1],F[0],F[1],P.metal); }
    p.r(F[0]-1,F[1]-1,3,2,P.metalLit);
  };
  if (!front) struts();
  p.poly(P.ink,rim(1.12));
  p.poly(front?P.metalLit:P.metal,rim(1));
  if (front) {
    p.poly(mix(P.metalLit,P.metal,.45),rim(.68));
    p.poly(mix(P.metalLit,P.metal,.7),rim(.3));
  } else {
    for (let a=0;a<6;a++) { const q = rim(1)[a*14%28]; p.line(cx,cy,q[0],q[1],mix(P.metal,P.ink,.4)); }
  }
  if (front) struts();
  p.r(cx-1,cy+1,3,2,P.ink);                        // hub
}

function windsock(p,wx,by,time,P) {
  p.r(wx,by-24,1,24,P.ink); p.r(wx-1,by-25,3,1,P.metal);
  for (let i=0;i<5;i++) {
    const sag = i*(.4+.3*Math.sin(time*1.3+i*.7)), h = 5-i*.8;
    p.r(wx+1+i*4,by-25+sag,4,h,i%2?P.t('#e9e2c3'):P.t('#d9733c'));
  }
}

function bird(p,x,y,flap,P) {
  p.px(x,y,P.ink);
  if (flap) { p.px(x-1,y-1,P.ink); p.px(x-2,y-1,P.ink); p.px(x+1,y-1,P.ink); p.px(x+2,y-1,P.ink); }
  else { p.px(x-1,y,P.ink); p.px(x-2,y+1,P.ink); p.px(x+1,y,P.ink); p.px(x+2,y+1,P.ink); }
}

export function landscape(ctx,w,h,time,phase,state={}) {
  const zones = geometry(w,h,phase);
  const out = { sx:zones.sx, sy:zones.sy, radius:zones.radius, bx:zones.bx, by:zones.by, tx:zones.tx, th:zones.th };
  if (w<1 || h<1) return out;
  const { sky,back,front,g,P } = layers(w,h,phase);
  const { bx,by,tx,th,horizon,depth,sx } = g, p = pen(ctx), lit = state.lights ?? P.dark;
  ctx.clearRect(0,0,w,h);
  ctx.globalAlpha = .75; ctx.drawImage(sky,0,0);
  ctx.globalAlpha = 1;   ctx.drawImage(back,0,0);
  if (P.dark) {                                    // a few twinkling stars
    for (let i=0;i<8;i++) {
      const tw = .5+.5*Math.sin(time*(1.3+i*.37)+i*5);
      ctx.globalAlpha = .15+.7*tw;
      p.px(hash(i,1)*w,hash(i,2)*horizon*.8,'#ffffff');
    }
    ctx.globalAlpha = 1;
  }
  ctx.globalAlpha = .55;
  for (let i=0;i<7;i++) {
    const k = .3+(i*7%11)*.095, x = (i*157+time*(1+i%3))%(w+160)-110, y = horizon-depth*k;
    cloud(ctx,p,x,y,(30+k*40)*(.8+(i%3)*.15),i,P);
  }
  ctx.globalAlpha = 1;
  ctx.drawImage(front,0,0);
  if (phase!=='night') for (let i=0;i<3;i++) {
    const x = (time*(8+i*3)+i*211)%(w+60)-30, y = horizon-depth*(1.1+i*.22)+Math.sin(time*.9+i)*3;
    ctx.globalAlpha = .75; bird(p,Math.round(x),Math.round(y),((time*4+i)|0)&1,P);
  }
  ctx.globalAlpha = 1;
  if (lit) {
    for (let i=0;i<4;i++) p.r(bx+8+i*5,by-11,3,3,P.lamp);                    // hangar windows
    for (let j=0;j<4;j++) p.r(bx-24+j*5,by-10,3,2,'#e9b765');                // door bulbs
    p.r(bx+35,by-10,5,4,P.lamp);                                              // annex window
    ctx.globalAlpha = .12; p.disc(bx+33,by-8,9,P.lamp); p.disc(bx+10,by-9,13,P.lamp);
    for (const x of lamps(g)) {                                               // floodlight cones
      ctx.globalAlpha = .1; p.poly(P.lamp,[[x,by-30],[x+3,by-30],[x+26,by+3],[x-24,by+3]]);
      ctx.globalAlpha = .22; p.disc(x+1,by-30,4,P.lamp);
      ctx.globalAlpha = 1;   p.r(x-2,by-30,6,1,'#ffe3a8');
    }
    ctx.globalAlpha = 1;
  }
  dish(ctx,p,bx+21,by-36,time,P);
  const blink = time%3<.6;
  p.r(tx-1,by-th-6,3,2,blink?'#ff8560':'#873c34');
  if (blink && P.dark) { ctx.globalAlpha = .25; p.disc(tx,by-th-5,5,'#ff8560'); ctx.globalAlpha = 1; }
  if (g.bx+110<w-125) windsock(p,bx+96,by,time,P);
  if (state.signal>=0 && state.signal<1800) {
    for (let i=0;i<3;i++) {
      const age = (state.signal-i*260)/1200;
      if (age<0 || age>1) continue;
      ctx.globalAlpha = 1-age;
      for (let j=0;j<100;j++) {
        const a = j*Math.PI/50;
        p.px(tx+Math.cos(a)*age*38,by-th-5+Math.sin(a)*age*38,'#c6f7a1');
      }
    }
    ctx.globalAlpha = 1;
  }
  return out;
}

export function createOutpost(anchor,blocked,controls){
  const layer=document.createElement('canvas');
  layer.setAttribute('aria-hidden','true');
  layer.className='outpost-layer';
  anchor.parentNode?.insertBefore(layer,anchor);
  const ctx=layer.getContext('2d');
  let timer,seconds=0,phase=null,lights,signal=-Infinity;
  const current=()=>phase || skyPhase();
  function refresh(){
    clearTimeout(timer);
    if(document.hidden)return;
    const animate=outpost.animateScenery && !blocked();
    const age=performance.now()-signal;
    const pulse=animate && age<1800;
    const zones=landscape(ctx,layer.width,layer.height,seconds,current(),{lights,signal:pulse?age:-1});
    controls.scenery(zones);
    const delay=pulse?50:animate?200:60000;
    if(animate) seconds+=delay/1000;
    timer=setTimeout(refresh,delay);
  }
  return {
    resize(){
      layer.style.cssText=anchor.style.cssText;
      layer.width=anchor.width;layer.height=anchor.height;
      refresh();
    },
    refresh,
    sky(){
      phase=phase===null ? (current()==='night'?'day':'night') : null;
      refresh();
    },
    lights(){lights=!(lights ?? (current()!=='day'));refresh();},
    pulse(){signal=performance.now();refresh();},
    dispose(){clearTimeout(timer);layer.remove();}
  };
}