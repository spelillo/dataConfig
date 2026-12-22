const paths = {
  panel: 'M3 4H21V20H3Z M9 4V20',
  grid: 'M3 3H10V10H3Z M14 3H21V10H14Z M3 14H10V21H3Z M14 14H21V21H14Z',
  layers: 'M2 7L12 2L22 7L12 12Z M2 12L12 17L22 12 M2 17L12 22L22 17',
  db: 'M3 6a9 3.5 0 1 0 18 0a9 3.5 0 1 0-18 0V18a9 3.5 0 0 0 18 0V6 M3 12a9 3.5 0 0 0 18 0',
  user: 'M8 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M4 21V19Q4 15 9 15H15Q20 15 20 19V21',
  users:
    'M5 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M2 21V19Q2 15 7 15H11Q16 15 16 19V21 M16 3Q22 7 16 11M19 15Q22 16 22 21',
  help: 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0 M9 9C9 5 16 5 15 10Q15 11 12 13V14 M12 17h.1',
  plus: 'M4 12H20M12 4V20',
  chevron: 'M6 9L12 15L18 9',
  arrow: 'M4 12H20M14 6L20 12L14 18',
  table: 'M3 4H21V20H3Z M3 10H21 M3 15H21 M10 10V20',
  key: 'M13 7a5 5 0 1 0 10 0a5 5 0 1 0-10 0 M14 10L3 21H8V18H11V15',
  link: 'M10 13Q13 16 17 12L21 8A4 4 0 0 0 15 2L12 5M14 11Q11 8 7 12L3 16A4 4 0 0 0 9 22L12 19',
  hash: 'M10 3L6 21M18 3L14 21M4 9H21M3 15H20',
  type: 'M5 7V4H19V7M12 4V20M9 20H15',
  layout: 'M3 4H21V20H3ZM3 10H21M10 10V20',
  upload: 'M4 15V20H20V15M12 15V3M7 8L12 3L17 8',
  spark: 'M10 4Q11 12 19 13Q11 14 10 22Q9 14 1 13Q9 12 10 4ZM19 2V8M16 5H22',
};

paths.file = 'M5 2H14L19 7V22H5ZM14 2V7H19M9 12H15M9 16H15';
paths.check = 'M4 12L9 17L20 6';
paths.download = 'M12 3V15M7 10L12 15L17 10M4 16V21H20V16';
paths.back = 'M20 12H4M10 6L4 12L10 18';
paths.eye = 'M2 12Q12 -1 22 12Q12 25 2 12ZM12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6';
paths.more = 'M5 12h.1M12 12h.1M19 12h.1';
paths.history = 'M3 12a9 9 0 1 1 2 6M3 5V12H10M12 6v6l4 2';
paths.close = 'M6 6l12 12M6 18L18 6';
paths.search = 'M10 3a7 7 0 1 0 0 14a7 7 0 1 0 0-14M15 15l6 6';
Object.assign(paths, {
  edit: 'M15 5l4 4M4 16L17 3l4 4L8 20l-5 1z',
  trash: 'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
  archive: 'M3 4h18v5H3zM5 9v11h14V9M10 13h4',
  clock: 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0M12 6v6l4 2',
  info: 'M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0M12 11v6M12 7v.1',
  save: 'M4 4h13l3 3v13H4zM8 4v6h8V4M8 20v-6h8v6',
  settings: 'M3 6h6m4 0h8M3 12h12m4 0h2M3 18h2m4 0h12M9 4v4m6 2v4M5 16v4',
});
function icon(name) {
  return (
    '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + (paths[name] || paths.layers) + '"/></svg>'
  );
}
document.querySelectorAll('i[data-icon]').forEach((i) => (i.outerHTML = icon(i.dataset.icon)));
const app = document.querySelector('#app'),
  sheet = document.querySelector('#sheet');
const esc = (value) =>
  String(value ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
function toast(message) {
  const bar = document.getElementById('feedback');
  bar.textContent = message;
  bar.hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => (bar.hidden = true), 3700);
}
function closeModal() {
  if (sheet.open) sheet.close();
}
function modal(title, html) {
  closeModal();
  sheet.innerHTML =
    '<div class="between" style="margin-bottom:18px"><h2 id="sheet-title">' +
    esc(title) +
    '</h2><button id="sheet-close" aria-label="Close" onclick="closeModal()">' +
    icon('close') +
    '</button></div>' +
    html;
  sheet.showModal();
  return sheet;
}
document.getElementById('collapse').onclick = (e) => {
  const compact = document.body.classList.toggle('collapsed');
  e.currentTarget.setAttribute('aria-expanded', !compact);
  e.currentTarget.setAttribute('aria-label', compact ? 'Expand sidebar' : 'Collapse sidebar');
};
