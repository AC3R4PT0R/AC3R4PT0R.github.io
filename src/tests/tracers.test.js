import test from 'node:test';
import assert from 'node:assert/strict';
import { createTruck } from '../src/background/cram-truck.js';
import { createStreaks } from '../src/background/pixel-tracers.js';
import { config } from '../src/background/background-config.js';
import { position } from '../src/background/flight-paths.js';

test('streak pixels stay outside the jet on both headings and all paths',()=>{
  for(const [w,h] of [[390,560],[480,240],[960,460],[320,145]]){
    for(const [type,duration] of Object.entries(config.duration)){
      for(const reverse of [true,false]){
        const truck=createTruck(), streaks=createStreaks();
        let pixels=0;
        for(let t=0;t<duration;t+=16){
          const p=position(type,t/duration,w,h-Math.min(70,h*.30),reverse);
          const ctx={save(){},restore(){},translate(){},fillRect(){}};
          const muzzle=truck(ctx,w,h,p,t);
          ctx.fillRect=(x,y)=>{
            assert.ok(Math.hypot(x-p.x,y-p.y)>=34);
            pixels++;
          };
          streaks.draw(ctx,muzzle,p,t,t/duration,w,h);
        }
        assert.ok(pixels>0,JSON.stringify({w,h,type,reverse}));
      }
    }
  }
});
