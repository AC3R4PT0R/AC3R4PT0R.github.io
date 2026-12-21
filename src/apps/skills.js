import { esc, label } from '../ui/components.js';


const stylesheet = document.createElement('link');

stylesheet.rel = 'stylesheet';

stylesheet.href = new URL(
  '../../styles/skills.css',
  import.meta.url
).href;

document.head.appendChild(stylesheet);

const icon = `
  <path
    class="bracket-left"
    d="M5 3H7V5H5V7H3V9H5V11H7V13H5V11H3V9H1V7H3V5H5Z"
  />

  <path
    class="bracket-right"
    d="M11 3H13V5H15V7H17V9H15V11H13V13H11V11H13V9H15V7H13V5H11Z"
  />

  <path
    d="M9 1H11V5H10V10H9V15H7V11H8V6H9Z"
  />
`;


const ICON_BASE =
  'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons';


const categories = [
  'All',
  'Languages',
  'Mobile',
  'Web',
  'Backend',
  'Cloud',
  'Databases',
  'Tools',
  'Other'
];


const skills = [

  // Languages

  {
    name: 'Python',
    icon: 'python/python-original',
    category: 'Languages',
    description:
      'Automation, scripting, data processing and general software development.'
  },

  {
    name: 'C#',
    icon: 'csharp/csharp-original',
    category: 'Languages',
    description:
      'Object-oriented programming, backend development, APIs and Unity applications.'
  },

  {
    name: 'C++',
    icon: 'cplusplus/cplusplus-original',
    category: 'Languages',
    description:
      'Algorithms, data structures and performance-oriented programming.'
  },

  {
    name: 'Java',
    icon: 'java/java-original',
    category: 'Languages',
    description:
      'Object-oriented programming, application development and software design.'
  },

  {
    name: 'Dart',
    icon: 'dart/dart-original',
    category: 'Languages',
    description:
      'Cross-platform application development, asynchronous programming and business logic.'
  },

  {
    name: 'JavaScript',
    icon: 'javascript/javascript-original',
    category: 'Languages',
    description:
      'Interactive web applications, cloud functions, animations and backend automation.'
  },

  {
    name: 'PHP',
    icon: 'php/php-original',
    category: 'Languages',
    description:
      'Server-side web development, database integration and WordPress customisation.'
  },

  {
    name: 'SQL',
    symbol: 'SQL',
    category: 'Languages',
    description:
      'Relational database queries, data transformation, reporting and database management.'
  },


  // Mobile

  {
    name: 'Flutter',
    icon: 'flutter/flutter-original',
    category: 'Mobile',
    description:
      'Cross-platform mobile application development for Android and iOS, including real-time maps, notifications and subscriptions.'
  },

  {
    name: 'Android',
    icon: 'android/android-original',
    category: 'Mobile',
    description:
      'Application configuration, native integrations, Gradle builds and Google Play deployment.'
  },

  {
    name: 'iOS',
    icon: 'apple/apple-original',
    category: 'Mobile',
    description:
      'Native integrations, application signing, Xcode configuration and App Store deployment.'
  },


  // Web

  {
    name: 'HTML5',
    icon: 'html5/html5-original',
    category: 'Web',
    description:
      'Semantic webpage structure and accessible user interfaces.'
  },

  {
    name: 'CSS3',
    icon: 'css3/css3-original',
    category: 'Web',
    description:
      'Responsive layouts, custom animations, component styling and interactive interfaces.'
  },

  {
    name: 'WordPress',
    icon: 'wordpress/wordpress-original',
    category: 'Web',
    description:
      'Website administration, customisation, WooCommerce integration and website maintenance.'
  },


  // Backend

  {
    name: 'ASP.NET Core',
    icon: 'dotnetcore/dotnetcore-original',
    category: 'Backend',
    description:
      'REST API development, backend services and database integration using C#.'
  },

  {
    name: 'Node.js',
    icon: 'nodejs/nodejs-original',
    category: 'Backend',
    description:
      'Server-side JavaScript, asynchronous operations and cloud-based backend functionality.'
  },

  {
    name: 'Cloud Functions',
    symbol: 'ƒ()',
    category: 'Backend',
    description:
      'Scheduled tasks, database synchronisation, event-driven processing and notification services.'
  },

  {
    name: 'REST APIs',
    symbol: 'API',
    category: 'Backend',
    description:
      'Designing and integrating APIs for communication between applications, databases and external services.'
  },


  // Cloud

  {
    name: 'Firebase',
    icon: 'firebase/firebase-original',
    category: 'Cloud',
    description:
      'Authentication, Firestore, Cloud Messaging, Storage, App Check and Crashlytics integration.'
  },

  {
    name: 'Azure',
    icon: 'azure/azure-original',
    category: 'Cloud',
    description:
      'Cloud-hosted applications, API deployment and backend infrastructure.'
  },

  {
    name: 'AWS',
    icon: 'amazonwebservices/amazonwebservices-original-wordmark',
    category: 'Cloud',
    description:
      'Cloud computing fundamentals and cloud-based infrastructure.'
  },


  // Databases

  {
    name: 'MySQL',
    icon: 'mysql/mysql-original',
    category: 'Databases',
    description:
      'Relational database management, complex queries, data extraction and reporting.'
  },

  {
    name: 'Firestore',
    symbol: 'DB',
    category: 'Databases',
    description:
      'Real-time NoSQL databases, document modelling, application data synchronisation and offline persistence.'
  },

  {
    name: 'Oracle',
    icon: 'oracle/oracle-original',
    category: 'Databases',
    description:
      'Relational database concepts, SQL and database management.'
  },


  // Tools

  {
    name: 'Git',
    icon: 'git/git-original',
    category: 'Tools',
    description:
      'Version control, branching and source code management.'
  },

  {
    name: 'GitHub',
    icon: 'github/github-original',
    category: 'Tools',
    description:
      'Repository management, project hosting and source code organisation.'
  },

  {
    name: 'VS Code',
    icon: 'vscode/vscode-original',
    category: 'Tools',
    description:
      'Multi-language development, debugging and extension-based development workflows.'
  },

  {
    name: 'Visual Studio',
    icon: 'visualstudio/visualstudio-original',
    category: 'Tools',
    description:
      'C# development, .NET applications and backend debugging.'
  },

  {
    name: 'Android Studio',
    icon: 'androidstudio/androidstudio-original',
    category: 'Tools',
    description:
      'Android development, emulation, debugging and application builds.'
  },

  {
    name: 'Xcode',
    icon: 'xcode/xcode-original',
    category: 'Tools',
    description:
      'iOS application builds, native configuration, signing and distribution.'
  },


  // Other

  {
    name: 'Unity',
    icon: 'unity/unity-original',
    category: 'Other',
    description:
      'Game development, interactive environments and C# scripting.'
  },

  {
    name: 'Power BI',
    symbol: 'BI',
    category: 'Other',
    description:
      'Interactive dashboards, data visualisation, reporting and DAX measures.'
  },

  {
    name: 'LaTeX',
    icon: 'latex/latex-original',
    category: 'Other',
    description:
      'Academic writing, technical documentation and structured document preparation.'
  },

  {
    name: 'Google Maps',
    symbol: 'GPS',
    category: 'Other',
    description:
      'Interactive maps, location tracking, geographical markers and proximity-based features.'
  }

];


