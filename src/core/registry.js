export class AppRegistry {
  #apps = new Map();
  constructor(applications = []) { applications.forEach(app => this.register(app)); }
  register(app) {
    if (!app || !/^[a-z][a-z0-9-]*$/.test(app.id) || typeof app.render !== 'function' || !app.name || !app.label || !app.icon) throw new Error('Invalid application definition');
    if (this.#apps.has(app.id)) throw new Error(`Duplicate application: ${app.id}`);
    this.#apps.set(app.id, Object.freeze({ ...app }));
  }
  get(id) { return this.#apps.get(id); }
  has(id) { return this.#apps.has(id); }
  entries() { return [...this.#apps.entries()]; }
  list() { return [...this.#apps.values()]; }
}
