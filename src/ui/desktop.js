export function initialiseDesktop(preferences) {
  const glyphs = {N:['10001','11001','10101','10011','10001','10001','10001'],D:['11110','10001','10001','10001','10001','10001','11110'],'.':['00000','00000','00000','00000','00000','00000','00100'],O:['01110','10001','10001','10001','10001','10001','01110'],S:['01111','10000','10000','01110','00001','00001','11110']};
  function logo() {
    let mark = '';
    [...'ND.OS'].forEach((c,i)=>glyphs[c].forEach((line,y)=>[...line].forEach((b,x)=>{if(b==='1')mark+=`<rect x="${i*36+x*6}" y="${y*6}" width="4" height="4" fill="currentColor"/>`;})));
    return `<svg viewBox="0 0 176 42" aria-hidden="true" shape-rendering="crispEdges">${mark}</svg>`;
  }
  document.querySelector('#wall-logo').innerHTML = logo();
  document.querySelector('#boot-logo').innerHTML = logo();

  function clock(){document.querySelector('#clock').textContent=new Date().toLocaleTimeString('en-ZA',{hour:'2-digit',minute:'2-digit',hour12:false});}
  clock();setInterval(clock,15000);
  const boot=document.querySelector('#boot');
  function finishBoot(){if(boot.hidden||boot.classList.contains('done'))return;boot.classList.add('done');setTimeout(()=>{boot.hidden=true;},180);}
  if(preferences.reduced||preferences.disabled){boot.hidden=true;}else{setTimeout(finishBoot,700);boot.addEventListener('click',finishBoot);}
}
