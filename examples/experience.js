// Copy to src/apps/experience.js and register in src/apps/index.js.
export default {
  id: 'experience',
  label: 'WORK',
  name: 'EXPERIENCE.LOG',
  icon: '<g class="house"><path d="M5 1H12V4H16V16H1V4H5ZM7 3V4H10V3ZM3 6V9H14V6ZM3 11V14H14V11Z" fill-rule="evenodd"/></g>',
  width: 480,
  height: 340,
  render: () => `
    <div class="tiny accent">EMPLOYMENT RECORDS</div>
    <h2>Experience_</h2>
    <article class="record">
      <h3>Software Developer</h3>
      <p>Add your employment history here.</p>
    </article>
    <button class="action" data-open="projects">VIEW PROJECTS</button>
  `
};
