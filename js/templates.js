import { esc, pts, skills, contact } from './utils.js';

const body = (d, a) => {
  const h = t => `<h3 style="color:${a};font-weight:800;font-size:14px;margin:22px 0 8px">${t}</h3>`;
  return `${d.summary ? h('Profile') + `<p>${esc(d.summary)}</p>` : ''}
  ${d.exp.some(e => e.role || e.co) ? h('Experience') + d.exp.map(e => `<div style="margin-bottom:14px">
    <div style="display:flex;justify-content:space-between;gap:10px"><b>${esc(e.role)}</b><span style="color:#667;white-space:nowrap">${esc(e.dates)}</span></div>
    <div style="color:#556">${esc(e.co)}</div>
    <ul style="margin:4px 0 0 16px;list-style:disc">${pts(e.pts).map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>`).join('') : ''}
  ${(d.proj || []).some(p => p.name) ? h('Projects') + d.proj.map(p => `<div style="margin-bottom:12px"><b>${esc(p.name)}</b>${p.tech ? `<div style="color:#556">${esc(p.tech)}</div>` : ''}<ul style="margin:3px 0 0 16px;list-style:disc">${pts(p.pts).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('') : ''}
  ${d.edu.some(e => e.deg || e.school) ? h('Education') + d.edu.map(e => `<div style="margin-bottom:8px;display:flex;justify-content:space-between;gap:10px">
    <div><b>${esc(e.deg)}</b><div style="color:#556">${esc(e.school)}</div></div><span style="color:#667;white-space:nowrap">${esc(e.dates)}</span></div>`).join('') : ''}`;
};

const side = 'margin:30px 0 8px;font-weight:700;border-bottom:1px solid rgba(255,255,255,.35);padding-bottom:4px';

function modern(d) {
  const a = d.acc;
  return `<div class="mod" style="display:flex;min-height:1122px">
  <aside style="width:250px;background:${a};color:#fff;padding:40px 26px">
    <div style="font-size:28px;font-weight:800;line-height:1.1">${esc(d.name) || 'Your Name'}</div>
    <div style="opacity:.85;margin-top:6px">${esc(d.title)}</div>
    <h4 style="${side}">Contact</h4>
    ${contact(d).map(c => `<div style="margin-bottom:6px;word-break:break-all;font-size:12px">${c}</div>`).join('')}
    ${skills(d.skills).length ? `<h4 style="${side}">Skills</h4>${skills(d.skills).map(s => `<div style="margin-bottom:5px">${esc(s)}</div>`).join('')}` : ''}
  </aside>
  <div style="flex:1;padding:40px 36px">${body(d, a)}</div></div>`;
}

function classic(d) {
  const a = d.acc;
  const h = t => `<h3 class="rs" style="font-weight:700;font-size:14px;border-bottom:1.5px solid #222;margin:20px 0 8px;padding-bottom:2px">${t}</h3>`;
  return `<div class="rs" style="padding:48px 52px">
  <div style="text-align:center"><div style="font-size:32px;font-weight:700">${esc(d.name) || 'Your Name'}</div>
  <div style="color:${a};font-weight:600">${esc(d.title)}</div>
  <div style="font-size:12px;color:#444;margin-top:4px">${contact(d).join(' &nbsp;|&nbsp; ')}</div></div>
  ${d.summary ? h('Summary') + `<p>${esc(d.summary)}</p>` : ''}
  ${d.exp.some(e => e.role || e.co) ? h('Experience') + d.exp.map(e => `<div style="margin-bottom:12px">
    <div style="display:flex;justify-content:space-between"><b>${esc(e.role)}${e.co ? ', ' + esc(e.co) : ''}</b><i>${esc(e.dates)}</i></div>
    <ul style="margin:3px 0 0 18px;list-style:disc">${pts(e.pts).map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>`).join('') : ''}
  ${(d.proj || []).some(p => p.name) ? h('Projects') + d.proj.map(p => `<div style="margin-bottom:12px"><b>${esc(p.name)}</b>${p.tech ? `<div style="color:#556">${esc(p.tech)}</div>` : ''}<ul style="margin:3px 0 0 16px;list-style:disc">${pts(p.pts).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('') : ''}
  ${d.edu.some(e => e.deg || e.school) ? h('Education') + d.edu.map(e => `<div style="display:flex;justify-content:space-between;margin-bottom:6px">
    <span><b>${esc(e.deg)}</b>${e.school ? ', ' + esc(e.school) : ''}</span><i>${esc(e.dates)}</i></div>`).join('') : ''}
  ${skills(d.skills).length ? h('Skills') + `<p>${skills(d.skills).map(esc).join(' • ')}</p>` : ''}</div>`;
}

function minimal(d) {
  const a = d.acc;
  const h = t => `<h3 style="color:${a};font-weight:700;font-size:12px;margin:26px 0 8px">${t}</h3>`;
  return `<div style="padding:52px 56px">
  <div style="border-left:6px solid ${a};padding-left:16px"><div style="font-size:34px;font-weight:800;line-height:1.1">${esc(d.name) || 'Your Name'}</div>
  <div style="font-size:15px;color:#556;margin-top:4px">${esc(d.title)}</div></div>
  <div style="margin-top:12px;font-size:12px;color:#556;display:flex;flex-wrap:wrap;gap:4px 18px">${contact(d).map(c => `<span>${c}</span>`).join('')}</div>
  ${body(d, a)}
  ${skills(d.skills).length ? h('Skills') + `<div style="display:flex;flex-wrap:wrap;gap:6px">${skills(d.skills).map(s => `<span style="border:1px solid ${a};color:${a};border-radius:99px;padding:2px 10px;font-size:12px">${esc(s)}</span>`).join('')}</div>` : ''}</div>`;
}

export const TPL = { modern: ['Modern', modern], classic: ['Classic (ATS-safe)', classic], minimal: ['Minimal', minimal] };
export const COLORS = ['#3b4cca', '#0f766e', '#b4233c', '#1f2937', '#9a5b13'];
