export const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const record = (title, text) => `<div class="record">${esc(title)}<small>${esc(text)}</small></div>`;
export const label = text => `<div class="tiny accent">${esc(text)}</div>`;
export const action = (id,text) => `<button class="action" data-open="${id}">${esc(text)}</button>`;
export const link = (url,text) => `<a class="action" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(text)}</a>`;

