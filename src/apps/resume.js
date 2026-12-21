import { portfolio } from '../data/profile.js';
import { record, label, link } from '../ui/components.js';


export default { id: 'resume', ...{label:'CV', name:'RESUME.PDF', icon:'<path d="M3 0H11V2H13V4H15V17H3ZM5 2V15H13V6H9V2Z" fill-rule="evenodd"/><g><rect class="doc-line" x="6" y="7" width="6" height="1.5"/><rect class="doc-line" x="6" y="10" width="6" height="1.5"/><rect class="doc-line" x="6" y="13" width="4" height="1.5"/></g>'},
  render: () => `${label('04 / DOCUMENT VIEWER')}<h2>Curriculum vitae_</h2>${record(portfolio.name,portfolio.role)}${record('Experience','Willshir / Software Developer')}${record('Education','North-West University / Information Technology')} ${portfolio.resumeUrl ? link(portfolio.resumeUrl,'OPEN CV PDF >') : '<p>Sample document preview. The final CV will be linked in the production website.</p>'}`
};
