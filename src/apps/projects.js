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


const styles = `
  .projects-page {
    display: flex;
    flex-direction: column;
    gap: 20px;
    padding-bottom: 24px;
  }

  .projects-page [hidden] {
    display: none !important;
  }

  .projects-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
  }

  .projects-header h2 {
    margin: 0;
  }

  .projects-toolbar {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
  }

  .projects-search {
    flex: 1;
    min-width: 120px;
    background: transparent;
    border: 1px solid var(--line);
    padding: 12px;
    color: var(--fg);
    font-family: inherit;
    font-size: 12px;
  }

  .projects-search:focus {
    border-color: var(--accent);
    outline: none;
  }

  .projects-button {
    background: transparent;
    border: 1px solid var(--line);
    color: var(--fg);
    padding: 12px 16px;
    font-family: inherit;
    font-size: 11px;
    cursor: pointer;
    transition: background 150ms steps(3);
  }

  .projects-button:hover,
  .projects-button.active {
    background: var(--highlight);
    border-color: var(--accent);
    color: var(--accent);
  }

  .projects-information {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 10px;
    color: var(--muted);
    font-size: 11px;
    letter-spacing: 1px;
  }

  .projects-directory {
    display: grid;
    grid-template-columns: repeat(
      auto-fill,
      minmax(min(100%, 300px), 1fr)
    );
    gap: 20px;
  }

  .project-card {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 18px;
    padding: 24px;
    min-width: 0;
    text-align: left;
    background: transparent;
    color: var(--fg);
    border: 1px solid var(--line);
    font-family: inherit;
    cursor: pointer;

    transition:
      transform 150ms steps(3),
      box-shadow 150ms steps(3),
      background 150ms steps(3);
  }

  .project-card:hover {
    transform: translate(-4px, -4px);
    background: var(--highlight);
    border-color: var(--accent);
    box-shadow: 5px 5px 0 var(--line);
  }

  .project-card:active {
    transform: translate(0, 0);
    box-shadow: none;
  }

  .project-card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    gap: 12px;
  }

  .project-number {
    font-size: 11px;
    color: var(--muted);
    letter-spacing: 1px;
  }

  .project-status {
    font-size: 10px;
    color: var(--accent);
    text-transform: uppercase;
  }

  .project-folder {
    display: grid;
    place-items: center;
    width: 100%;
    min-height: 120px;
    color: var(--accent);
    perspective: 400px;

    background-image:
      radial-gradient(
        var(--line) 0.7px,
        transparent 0.7px
      );

    background-size: 12px 12px;
  }

  .project-folder svg {
    width: 85px;
    height: 85px;
    overflow: visible;
    shape-rendering: crispEdges;

    transition: transform 200ms steps(4);
  }

  .project-folder-document {
    transition: transform 200ms steps(4);
  }

  .project-folder-cover {
    transform-box: fill-box;
    transform-origin: bottom;
    transition: transform 200ms steps(4);
  }

  .project-card:hover .project-folder svg {
    transform: translateY(-5px);
  }

  .project-card:hover .project-folder-document {
    transform: translateY(-3px);
  }

  .project-card:hover .project-folder-cover {
    transform: skewX(-12deg) scaleY(0.75);
  }

  .project-content {
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 100%;
  }

  .project-title {
    font-size: 17px;
    font-weight: bold;
  }

  .project-summary {
    font-size: 12px;
    color: var(--muted);
    line-height: 1.7;
  }

  .project-technologies {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
  }

  .project-technology {
    border: 1px solid var(--line);
    padding: 6px 9px;
    font-size: 10px;
    color: var(--fg);
  }

  .project-open {
    margin-top: auto;
    padding-top: 14px;
    border-top: 1px dashed var(--line);
    width: 100%;
    font-size: 11px;
    color: var(--accent);
  }

  .projects-directory.list-view {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .list-view .project-card {
    flex-direction: row;
    align-items: center;
    padding: 16px;
  }

  .list-view .project-folder {
    width: 60px;
    min-width: 60px;
    min-height: 60px;
    background: none;
  }

  .list-view .project-folder svg {
    width: 48px;
    height: 48px;
  }

  .list-view .project-card-header {
    display: none;
  }

  .list-view .project-open {
    width: auto;
    margin: 0;
    border: none;
    padding: 0;
    white-space: nowrap;
  }

  .list-view .project-technologies {
    display: none;
  }

  .project-details {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  .project-detail-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
  }

  .project-detail-title {
    margin: 0;
    font-size: clamp(22px, 4vw, 34px);
  }

  .project-detail-section {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding-top: 20px;
    border-top: 1px dashed var(--line);
  }

  .project-detail-section p {
    margin: 0;
    line-height: 1.8;
  }

  .project-detail-section ul {
    display: flex;
    flex-direction: column;
    gap: 12px;
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .project-detail-section li {
    font-size: 13px;
    line-height: 1.7;
    color: var(--muted);
  }

  .project-detail-section li::before {
    content: "> ";
    color: var(--accent);
  }

  .project-links {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }

  .project-links a {
    text-decoration: none;
  }

  .projects-empty {
    border: 1px dashed var(--line);
    padding: 40px 20px;
    text-align: center;
    color: var(--muted);
    font-size: 12px;
  }

  @media (max-width: 600px) {
    .projects-page {
      gap: 16px;
    }

    .projects-directory {
      gap: 14px;
    }

    .project-card {
      padding: 18px;
    }

    .project-folder {
      min-height: 100px;
    }

    .project-folder svg {
      width: 70px;
      height: 70px;
    }

    .list-view .project-open {
      display: none;
    }

    .projects-button {
      padding: 10px;
    }

    .projects-search {
      flex-basis: 100%;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .project-card,
    .project-folder svg,
    .project-folder-cover,
    .project-folder-document {
      transition: none;
    }

    .project-card:hover {
      transform: none;
    }
  }
`;


