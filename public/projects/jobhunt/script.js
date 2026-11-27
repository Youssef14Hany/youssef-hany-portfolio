/* JobFinder – vanilla JS. Data lives in localStorage (saved jobs, applications, theme). */
'use strict';

const JOBS = [
  { id: 1, title: 'Frontend Developer', company: 'Tech Innovations Inc.', location: 'San Francisco, CA', skills: ['JavaScript', 'React', 'CSS3', 'HTML5'], postedDate: '2025-11-28', description: 'Build and maintain user interfaces with modern web technologies. You will turn designs into fast, accessible components and work closely with designers and backend engineers.' },
  { id: 2, title: 'Backend Engineer', company: 'Data Systems Ltd.', location: 'New York, NY', skills: ['Node.js', 'Python', 'MongoDB', 'AWS'], postedDate: '2025-11-30', description: 'Develop scalable server-side applications and robust APIs. Experience with cloud platforms and database optimization is essential.' },
  { id: 3, title: 'UX/UI Designer', company: 'Creative Solutions Co.', location: 'Austin, TX', skills: ['Figma', 'Prototyping', 'User Research'], postedDate: '2025-12-01', description: 'Create beautiful, functional user experiences. You will collaborate with product teams and validate ideas with real users. A portfolio showing design thinking is required.' },
  { id: 4, title: 'DevOps Specialist', company: 'Cloud Services Corp.', location: 'Remote', skills: ['Docker', 'Kubernetes', 'CI/CD', 'Linux'], postedDate: '2025-11-29', description: 'Streamline deployment pipelines and infrastructure management. Implement automation and keep systems reliable.' },
  { id: 5, title: 'Data Scientist', company: 'Analytics Pro', location: 'Boston, MA', skills: ['Python', 'Machine Learning', 'SQL', 'Statistics'], postedDate: '2025-11-27', description: 'Extract insights from complex datasets and build predictive models that drive business decisions.' },
  { id: 6, title: 'React Developer', company: 'Nile Digital', location: 'Cairo, Egypt', skills: ['React', 'JavaScript', 'REST API', 'Git'], postedDate: '2025-12-02', description: 'Join a Cairo product team building web apps for regional clients. You will build reusable components, consume REST APIs and review pull requests.' },
  { id: 7, title: 'Junior Web Developer', company: 'Pyramid Labs', location: 'Cairo, Egypt', skills: ['HTML5', 'CSS3', 'JavaScript', 'Git'], postedDate: '2025-12-03', description: 'An entry-level role for graduates and trainees. You will fix bugs, update existing websites and learn modern front-end practices with a mentor.' },
  { id: 8, title: 'Customer Support Specialist', company: 'Helpdesk Hub', location: 'Remote', skills: ['Communication', 'Problem Solving', 'CRM'], postedDate: '2025-11-26', description: 'Handle customer inquiries across phone, chat and email, resolve issues quickly and document recurring problems for the product team.' },
  { id: 9, title: 'Full-Stack Developer', company: 'Delta Software', location: 'Alexandria, Egypt', skills: ['React', 'Node.js', 'MongoDB', 'JavaScript'], postedDate: '2025-12-04', description: 'Own features end to end: React front-end, Node.js API and MongoDB data model. Comfortable working in a small, fast-moving team.' },
  { id: 10, title: 'QA Automation Engineer', company: 'Quality First', location: 'Remote', skills: ['JavaScript', 'Cypress', 'CI/CD', 'Testing'], postedDate: '2025-11-25', description: 'Design and maintain automated test suites, integrate them into CI and help the team ship with confidence.' },
  { id: 11, title: 'Mobile App Developer', company: 'Appify', location: 'Austin, TX', skills: ['React Native', 'JavaScript', 'REST API'], postedDate: '2025-12-01', description: 'Build cross-platform mobile apps with React Native, focusing on performance and smooth user flows.' },
  { id: 12, title: 'Technical Content Writer', company: 'DevDocs Media', location: 'Remote', skills: ['Writing', 'HTML5', 'Research'], postedDate: '2025-11-24', description: 'Write clear tutorials and documentation for developers. A technical background and a love for explaining things are a plus.' }
];