const capabilities = [
  'Object-Oriented Programming',
  'Data Structures & Algorithms',
  'Database Design',
  'Systems Analysis & Design',
  'API Development',
  'Real-Time Data Synchronisation',
  'Geospatial Applications',
  'Push Notifications',
  'In-App Purchases',
  'Subscription Management',
  'Cloud Automation',
  'Application Deployment',
  'Version Control'
];


function renderFilters() {
  return `
    <div class="skills-filters">

      ${categories.map(category => `
        <button
          type="button"
          class="skills-filter ${category === 'All' ? 'active' : ''}"
          data-category="${esc(category)}"
          aria-pressed="${category === 'All'}"
        >
          ${esc(category)}
        </button>
      `).join('')}

    </div>
  `;
}


function renderIcon(skill) {
  if (skill.icon) {
    return `
      <img
        class="skill-logo"
        src="${ICON_BASE}/${esc(skill.icon)}.svg"
        alt=""
        draggable="false"
      >

      <span class="skill-symbol" hidden>
        ${esc(skill.name.substring(0, 3))}
      </span>
    `;
  }

  return `
    <span class="skill-symbol">
      ${esc(skill.symbol)}
    </span>
  `;
}


function renderSkill(skill, index) {
  const delay = (index % 9) * -0.75;
  const duration = 8 + (index % 5);

  return `
    <button
      type="button"
      class="skill-card"
      data-skill="${index}"
      data-group="${esc(skill.category)}"
      aria-pressed="false"
      style="
        --rotation-delay: ${delay}s;
        --rotation-duration: ${duration}s;
      "
    >

      <div class="skill-icon-container">

        <div class="skill-icon" aria-hidden="true">
          ${renderIcon(skill)}
        </div>

      </div>

      <span class="skill-name">
        ${esc(skill.name)}
      </span>

    </button>
  `;
}


function renderGrid() {
  return `
    <div class="skills-grid">
      ${skills.map(renderSkill).join('')}
    </div>
  `;
}


