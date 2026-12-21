import { portfolio } from '../data/profile.js';
import { esc, record, label } from '../ui/components.js';

const stylesheet = document.createElement('link');

stylesheet.rel = 'stylesheet';
stylesheet.href = new URL('../../css/about.css', import.meta.url).href;

document.head.appendChild(stylesheet);

const icon = `
  <g class="person">
    <path d="M5 1H12V3H14V8H12V10H5V8H3V3H5ZM3 12H14V14H17V17H0V14H3Z"/>
    <rect x="5" y="5" width="2" height="2" fill="var(--bg)"/>
    <rect x="10" y="5" width="2" height="2" fill="var(--bg)"/>
  </g>
`;


const profile = {
  focus: 'Mobile, Web and Backend Development',
  university: 'North-West University',
  status: 'Currently Employed',
  started: 'February 2025',
  timezone: 'SAST (UTC+02:00)'
};


const introduction = [
  `I'm a South African software developer with a background in
   Information Technology and a passion for building practical,
   reliable and efficient software solutions.`,

  `My experience spans mobile application development, web development,
   backend services, cloud infrastructure and database management.
   I enjoy working across the entire software development lifecycle,
   from initial system design to deployment and ongoing maintenance.`,

  `I have a particular interest in real-time systems, automation,
   geospatial applications and interactive digital experiences.
   I enjoy exploring new technologies and finding creative ways
   to solve complex problems.`
];


const education = [
  {
    year: '2024',
    qualification: 'BSc Honours in Information Technology'
  },
  {
    year: '2020 - 2023',
    qualification: 'BSc Information Technology'
  }
];


const philosophy = [
  'Write clean, readable and maintainable code.',
  'Design modular and reusable components.',
  'Prioritise performance, reliability and user experience.',
  'Automate repetitive and unnecessary processes.',
  'Take ownership from development to deployment.',
  'Continuously learn, adapt and improve.'
];


const interests = [
  'Mobile Development',
  'Web Development',
  'Cloud Computing',
  'Artificial Intelligence',
  'Automation',
  'Geospatial Systems',
  'Game Development',
  'Data Visualisation',
  'Backend Architecture',
  'UI/UX Design'
];


const currentlyWorkingOn = [
  'Developing and maintaining cross-platform mobile applications.',
  'Improving cloud infrastructure and backend services.',
  'Exploring interactive web experiences and procedural animations.',
  'Building personal software projects and experimenting with new technologies.'
];


const personal = `
  Outside of software development, I enjoy fitness, exploring new
  technologies and experimenting with creative programming. I am
  particularly interested in interactive simulations, animations
  and game development, where I can combine technical problem-solving
  with creativity.
`;


function getExperience() {
  const start = new Date(2025, 1, 1);
  const now = new Date();

  const totalMonths =
    (now.getFullYear() - start.getFullYear()) * 12 +
    (now.getMonth() - start.getMonth());

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const parts = [];

  if (years > 0) {
    parts.push(`${years} ${years === 1 ? 'year' : 'years'}`);
  }

  if (months > 0) {
    parts.push(`${months} ${months === 1 ? 'month' : 'months'}`);
  }

  return parts.join(' ') || 'Less than a month';
}


function renderList(items) {
  return `
    <ul class="about-list">
      ${items.map(item => `
        <li>${esc(item)}</li>
      `).join('')}
    </ul>
  `;
}


function renderProfile() {
  return `
    <section class="about-section">

      ${label('01 / USER PROFILE')}

      <h2>About me_</h2>

      <p>
        ${esc(portfolio.name)} / ${esc(portfolio.role)}
      </p>

      ${record('Location', portfolio.location)}
      ${record('Time Zone', profile.timezone)}
      ${record('Focus', profile.focus)}
      ${record('Experience', getExperience())}
      ${record('Developer Since', profile.started)}
      ${record('Education', profile.university)}
      ${record('Status', profile.status)}

    </section>
  `;
}


function renderIntroduction() {
  return `
    <section class="about-section">

      ${label('02 / INTRODUCTION')}

      ${introduction.map(paragraph => `
        <p>${esc(paragraph.trim())}</p>
      `).join('')}

    </section>
  `;
}


function renderEducation() {
  return `
    <section class="about-section">

      ${label('03 / EDUCATION')}

      <h3>${esc(profile.university)}</h3>

      ${education.map(item =>
        record(item.year, item.qualification)
      ).join('')}

    </section>
  `;
}


function renderPhilosophy() {
  return `
    <section class="about-section">

      ${label('04 / DEVELOPMENT PHILOSOPHY')}

      ${renderList(philosophy)}

    </section>
  `;
}


function renderInterests() {
  return `
    <section class="about-section">

      ${label('05 / AREAS OF INTEREST')}

      <div class="about-tags">

        ${interests.map(interest => `
          <span class="about-tag">
            ${esc(interest)}
          </span>
        `).join('')}

      </div>

    </section>
  `;
}


function renderCurrentWork() {
  return `
    <section class="about-section">

      ${label('06 / CURRENTLY WORKING ON')}

      ${renderList(currentlyWorkingOn)}

    </section>
  `;
}


function renderPersonal() {
  return `
    <section class="about-section">

      ${label('07 / BEYOND THE CODE')}

      <p>${esc(personal.trim())}</p>

    </section>
  `;
}


export default {
  id: 'about',
  label: 'ABOUT',
  name: 'ABOUT.TXT',
  icon,

  render: () => `
    <div class="about-page">

      ${renderProfile()}
      ${renderIntroduction()}
      ${renderEducation()}
      ${renderPhilosophy()}
      ${renderInterests()}
      ${renderCurrentWork()}
      ${renderPersonal()}

    </div>
  `
};