function renderFolder() {
  return `
    <span class="project-folder">

      <svg
        viewBox="0 0 32 32"
        fill="currentColor"
        aria-hidden="true"
      >

        <path
          d="M2 6H13V8H30V27H2Z"
          opacity="0.55"
        />

        <g class="project-folder-document">

          <path
            d="M7 5H21V7H24V23H7Z"
            fill="var(--fg)"
          />

          <path
            d="M10 9H20V10H10Z
               M10 12H21V13H10Z
               M10 15H18V16H10Z"
            fill="var(--bg)"
          />

        </g>

        <path
          class="project-folder-cover"
          d="M1 13H31V28H1Z"
        />

      </svg>

    </span>
  `;
}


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


function renderProjectCard(project, index) {
  const number = String(index + 1).padStart(2, '0');

  return `
    <button
      type="button"
      class="project-card"
      data-project="${index}"
    >

      <span class="project-card-header">

        <span class="project-number">
          DIR_${number}
        </span>

        <span class="project-status">
          ${project.status
            ? `■ ${esc(project.status)}`
            : '[ PROJECT ]'
          }
        </span>

      </span>

      ${renderFolder()}

      <span class="project-content">

        <span class="project-title">
          ${esc(project.title)}
        </span>

        <span class="project-summary">
          ${esc(project.summary)}
        </span>

      </span>

      ${renderTechnologies(project)}

      <span class="project-open">
        [ OPEN PROJECT → ]
      </span>

    </button>
  `;
}


