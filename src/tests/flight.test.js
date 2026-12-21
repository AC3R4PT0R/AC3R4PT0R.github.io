import test from 'node:test';
import assert from 'node:assert/strict';
import { chooseFlight, position } from '../src/background/flight-paths.js';
import { startBackground } from '../src/background/background-manager.js';
import { config } from '../src/background/background-config.js';

test('weighted flight selection', () => {
  assert.deepEqual([0,.499,.5,.799,.8,.999].map(v=>chooseFlight(()=>v)),['flyby','flyby','loop','loop','climb','climb']);
});
test('all paths continuous across tablet, phone and desktop sizes', () => {
  for(const [w,h] of [[390,640],[720,400],[320,120]]) {
    for(const type of Object.keys(config.duration)) for(const reverse of [true,false]) {
      const at = u=>position(type,u,w,h,reverse);
      assert.equal(at(0).x,reverse?w+50:-50);
      assert.ok(Math.abs(at(1).x-(reverse?-50:w+50))<.001);
      for(let i=1;i<=1000;i++){
        const a=at((i-1)/1000), b=at(i/1000);
        assert.ok(Math.hypot(a.x-b.x,a.y-b.y)<4);
      }
    }
  }
});
test('canvas draws, stops for motion and tab changes, cleans up', t=>{
  let frame,listener,toggle,draws=0;
  const ctx=new Proxy({drawImage(){draws++}}, {get:(obj,k)=>obj[k]??(()=>{})});
  const layer={style:{},getContext:()=>ctx,setAttribute(){},remove(){}};
  const buttons={};
  const button=()=>({style:{},dataset:{},setAttribute(){},addEventListener(type,fn){this[type]=fn},remove(){delete buttons[this.dataset.outpost]}});
  const desktop={append(b){buttons[b.dataset.outpost]=b},querySelector:()=>({offsetHeight:40,after(){}}),clientWidth:1200,clientHeight:800};
  const prefs={subscribe(fn){toggle=fn;return ()=>{};}};
  Object.assign(globalThis,{document:{hidden:false,createElement:tag=>tag==='button'?button():layer,addEventListener:(k,fn)=>listener=fn,removeEventListener(){}},
    getComputedStyle:()=>({getPropertyValue:()=>''}),ResizeObserver:class{observe(){}disconnect(){}},
    requestAnimationFrame(fn){frame=fn;return 1},cancelAnimationFrame(){frame=null}});
  config.preview='loop';
  const dispose=startBackground(desktop,prefs);
  frame(performance.now()+500);
  assert.equal(draws,1);
  assert.equal(Object.keys(buttons).length,6);
  for(const id of ['sky','tower','base','truck','jet','dish']) buttons[id].click();
  assert.ok(frame);
  assert.equal(layer.style.pointerEvents,'none');
  prefs.disabled=true;toggle();assert.equal(frame,null);
  prefs.disabled=false;toggle();assert.ok(frame);
  document.hidden=true;listener();assert.equal(frame,null);
  document.hidden=false;listener();assert.ok(frame);
  dispose();assert.equal(frame,null);assert.equal(Object.keys(buttons).length,0);
  config.preview=null;
});