const SEED_APPS = [
  { id: 1, jobId: 1, jobTitle: 'Frontend Developer', company: 'Tech Innovations Inc.', appliedDate: '2025-12-01', status: 'pending' },
  { id: 2, jobId: 3, jobTitle: 'UX/UI Designer', company: 'Creative Solutions Co.', appliedDate: '2025-11-30', status: 'interview' },
  { id: 3, jobId: 5, jobTitle: 'Data Scientist', company: 'Analytics Pro', appliedDate: '2025-11-29', status: 'reviewed' }
];

const STATUS = { pending: 'Pending Review', reviewed: 'Reviewed', interview: 'Interview Scheduled', rejected: 'Rejected' };

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtDate = (d) => new Date(d + 'T00:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
const today = () => new Date().toISOString().slice(0, 10);

const store = {
  get(k, fallback) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? fallback; } catch { return fallback; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage blocked: keep going */ } }
};
const getSaved = () => store.get('jf-saved', []);
const getApps = () => {
  let a = store.get('jf-apps', null);
  if (!a) { a = SEED_APPS; store.set('jf-apps', a); }
  return a;
};

function toast(msg) {
  const box = $('#toasts');
  if (!box) return;
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  box.appendChild(t);
  setTimeout(() => t.remove(), 2800);
}

/* ---------- shared: nav, theme, badge ---------- */
function setupNav() {
  const burger = $('#hamburger'), menu = $('#nav-menu');
  burger?.addEventListener('click', () => {
    const open = menu.classList.toggle('active');
    burger.classList.toggle('active', open);
    burger.setAttribute('aria-expanded', open);
  });
  $('#theme-btn')?.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    store.set('jf-theme', next);
  });
  updateBadge();
}
function updateBadge() {
  const b = $('#app-badge'), n = getApps().length;
  if (b) { b.textContent = n; b.hidden = n === 0; }
}

/* ---------- modal (job details + apply form) ---------- */
let lastFocus = null;
function openModal(html) {
  const modal = $('#job-details-modal');
  lastFocus = document.activeElement;
  $('#job-details-content').innerHTML = html;
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  $('.close', modal).focus();
}
function closeModal() {
  $('#job-details-modal').classList.add('hidden');
  document.body.style.overflow = '';
  lastFocus?.focus?.();
}
function setupModal() {
  const modal = $('#job-details-modal');
  if (!modal) return;
  $('.close', modal).addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (modal.classList.contains('hidden')) return;
    if (e.key === 'Escape') return closeModal();
    if (e.key === 'Tab') { // keep focus inside the dialog
      const f = [...modal.querySelectorAll('button, input, textarea, a[href]')].filter((x) => !x.disabled);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
}

function showJobDetails(jobId, onChange) {
  const job = JOBS.find((j) => j.id === jobId);
  if (!job) return;
  const applied = getApps().some((a) => a.jobId === job.id);
  openModal(`
    <div class="job-details">
      <h2 id="modal-title">${esc(job.title)}</h2>
      <div class="company">${esc(job.company)}</div>
      <div class="location">📍 ${esc(job.location)}</div>
      <div class="skills"><strong>Required skills:</strong> ${job.skills.map((s) => `<span>${esc(s)}</span>`).join('')}</div>
      <div class="posted-date">Posted: ${fmtDate(job.postedDate)}</div>
      <div class="description"><strong>Description</strong><p>${esc(job.description)}</p></div>
      ${applied
        ? '<p class="applied-tag">✓ You already applied to this job</p>'
        : `<form class="apply-form" id="apply-form" novalidate>
            <div><label class="lbl" for="ap-name">Full name</label><input type="text" id="ap-name" autocomplete="name"><div class="err" data-for="ap-name"></div></div>
            <div><label class="lbl" for="ap-email">Email</label><input type="email" id="ap-email" autocomplete="email"><div class="err" data-for="ap-email"></div></div>
            <div><label class="lbl" for="ap-note">Cover note (optional)</label><textarea id="ap-note" rows="3" maxlength="500"></textarea></div>
            <button class="btn" type="submit">Submit application</button>
          </form>`}
    </div>`);

  $('#apply-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#ap-name').value.trim(), email = $('#ap-email').value.trim();
    const errs = {};
    if (name.length < 2) errs['ap-name'] = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errs['ap-email'] = 'Please enter a valid email.';
    ['ap-name', 'ap-email'].forEach((id) => {
      $(`.err[data-for="${id}"]`).textContent = errs[id] || '';
      $('#' + id).setAttribute('aria-invalid', errs[id] ? 'true' : 'false');
    });
    if (Object.keys(errs).length) { $('#' + Object.keys(errs)[0]).focus(); return; }
    const apps = getApps();
    if (apps.some((a) => a.jobId === job.id)) return toast('You already applied to this job.');
    apps.push({ id: Date.now(), jobId: job.id, jobTitle: job.title, company: job.company, appliedDate: today(), status: 'pending', name, email, note: $('#ap-note').value.trim() });
    store.set('jf-apps', apps);
    updateBadge();
    closeModal();
    toast('Application sent ✓');
    onChange?.();
  });
}

