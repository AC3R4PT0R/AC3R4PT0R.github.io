import { portfolio } from '../data/profile.js';

  function mount(w, { registry, open }) {
    const form=w.querySelector('form'),input=form.querySelector('input'),out=w.querySelector('.output');
    form.addEventListener('submit',e=>{
      e.preventDefault();const command=input.value.trim();const c=command.toLowerCase();input.value='';if(!c)return;
      if(c==='clear'){out.textContent='';return;}
      let ans='Unknown command. Type help.';
      if(c==='help')ans='help           Show commands\nls             List applications\nwhoami         User profile\nopen [app]     Open application\nclear          Clear terminal';
      else if(c==='ls')ans=registry.entries().map(([id,a])=>`${id.padEnd(10)} ${a.name}`).join('\n');
      else if(c==='whoami')ans=portfolio.name+' / '+portfolio.role;
      else if(c.startsWith('open ')){const id=c.slice(5).trim();if(registry.has(id)){open(id);ans='Opening '+registry.get(id).name;}else ans='Application not found.';}
      out.textContent+='> '+command+'\n'+ans+'\n\n';input.scrollIntoView({block:'nearest'});
    });
  }

export default { id: 'terminal', ...{label:'TERMINAL', name:'TERMINAL.EXE', icon:'<path d="M0 1H17V16H0ZM2 3V14H15V3Z" fill-rule="evenodd"/><path class="prompt" d="M4 5H6V7H8V9H6V11H4V9H6V7H4Z"/><rect class="cursor" x="9" y="10" width="4" height="2"/>'},
  render: () => `<div class="accent">ND.OS COMMAND INTERFACE</div><p>Type help to get started.</p><div class="output" role="log" aria-live="polite"></div><form class="term-input"><span>guest@nd:~$</span><input aria-label="Terminal command" autocomplete="off" spellcheck="false" autocapitalize="off"></form>`, mount
};