function renderDetails() {
  return `
    <div class="skill-details" aria-live="polite">

      <div class="skill-details-header">
        <span data-detail-name>
          SELECT A TECHNOLOGY
        </span>

        <span data-detail-category>
          [ IDLE ]
        </span>
      </div>

      <p data-detail-description>
        Select a technology to view additional information.
      </p>

    </div>
  `;
}


function renderCapabilities() {
  return `
    <section class="skills-capabilities">

      ${label('TECHNICAL CAPABILITIES')}

      <div class="capability-list">

        ${capabilities.map(item => `
          <span class="capability-item">
            ${esc(item)}
          </span>
        `).join('')}

      </div>

    </section>
  `;
}


function render() {
  return `
    <div class="skills-page">

      ${label('03 / TECHNICAL DATABASE')}

      <div class="skills-header">

        <h2>Skills_</h2>

        <button
          type="button"
          class="skills-animation-toggle"
          data-animation-toggle
          aria-pressed="true"
        >
          [ PAUSE ANIMATION ]
        </button>

      </div>

      <div class="skills-information">

        <span>
          TECHNOLOGIES:
          <strong data-skill-count>${skills.length}</strong>
        </span>

        <span>
          CATEGORIES: ${categories.length - 1}
        </span>

      </div>

      ${renderFilters()}

      ${renderDetails()}

      ${renderGrid()}

      ${renderCapabilities()}

    </div>
  `;
}


function mount(w) {
  const page = w.querySelector('.skills-page');

  const filters = page.querySelectorAll('.skills-filter');
  const cards = page.querySelectorAll('.skill-card');

  const count = page.querySelector('[data-skill-count]');

  const detailName = page.querySelector('[data-detail-name]');
  const detailCategory = page.querySelector('[data-detail-category]');
  const detailDescription = page.querySelector('[data-detail-description]');

  const animationToggle = page.querySelector(
    '[data-animation-toggle]'
  );


  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  );

  let animationsEnabled = !reducedMotion.matches;


  function updateAnimation() {
    page.classList.toggle(
      'animations-disabled',
      !animationsEnabled
    );

    animationToggle.textContent = animationsEnabled
      ? '[ PAUSE ANIMATION ]'
      : '[ ENABLE ANIMATION ]';

    animationToggle.setAttribute(
      'aria-pressed',
      String(animationsEnabled)
    );
  }


  function resetDetails() {
    detailName.textContent = 'SELECT A TECHNOLOGY';

    detailCategory.textContent = '[ IDLE ]';

    detailDescription.textContent =
      'Select a technology to view additional information.';

    cards.forEach(card => {
      card.classList.remove('selected');
      card.setAttribute('aria-pressed', 'false');
    });
  }


  function selectSkill(card) {
    const index = Number(card.dataset.skill);
    const skill = skills[index];

    if (!skill) return;

    cards.forEach(item => {
      item.classList.remove('selected');
      item.setAttribute('aria-pressed', 'false');
    });

    card.classList.add('selected');
    card.setAttribute('aria-pressed', 'true');

    detailName.textContent = skill.name.toUpperCase();

    detailCategory.textContent =
      `[ ${skill.category.toUpperCase()} ]`;

    detailDescription.textContent = skill.description;
  }


  function filterSkills(category) {
    let visibleCount = 0;

    filters.forEach(filter => {
      const selected = filter.dataset.category === category;

      filter.classList.toggle('active', selected);

      filter.setAttribute(
        'aria-pressed',
        String(selected)
      );
    });

    cards.forEach(card => {
      const visible =
        category === 'All' ||
        card.dataset.group === category;

      card.hidden = !visible;

      if (visible) {
        visibleCount++;
      }
    });

    count.textContent = visibleCount;

    resetDetails();
  }


  function handleClick(event) {
    const filter = event.target.closest('.skills-filter');

    if (filter) {
      filterSkills(filter.dataset.category);
      return;
    }

    const card = event.target.closest('.skill-card');

    if (card) {
      selectSkill(card);
      return;
    }

    if (event.target.closest('[data-animation-toggle]')) {
      animationsEnabled = !animationsEnabled;

      updateAnimation();
    }
  }


  function handleImageError(image) {
    image.hidden = true;

    const fallback = image.nextElementSibling;

    if (fallback) {
      fallback.hidden = false;
    }
  }


  page.querySelectorAll('.skill-logo').forEach(image => {
    image.addEventListener('error', () => {
      handleImageError(image);
    });

    if (image.complete && image.naturalWidth === 0) {
      handleImageError(image);
    }
  });


  page.addEventListener('click', handleClick);

  updateAnimation();


  return () => {
    page.removeEventListener('click', handleClick);
  };
}


export default {
  id: 'skills',
  label: 'SKILLS',
  name: 'SKILLS.DAT',
  icon,
  render,
  mount
};