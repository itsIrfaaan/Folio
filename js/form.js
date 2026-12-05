import { $, esc, getPath } from './utils.js';
import { S, persist } from './state.js';
import { TPL, COLORS } from './templates.js';

const inp = (l, p, ph = '', type = 'text') =>
  `<div><label class="l">${l}</label><input class="field" type="${type}" placeholder="${ph}" data-p="${p}" value="${esc(getPath(S, p))}"></div>`;
const txt = (l, p, ph = '', rows = 3) =>
  `<div><label class="l">${l}</label><textarea rows="${rows}" class="field" placeholder="${ph}" data-p="${p}">${esc(getPath(S, p))}</textarea></div>`;
const rm = (k, i, n) => n > 1 ? `<button class="text-xs text-red-600 font-semibold" data-del="${k}.${i}">Remove</button>` : '';
const sep = i => i ? 'pt-4 border-t' : '';

export function renderForm() {
  $('#form').innerHTML = `
  <div class="card"><h1 class="text-2xl font-extrabold tracking-tight">Build a resume employers read.</h1>
    <p class="text-sm text-slate-500 mt-1">Fill in the details. The preview updates as you type. Free, no sign-up.</p>
    <div class="mt-4">${inp('Resume name (only you see this)', 'label', 'e.g. Frontend Developer – Pixel Lab')}</div></div>
  <div class="card space-y-3"><h2 class="font-bold">Contact</h2>
    <div class="grid grid-cols-2 gap-3">${inp('Full name', 'name', 'Your name')}${inp('Job title', 'title', 'e.g. Frontend Developer')}
    ${inp('Email', 'email', 'you@email.com', 'email')}${inp('Phone', 'phone', '+880…')}
    ${inp('City, country', 'city', 'Dhaka, Bangladesh')}${inp('Portfolio / LinkedIn', 'link', 'github.com/you')}</div></div>
  <div class="card space-y-3"><h2 class="font-bold">Summary</h2>
    ${txt('2–3 sentences about what you do best', 'summary', 'Who you are, what you build, what you want next', 4)}</div>
  <div class="card space-y-4"><div class="flex justify-between items-center"><h2 class="font-bold">Work experience (optional)</h2>
    <button class="btn btn-g" data-add="exp">Add</button></div>
    ${S.exp.map((e, i) => `<div class="space-y-3 ${sep(i)}" style="border-color:var(--line)">
      <div class="grid grid-cols-2 gap-3">${inp('Role', `exp.${i}.role`, 'Frontend Intern')}${inp('Company', `exp.${i}.co`, 'Company, City')}</div>
      ${inp('Dates', `exp.${i}.dates`, 'Jan 2026 – Present')}
      ${txt('Achievements (one per line, start with a verb, add numbers)', `exp.${i}.pts`, 'Built…\nReduced…', 4)}
      ${rm('exp', i, S.exp.length)}</div>`).join('')}</div>
  <div class="card space-y-4"><div class="flex justify-between items-center"><h2 class="font-bold">Projects</h2>
    <button class="btn btn-g" data-add="proj">Add</button></div>
    ${S.proj.map((p, i) => `<div class="space-y-3 ${sep(i)}" style="border-color:var(--line)">
      ${inp('Project name', `proj.${i}.name`, 'Task manager app')}
      ${inp('Tech used', `proj.${i}.tech`, 'HTML · Tailwind CSS · Firebase')}
      ${txt('What you built (one per line)', `proj.${i}.pts`, 'Built…\nAdded…', 3)}
      ${rm('proj', i, S.proj.length)}</div>`).join('')}</div>
  <div class="card space-y-4"><div class="flex justify-between items-center"><h2 class="font-bold">Education</h2>
    <button class="btn btn-g" data-add="edu">Add</button></div>
    ${S.edu.map((e, i) => `<div class="space-y-3 ${sep(i)}" style="border-color:var(--line)">
      ${inp('Degree / course', `edu.${i}.deg`, 'Diploma in …')}
      <div class="grid grid-cols-2 gap-3">${inp('School', `edu.${i}.school`, 'Institute name')}${inp('Dates', `edu.${i}.dates`, '2024 – 2026')}</div>
      ${rm('edu', i, S.edu.length)}</div>`).join('')}</div>
  <div class="card space-y-3"><h2 class="font-bold">Skills</h2>
    ${txt('Separate with commas', 'skills', 'HTML, CSS, JavaScript, Git', 2)}</div>
  <p class="text-xs text-slate-500 pb-6">Tip: in the print dialog choose "Save as PDF" and turn off headers and footers.</p>`;
}

export function renderChrome() {
  $('#tabs').innerHTML = Object.entries(TPL).map(([k, [n]]) =>
    `<button class="tab btn btn-g ${S.tpl === k ? 'on' : ''}" data-tpl="${k}">${n}</button>`).join('');
  $('#swatches').innerHTML = `<span class="text-xs text-slate-500 mr-1">Accent</span>` + COLORS.map(c =>
    `<button aria-label="Accent ${c}" data-acc="${c}" class="w-6 h-6 rounded-full" style="background:${c};outline:${S.acc === c ? '2px solid ' + c : 'none'};outline-offset:2px"></button>`).join('');
}

export function fit() {
  const st = $('#stage'), paper = $('#paper'), k = Math.min(1, st.clientWidth / 794);
  $('#wrap').style.cssText = `transform:scale(${k});transform-origin:top left;width:794px;height:${paper.offsetHeight}px`;
  st.style.height = paper.offsetHeight * k + 'px';
}

export function renderPreview() {
  $('#paper').innerHTML = TPL[S.tpl][1](S);
  fit();
  persist();
}
