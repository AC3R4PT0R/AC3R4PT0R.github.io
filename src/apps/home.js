import { portfolio } from '../data/profile.js';
import { esc, label, action } from '../ui/components.js';


export default { id: 'home', width: 490, height: 315, ...{label:'HOME', name:'WELCOME.EXE', icon:'<g class="house"><path d="M0 8H2V6H4V4H6V2H8V0H10V2H12V4H14V6H16V8H17V10H15V16H10V11H7V16H2V10H0Z"/></g>'},
  render: () => `${label('▦ SYSTEM / USER INTRODUCTION')}<h1>${esc(portfolio.name.toUpperCase())}<span class="accent">_</span></h1><div class="accent">${esc(portfolio.role.toUpperCase())}</div><p>Welcome to my personal digital workstation. Explore my projects, skills and professional experience.</p>${action('projects','EXPLORE WORK >')} ${action('resume','VIEW CV')}`
};
