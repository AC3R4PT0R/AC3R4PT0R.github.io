import { projects } from '../data/projects.js';
import { esc, label } from '../ui/components.js';


const icon = `
  <path
    d="M1 3H7V5H16V15H1Z"
    opacity=".7"
  />

  <rect
    class="folder-file"
    x="5"
    y="4"
    width="8"
    height="9"
    fill="var(--fg)"
  />

  <path
    class="folder-front"
    d="M0 8H17V16H0Z"
  />
`;


export default {
  id: 'projects', name: 'PROJECTS', label: 'PROJECTS', icon,
  folder: true,
  render: () => `
    <div class="launch-header"><span>PROJECTS</span><span>${String(projects.length).padStart(2,'0')}</span></div>
    <div class="project-icons"></div>`
};

export const projectApps = projects.map(project => ({
  id: project.id,
  label: project.label,
  name: project.title.toUpperCase().replaceAll(' ', '_') + '.EXE',
  icon: project.icon || icon,
  render: () => renderProjectDetails(project),
  ...project.app,
  parent: 'projects',
  showInLauncher: false
}));

function getTechnologies(project) {
  if (Array.isArray(project.technologies)) {
    return project.technologies;
  }

  return String(project.technologies ?? '')
    .split(',')
    .map(technology => technology.trim())
    .filter(Boolean);
}


function renderTechnologies(project) {
  const technologies = getTechnologies(project);

  return `
    <span class="project-technologies">

      ${technologies.map(technology => `
        <span class="project-technology">
          ${esc(technology)}
        </span>
      `).join('')}

    </span>
  `;
}


function renderFeatures(project) {
  if (!project.features?.length) {
    return '';
  }

  return `
    <section class="project-detail-section">

      ${label('KEY FEATURES')}

      <ul>
        ${project.features.map(feature => `
          <li>${esc(feature)}</li>
        `).join('')}
      </ul>

    </section>
  `;
}


function renderChallenges(project) {
  if (!project.challenges?.length) {
    return '';
  }

  return `
    <section class="project-detail-section">

      ${label('TECHNICAL CHALLENGES')}

      ${project.challenges.map(challenge => `
        <div>

          <h3>${esc(challenge.title)}</h3>

          <p>${esc(challenge.solution)}</p>

        </div>
      `).join('')}

    </section>
  `;
}


function renderLinks(project) {
  if (!project.links) {
    return '';
  }

  const names = {
    website: 'WEBSITE',
    github: 'GITHUB',
    playStore: 'GOOGLE PLAY',
    appStore: 'APP STORE',
    demo: 'LIVE DEMO'
  };

  const links = Object.entries(project.links)
    .filter(([, url]) => {
      return typeof url === 'string' &&
        /^https?:\/\//i.test(url);
    });

  if (!links.length) {
    return '';
  }

  return `
    <section class="project-detail-section">

      ${label('EXTERNAL LINKS')}

      <div class="project-links">

        ${links.map(([key, url]) => `
          <a
            class="projects-button"
            href="${esc(url)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            [ ${esc(names[key] ?? key)} ↗ ]
          </a>
        `).join('')}

      </div>

    </section>
  `;
}


function renderProjectInformation(project) {
  const information = [
    ['Role', project.role],
    ['Category', project.category],
    ['Status', project.status],
    ['Development Period', project.period],
    ['Source Code', project.source],
    [
      'Platforms',
      Array.isArray(project.platforms)
        ? project.platforms.join(' / ')
        : project.platforms
    ]
  ];

  const available = information.filter(
    ([, value]) => value
  );

  if (!available.length) {
    return '';
  }

  return `
    <section class="project-detail-section">

      ${label('PROJECT INFORMATION')}

      ${available.map(([name, value]) => `
        <div class="record">

          ${esc(name)}

          <small>${esc(value)}</small>

        </div>
      `).join('')}

    </section>
  `;
}


function renderProjectDetails(project) {
  return `
    <div class="project-details">

      ${label('PROJECTS / ' + esc(project.summary))}
      <h2 class="project-detail-title">
        ${esc(project.title)}_
      </h2>

      ${renderTechnologies(project)}

      <section class="project-detail-section">

        ${label('PROJECT OVERVIEW')}

        <p>${esc(project.description)}</p>

      </section>

      ${renderProjectInformation(project)}

      ${project.contribution ? `
        <section class="project-detail-section">

          ${label('MY CONTRIBUTION')}

          <p>${esc(project.contribution)}</p>

        </section>
      ` : ''}

      ${renderFeatures(project)}

      ${renderChallenges(project)}

      ${renderLinks(project)}

    </div>
  `;
}


