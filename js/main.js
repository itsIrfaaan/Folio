import { $, esc } from './utils.js';
import { S, blank, sample, replace, setPath, onChange } from './state.js';
import { renderForm, renderChrome, renderPreview, fit } from './form.js';
import * as cloud from './firebase.js';

let cur = null, list = [], timer = null, quiet = false;

const refreshAll = () => { renderForm(); renderChrome(); renderPreview(); };
const silently = fn => { quiet = true; try { fn(); } finally { quiet = false; } };
const status = m => $('#status').textContent = m;

// ---------- autosave ----------
async function flush() {
  clearTimeout(timer); timer = null;
  if (!cur) return;
  try {
    status('Saving…');
    const label = await cloud.save(cur, S);
    const item = list.find(r => r.id === cur);
    if (item) item.label = label; else list.unshift({ id: cur, label });
    renderAccount();
    status('Saved to cloud ✓');
  } catch (e) { status('Cloud save failed: ' + e.message); }
}
onChange(() => {
  if (quiet || !cur) return;
  status('Saving…');
  clearTimeout(timer); timer = setTimeout(flush, 800);
});

// ---------- account + resume list ----------
function renderAccount() {
  const u = cloud.userInfo();
  $('#account').innerHTML = `
  <div class="flex items-center justify-between gap-2"><h2 class="font-bold">My resumes</h2>
    <span class="text-xs text-slate-500 truncate">${u ? (u.anon ? 'Guest' : esc(u.email)) : ''}</span></div>
  <div class="flex gap-2 mt-3">
    <select id="pick" class="field">${list.map(r => `<option value="${r.id}" ${r.id === cur ? 'selected' : ''}>${esc(r.label)}</option>`).join('')}</select>
    <button class="btn btn-g" data-act="new">New</button><button class="btn btn-g" data-act="del">Delete</button></div>
  ${u?.anon
    ? `<button class="btn btn-p w-full mt-3" data-act="auth">Sign in with Google</button>
       <p class="text-xs text-slate-500 mt-2">Guests are saved in this browser's account only. Sign in to open your resumes on any device.</p>`
    : `<button class="btn btn-g w-full mt-3" data-act="out">Sign out</button>`}`;
}

async function openResume(id) {
  const d = await cloud.load(id);
  cur = id;
  replace({ ...blank(), ...d });
  silently(refreshAll); renderAccount();
}

async function loadAll() {
  try {
    status('Connecting…');
    await cloud.ready;
    list = await cloud.list();
    if (list.length) await openResume(list[0].id);
    else { cur = cloud.newId(); await flush(); }   // first visit: save what is on screen
    renderAccount(); status('Saved to cloud ✓');
  } catch (e) { status('Offline – ' + e.message); }
}

async function newResume(data = blank()) {
  await flush();
  cur = cloud.newId();
  replace(data);
  silently(refreshAll);
  await flush();
}

async function deleteResume() {
  if (!confirm('Delete this resume? This cannot be undone.')) return;
  await cloud.remove(cur);
  list = list.filter(r => r.id !== cur);
  if (list.length) await openResume(list[0].id);
  else { cur = null; await newResume(); }
  renderAccount();
}

// ---------- events ----------
document.addEventListener('input', e => {
  const p = e.target.dataset?.p;
  if (p) { setPath(p, e.target.value); renderPreview(); }
});

document.addEventListener('change', async e => {
  if (e.target.id === 'pick') { await flush(); await openResume(e.target.value); }
});

document.addEventListener('click', async e => {
  const a = e.target.closest('[data-act]')?.dataset.act;
  if (a) {
    try {
      if (a === 'new') await newResume();
      if (a === 'del') await deleteResume();
      if (a === 'auth') { await flush(); await cloud.google(); await loadAll(); }
      if (a === 'out') { await flush(); await cloud.logout(); cur = null; replace(blank()); silently(refreshAll); await loadAll(); }
    } catch (err) { status(err.code === 'auth/operation-not-allowed' ? 'Enable Google sign-in in Firebase console' : err.message); }
    return;
  }
  const t = e.target.closest('[data-add],[data-del],[data-tpl],[data-acc]');
  if (!t) return;
  const { add, del, tpl, acc } = t.dataset;
  if (add) { S[add].push(add === 'exp' ? { role: '', co: '', dates: '', pts: '' } : add === 'proj' ? { name: '', tech: '', pts: '' } : { deg: '', school: '', dates: '' }); renderForm(); }
  if (del) { const [k, i] = del.split('.'); S[k].splice(+i, 1); renderForm(); }
  if (tpl) S.tpl = tpl;
  if (acc) S.acc = acc;
  renderChrome(); renderPreview();
});

$('#btn-sample').onclick = () => newResume(sample());
$('#btn-pdf').onclick = () => window.print();

addEventListener('beforeprint', () => { $('#wrap').style.cssText = ''; $('#stage').style.height = 'auto'; });
addEventListener('afterprint', fit);
addEventListener('resize', fit);

// ---------- start ----------
silently(refreshAll);   // show last local copy instantly
loadAll();              // then sync with Firebase