function renderDirectory() {
  return `
    <div class="projects-page" data-directory>

      ${label('02 / PROJECT DIRECTORY')}

      <div class="projects-header">

        <h2>Projects_</h2>

        <span class="tiny">
          [ ND-OS / PROJECTS ]
        </span>

      </div>

      <div class="projects-toolbar">

        <input
          type="search"
          class="projects-search"
          placeholder="Search projects or technologies..."
          aria-label="Search projects"
          data-search
        >

        <button
          type="button"
          class="projects-button active"
          data-view="grid"
          aria-pressed="true"
        >
          ▦ GRID
        </button>

        <button
          type="button"
          class="projects-button"
          data-view="list"
          aria-pressed="false"
        >
          ☰ LIST
        </button>

      </div>

      <div class="projects-information">

        <span>
          PROJECTS:
          <strong data-project-count>
            ${projects.length}
          </strong>
        </span>

        <span>
          SELECT A PROJECT TO OPEN
        </span>

      </div>

      <div class="projects-directory">

        ${projects.map(renderProjectCard).join('')}

      </div>

      <div
        class="projects-empty"
        data-empty
        hidden
      >
        [ NO MATCHING PROJECTS FOUND ]
      </div>

    </div>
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

      <div class="project-detail-header">

        <button
          type="button"
          class="projects-button"
          data-back
        >
          ← BACK TO DIRECTORY
        </button>

        <span class="tiny">
          [ PROJECT DETAILS ]
        </span>

      </div>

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


function render() {
  return `
    <style>${styles}</style>

    <div class="projects-root">

      ${renderDirectory()}

      <div data-project-details hidden></div>

    </div>
  `;
}


function mount(w, { open }) {
  const root = w.querySelector('.projects-root');

  const directory = root.querySelector('[data-directory]');

  const details = root.querySelector(
    '[data-project-details]'
  );

  const grid = root.querySelector('.projects-directory');

  const search = root.querySelector('[data-search]');

  const count = root.querySelector(
    '[data-project-count]'
  );

  const empty = root.querySelector('[data-empty]');

  const cards = root.querySelectorAll('.project-card');

  const viewButtons = root.querySelectorAll('[data-view]');

  const windowBody = w.querySelector('.window-body');

  let previousScroll = 0;
  let previousCard = null;


  function changeView(view) {
    grid.classList.toggle(
      'list-view',
      view === 'list'
    );

    viewButtons.forEach(button => {
      const selected = button.dataset.view === view;

      button.classList.toggle('active', selected);

      button.setAttribute(
        'aria-pressed',
        String(selected)
      );
    });
  }


  function searchProjects() {
    const query = search.value
      .trim()
      .toLowerCase();

    let visibleCount = 0;

    cards.forEach(card => {
      const index = Number(card.dataset.project);

      const project = projects[index];

      const searchable = [
        project.title,
        project.summary,
        project.description,
        project.category,
        project.status,
        ...getTechnologies(project)
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      const visible = searchable.includes(query);

      card.hidden = !visible;

      if (visible) {
        visibleCount++;
      }
    });

    count.textContent = visibleCount;

    empty.hidden = visibleCount !== 0;
  }


  function openProject(card) {
    const index = Number(card.dataset.project);
    const project = projects[index];

    if (!project) return;

    if (project.appId) {
        open(project.appId);
        return;
    }

    previousScroll = windowBody.scrollTop;
    previousCard = card;

    directory.hidden = true;
    details.innerHTML = renderProjectDetails(project);
    details.hidden = false;

    windowBody.scrollTop = 0;

    details.querySelector('[data-back]')?.focus({
        preventScroll: true
    });
}


  function closeProject() {
    details.hidden = true;

    details.replaceChildren();

    directory.hidden = false;

    previousCard?.focus({
      preventScroll: true
    });

    windowBody.scrollTop = previousScroll;
  }


  function handleClick(event) {
    const viewButton = event.target.closest(
      '[data-view]'
    );

    if (viewButton) {
      changeView(viewButton.dataset.view);
      return;
    }

    const card = event.target.closest(
      '[data-project]'
    );

    if (card) {
      openProject(card);
      return;
    }

    if (event.target.closest('[data-back]')) {
      closeProject();
    }
  }


  function handleKeyboard(event) {
    if (
      event.key === 'Escape' &&
      !details.hidden
    ) {
      event.preventDefault();
      event.stopPropagation();

      closeProject();
    }
  }


  root.addEventListener('click', handleClick);

  root.addEventListener('keydown', handleKeyboard);

  search.addEventListener('input', searchProjects);


  return () => {
    root.removeEventListener('click', handleClick);

    root.removeEventListener(
      'keydown',
      handleKeyboard
    );

    search.removeEventListener(
      'input',
      searchProjects
    );
  };
}


export default {
  id: 'projects',
  label: 'PROJECTS',
  name: 'PROJECTS.EXE',
  icon,
  render,
  mount
};