/* ---------- jobs page ---------- */
function initJobs() {
  const grid = $('#jobs-container'), search = $('#search-input'), loc = $('#location-filter'),
    sort = $('#sort-select'), chipsBox = $('#skill-chips'), savedBtn = $('#saved-only'), count = $('#results-count');
  const state = { q: '', loc: '', skills: new Set(), saved: false, sort: 'new' };

  [...new Set(JOBS.map((j) => j.location))].sort().forEach((l) => loc.insertAdjacentHTML('beforeend', `<option value="${esc(l)}">${esc(l)}</option>`));
  const allSkills = [...new Set(JOBS.flatMap((j) => j.skills))].sort();
  chipsBox.innerHTML = allSkills.map((s) => `<button type="button" class="chip" aria-pressed="false" data-skill="${esc(s)}">${esc(s)}</button>`).join('');

  function render() {
    const saved = getSaved(), applied = new Set(getApps().map((a) => a.jobId));
    const q = state.q.toLowerCase();
    let list = JOBS.filter((j) =>
      (!q || [j.title, j.company, j.location, ...j.skills].some((v) => v.toLowerCase().includes(q))) &&
      (!state.loc || j.location === state.loc) &&
      [...state.skills].every((s) => j.skills.includes(s)) &&
      (!state.saved || saved.includes(j.id)));
    list = [...list].sort(state.sort === 'title' ? (a, b) => a.title.localeCompare(b.title) : (a, b) => b.postedDate.localeCompare(a.postedDate));
    count.textContent = `${list.length} ${list.length === 1 ? 'job' : 'jobs'} found`;
    if (!list.length) {
      grid.innerHTML = `<div class="empty"><b>No jobs match your filters</b>${state.saved ? 'You have no saved jobs that match.' : 'Try removing a filter or changing the search.'}</div>`;
      return;
    }
    grid.innerHTML = list.map((j) => `
      <article class="job-card">
        <button class="save-btn" data-save="${j.id}" aria-pressed="${saved.includes(j.id)}" aria-label="${saved.includes(j.id) ? 'Unsave' : 'Save'} ${esc(j.title)}">${saved.includes(j.id) ? '★' : '☆'}</button>
        <h2>${esc(j.title)}</h2>
        <div class="company">${esc(j.company)}</div>
        <div class="location">📍 ${esc(j.location)}</div>
        <div class="skills">${j.skills.map((s) => `<span>${esc(s)}</span>`).join('')}</div>
        <div class="posted-date">Posted: ${fmtDate(j.postedDate)}</div>
        <div class="card-actions"><button class="view-details-btn" data-view="${j.id}">View Details</button>${applied.has(j.id) ? '<span class="applied-tag">✓ Applied</span>' : ''}</div>
      </article>`).join('');
  }

  let t;
  search.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { state.q = search.value.trim(); render(); }, 180); });
  loc.addEventListener('change', () => { state.loc = loc.value; render(); });
  sort.addEventListener('change', () => { state.sort = sort.value; render(); });
  chipsBox.addEventListener('click', (e) => {
    const b = e.target.closest('[data-skill]');
    if (!b) return;
    const s = b.dataset.skill;
    state.skills.has(s) ? state.skills.delete(s) : state.skills.add(s);
    b.setAttribute('aria-pressed', state.skills.has(s));
    render();
  });
  savedBtn.addEventListener('click', () => { state.saved = !state.saved; savedBtn.setAttribute('aria-pressed', state.saved); render(); });
  $('#reset-filters').addEventListener('click', () => {
    Object.assign(state, { q: '', loc: '', saved: false, sort: 'new' });
    state.skills.clear();
    search.value = ''; loc.value = ''; sort.value = 'new';
    savedBtn.setAttribute('aria-pressed', 'false');
    chipsBox.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', 'false'));
    render();
  });
  grid.addEventListener('click', (e) => {
    const v = e.target.closest('[data-view]'), s = e.target.closest('[data-save]');
    if (v) showJobDetails(+v.dataset.view, render);
    if (s) {
      const id = +s.dataset.save, saved = getSaved();
      const next = saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id];
      store.set('jf-saved', next);
      toast(next.includes(id) ? 'Job saved' : 'Removed from saved');
      render();
    }
  });
  render();
}

