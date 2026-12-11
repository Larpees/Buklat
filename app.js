const groupOrder = ['Overview', 'Choose a path', 'Foundations', 'Languages', 'Student life', 'Explore', 'More'];
const content = document.getElementById('content');
const side = document.getElementById('sidebar');
const toc = document.getElementById('toc');
const dialog = document.getElementById('search-dialog');
const menuButton = document.getElementById('menu-btn');
const mobile = matchMedia('(max-width: 760px)');
const storage = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch {} },
};
const storedTheme = storage.get('larpees-theme');
if (['light', 'dark'].includes(storedTheme)) document.documentElement.dataset.theme = storedTheme;
let current = 'home';
let track = storage.get('larpees-track') === 'ds' ? 'ds' : 'it';
function setMenu(open) {
  side.classList.toggle('open', open);
  side.inert = mobile.matches && !open;
  document.getElementById('backdrop').classList.toggle('show', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  document.querySelector('main').inert = mobile.matches && open;
  document.body.classList.toggle('menu-open', mobile.matches && open);
}
function nav() {
  const group = pages.find(page => page.id === current)?.group;
  const tab = group === 'Foundations' ? 'programming' : group === 'Languages' ? 'languages' : current === 'projects' ? 'projects' : group === 'Overview' || group === 'Choose a path' ? 'home' : null;
  document.querySelectorAll('.docbar a').forEach(link => {
    if (link.hash === '#' + tab) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  side.innerHTML = groupOrder.map(g => `<div class="side-label">${g}</div>${pages.filter(p => p.group === g).map(p =>
    `<a class="side-link ${p.id === current ? 'active' : ''}" href="#${p.id}" ${p.id === current ? 'aria-current="page"' : ''}>${p.title}</a>`
  ).join('')}`).join('') + '<div class="sidebar-foot">Written by students.<br>Independent of the university.<br><a href="#about">About this guide</a></div>';
}
function trackPanel() {
  const target = document.getElementById('track-panel');
  if (!target) return;
  document.querySelectorAll('[data-track]').forEach(button => {
    button.classList.toggle('selected', button.dataset.track === track);
    button.setAttribute('aria-pressed', String(button.dataset.track === track));
  });
  target.innerHTML = track === 'it'
    ? '<h2>Information Technology</h2><p>IT often focuses on building, connecting, maintaining, and improving systems people use. You might work with applications, databases, networks, or security.</p><p><strong>Try a tiny IT question:</strong> How could someone search campus rooms without browsing several screenshots?</p>'
    : '<h2>Data Science</h2><p>Start with a small table, a question, and an explanation of what the data can and cannot show. Practise checking missing values, summarizing results, and interpreting a simple chart.</p><p>This is an introduction from an IT student. The campus BSDS software and subject requirements still need confirmation from a DS student or current official source. Python, SQL, and notebook examples here are optional exploration routes.</p><p><strong>Try a tiny DS question:</strong> Which room codes are most often misunderstood in a small, voluntary set of fictional reports?</p>';
}
function addToc() {
  const heads = [...content.querySelectorAll('h2')];
  let section = 0;
  heads.forEach(heading => {
    if (current === 'home' && section === 3) section++;
    const namedAnchor = heading.id && !/^section-\d+$/.test(heading.id);
    const automaticId = heading.closest('#track-panel') ? 'track-overview' : namedAnchor ? heading.id : `section-${++section}`;
    heading.id ||= automaticId;
    heading.tabIndex = -1;
  });
  const links = heads.map(h => `<a href="#${current}/${h.id}">${h.textContent}</a>`).join('');
  toc.innerHTML = `<div class="toc-title">On this page</div><nav class="toc-links" aria-label="Page sections">${links}</nav>`;
  const mobileContents = content.querySelector('.page-outline nav');
  if (mobileContents) mobileContents.innerHTML = links;
  for (const container of [toc.querySelector('.toc-links'), mobileContents].filter(Boolean)) {
    container.querySelectorAll('a').forEach((link, i) => link.addEventListener('click', event => {
      event.preventDefault();
      link.closest('.page-outline')?.removeAttribute('open');
      heads[i].focus({ preventScroll: true });
      heads[i].scrollIntoView();
      history.replaceState(null, '', `#${current}/${heads[i].id}`);
    }));
  }
}
function render(id) {
  const page = pages.find(p => p.id === id);
  if (!page) {
    content.innerHTML = '<article class="article"><h1>Page not found</h1><p>That link may be mistyped. <a href="#home">Return to the welcome page</a> or search the guide.</p></article>';
    toc.innerHTML = '';
    current = '';
    document.title = 'Page not found - Buklat';
  } else {
    current = page.id;
    const i = pages.indexOf(page);
    content.innerHTML = `<article class="article"><nav class="eyebrow" aria-label="Breadcrumb"><a href="#home">Guide</a><span aria-hidden="true">/</span><span>${page.group}</span><span aria-hidden="true">/</span><span aria-current="page">${page.title}</span></nav><h1>${page.title}</h1><details class="page-outline"><summary>On this page</summary><nav aria-label="Page sections"></nav></details>${page.html}<nav class="footer-nav" aria-label="Adjacent pages"><span>${i > 0 ? `<a href="#${pages[i - 1].id}"><small>Previous</small>${pages[i - 1].title}</a>` : ''}</span><span>${i < pages.length - 1 ? `<a href="#${pages[i + 1].id}"><small>Next</small>${pages[i + 1].title}</a>` : ''}</span></nav></article>`;
    trackPanel();
    addToc();
    content.querySelectorAll('.checklist input').forEach(input => {
      input.checked = storage.get('larpees-check-' + input.id) === 'true';
      input.addEventListener('change', () => storage.set('larpees-check-' + input.id, String(input.checked)));
    });
    document.title = `${page.title} - Buklat`;
  }
  nav();
  setMenu(false);
  window.scrollTo({ top: 0, behavior: 'instant' });
  content.focus({ preventScroll: true });
}
function route() {
  const [id, heading] = (location.hash.slice(1) || 'home').split('/');
  if (id === 'csharp') { location.replace('#languages'); return; }
  if (id === 'home' && heading === 'section-4') {
    location.replace('#first-week/section-4');
    return;
  }
  render(id);
  if (heading) requestAnimationFrame(() => {
    const found = [...content.querySelectorAll('h2')].find(h => h.id === heading);
    found?.focus({ preventScroll: true });
    found?.scrollIntoView();
  });
}
function go(id) {
  if (location.hash === '#' + id) render(id);
  else location.hash = id;
}
window.addEventListener('hashchange', route);
document.addEventListener('click', event => {
  if (event.target.closest('.skip-link')) { event.preventDefault(); document.querySelector('main').focus(); return; }
  const button = event.target.closest('[data-go]');
  if (button) go(button.dataset.go);
  const choice = event.target.closest('[data-track]');
  if (choice) {
    track = choice.dataset.track;
    storage.set('larpees-track', track);
    trackPanel();
    addToc();
  }
  const link = event.target.closest('a[href^="#"]');
  if (link?.getAttribute('href') === location.hash && side.contains(link)) { setMenu(false); content.focus(); }
});
const searchInput = document.getElementById('search-input');
const results = document.getElementById('search-results');
function searchResults() {
  const query = searchInput.value.toLowerCase().trim();
  const hits = pages.filter(p => !query || `${p.title} ${p.summary} ${p.group} ${p.html.replace(/<[^>]*>/g, ' ')}`.toLowerCase().includes(query));
  document.getElementById('search-status').textContent = `${hits.length} matching pages`;
  results.innerHTML = hits.length ? hits.map(p => `<button class="result" data-result="${p.id}"><strong>${p.title}</strong><small>${p.group} · ${p.summary}</small></button>`).join('')
    : '<div class="empty">No matching pages. Try a language or a foundation.</div>';
}
function showSearch() {
  setMenu(false);
  if (!dialog.open) dialog.showModal();
  searchInput.value = '';
  searchResults();
  searchInput.focus();
}
document.getElementById('search-open').addEventListener('click', showSearch);
document.getElementById('search-close').addEventListener('click', () => dialog.close());
searchInput.addEventListener('input', searchResults);
results.addEventListener('click', event => {
  const item = event.target.closest('[data-result]');
  if (item) { dialog.close(); go(item.dataset.result); }
});
searchInput.addEventListener('keydown', event => {
  if (event.key === 'Enter') { event.preventDefault(); results.querySelector('[data-result]')?.click(); }
});
document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); showSearch(); }
  if (event.key === 'Escape' && dialog.open) { event.preventDefault(); dialog.close(); }
  if (event.key === 'Escape' && side.classList.contains('open')) { setMenu(false); menuButton.focus(); }
});
const themeButton = document.getElementById('theme-btn');
themeButton.setAttribute('aria-pressed', String(document.documentElement.dataset.theme === 'dark'));
themeButton.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  storage.set('larpees-theme', next);
  themeButton.setAttribute('aria-pressed', String(next === 'dark'));
});
menuButton.addEventListener('click', () => {
  const open = !side.classList.contains('open');
  setMenu(open);
  if (open) side.querySelector('a')?.focus();
});
document.getElementById('backdrop').addEventListener('click', () => { setMenu(false); menuButton.focus(); });
mobile.addEventListener('change', () => setMenu(false));
route();
