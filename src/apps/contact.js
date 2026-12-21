import { portfolio } from '../data/profile.js';
import { record, label, link } from '../ui/components.js';


export default { id: 'contact', ...{label:'CONTACT', name:'CONTACT.SYS', icon:'<rect x="0" y="5" width="17" height="11" opacity=".6"/><rect class="envelope-letter" x="4" y="4" width="9" height="9" fill="var(--fg)"/><path d="M0 7L8.5 12L17 7V16H0Z"/><path class="envelope-flap" d="M0 5H17L8.5 12Z" stroke="var(--bg)" stroke-width=".7"/>'},
  render: () => `${label('05 / COMMUNICATIONS')}<h2>Contact_</h2>${record('EMAIL',portfolio.email || 'Professional email placeholder')}${record('GITHUB',portfolio.github || 'Profile link to be configured')}${record('LINKEDIN',portfolio.linkedin || 'Profile link to be configured')}${portfolio.email ? link('mailto:'+portfolio.email,'EMAIL') : ''}${portfolio.github ? link(portfolio.github,'GITHUB') : ''}${portfolio.linkedin ? link(portfolio.linkedin,'LINKEDIN') : ''}`
};
