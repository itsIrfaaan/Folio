export const $ = s => document.querySelector(s);
export const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
export const pts = t => (t || '').split('\n').filter(x => x.trim());
export const skills = t => (t || '').split(',').map(x => x.trim()).filter(Boolean);
export const contact = d => [d.email, d.phone, d.city, d.link].filter(Boolean).map(esc);
export const getPath = (o, p) => p.split('.').reduce((a, k) => a?.[k], o);