/* ---------- applications page ---------- */
function initApplications() {
  const box = $('#applications-container'), tabs = $('#status-tabs'), summary = $('#summary');
  let filter = 'all';

  function render() {
    const apps = getApps();
    summary.innerHTML = `<div><b>${apps.length}</b><span>Total</span></div>` +
      Object.entries(STATUS).map(([k, v]) => `<div><b>${apps.filter((a) => a.status === k).length}</b><span>${v}</span></div>`).join('');
    tabs.innerHTML = [['all', 'All'], ...Object.entries(STATUS)].map(([k, v]) => `<button class="chip" data-tab="${k}" aria-pressed="${filter === k}">${v}</button>`).join('');
    const list = apps.filter((a) => filter === 'all' || a.status === filter).sort((a, b) => b.appliedDate.localeCompare(a.appliedDate));
    if (!list.length) {
      box.innerHTML = `<div class="empty"><b>${apps.length ? 'No applications with this status' : "You haven't applied to any jobs yet"}</b><a href="jobs.html">Browse jobs →</a></div>`;
      return;
    }
    box.innerHTML = list.map((a) => `
      <article class="application-card">
        <h3>${esc(a.jobTitle)}</h3>
        <div class="company">${esc(a.company)}</div>
        <div class="applied-date">Applied: ${fmtDate(a.appliedDate)}</div>
        <span class="status ${esc(a.status)}">${esc(STATUS[a.status] || a.status)}</span>
        <div class="card-actions">
          <button class="view-details-btn" data-view="${a.jobId}">View Job</button>
          <button class="btn danger" data-withdraw="${a.id}">Withdraw</button>
        </div>
      </article>`).join('');
  }
  tabs.addEventListener('click', (e) => { const b = e.target.closest('[data-tab]'); if (b) { filter = b.dataset.tab; render(); } });
  box.addEventListener('click', (e) => {
    const v = e.target.closest('[data-view]'), w = e.target.closest('[data-withdraw]');
    if (v) showJobDetails(+v.dataset.view, render);
    if (w && confirm('Withdraw this application?')) {
      store.set('jf-apps', getApps().filter((a) => a.id !== +w.dataset.withdraw));
      updateBadge(); render(); toast('Application withdrawn');
    }
  });
  render();
}

/* ---------- home stats ---------- */
function initHome() {
  $('#stat-jobs').textContent = JOBS.length;
  $('#stat-saved').textContent = getSaved().length;
  $('#stat-apps').textContent = getApps().length;
}

document.addEventListener('DOMContentLoaded', () => {
  setupNav();
  setupModal();
  const page = document.body.dataset.page;
  if (page === 'jobs') initJobs();
  else if (page === 'apps') initApplications();
  else if (page === 'home') initHome();
});
