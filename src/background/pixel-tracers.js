// Cosmetic canvas streaks. Two short bursts per crossing, no hit or damage logic.
export const tracers = { enabled: true, count: 6, spacing: 82, life: 390 };
export function createStreaks(){
  let sparks=[], next=0, index=0;
  return {
    reset(){ sparks=[]; next=0; index=0; },
    draw(ctx, muzzle, jet, now, progress, w, h){
      if(!tracers.enabled || !jet || jet.x<0 || jet.x>w || jet.y<0 || jet.y>h){
        sparks=[];
        return;
      }
      const start=progress<0.54 ? 0.23 : 0.58;
      if(start!==next){next=start;index=0;}
      const {x,y,angle}=muzzle;
      if(progress>=start && index<tracers.count && now >= (sparks.at(-1)?.born ?? -Infinity)+tracers.spacing){
        const gap=Math.hypot(jet.x-x,jet.y-y);
        const tilt=(start<0.5 ? 1 : -1)*(0.13+index%3*0.025);
        if(gap<=60) return;
        sparks.push({x,y,dx:Math.cos(angle+tilt),dy:Math.sin(angle+tilt),
          length:Math.min(gap*.72,w*.42),born:now});
        index++;
      }
      sparks=sparks.filter(s=>now-s.born<tracers.life);
      ctx.save();
      for(const s of sparks){
        const age=(now-s.born)/tracers.life;
        const length=age*s.length;
        for(let i=0;i<9 && i<=length;i++){
          const px=Math.round(s.x+s.dx*(length-i)), py=Math.round(s.y+s.dy*(length-i));
          // Blank a generous circle around the entire sprite, including during a loop.
          if((px-jet.x)**2+(py-jet.y)**2<34**2) continue;
          ctx.globalAlpha=Math.min(1,(1-age)*3)*(1-i/11);
          ctx.fillStyle=i<2?'#fff3b8':'#ff9146';
          ctx.fillRect(px,py,1,1);
        }
      }
      ctx.restore();
    }
  };
}
