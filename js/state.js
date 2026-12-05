export const blank = () => ({
  tpl: 'modern', acc: '#3b4cca', label: '',
  name: '', title: '', email: '', phone: '', city: '', link: '', summary: '',
  exp: [{ role: '', co: '', dates: '', pts: '' }],
  proj: [{ name: '', tech: '', pts: '' }],
  edu: [{ deg: '', school: '', dates: '' }],
  skills: ''
});

export const sample = () => ({
  tpl: 'modern', acc: '#0f766e', label: 'Md Irfan – Frontend Developer Resume',
  name: 'Md Irfan', title: 'Frontend Developer | CSE Student',
  email: 'irfan.md.11140@gmail.com', phone: '+8801855795966', city: 'Chattogram, Bangladesh', link: '',
  summary: 'Frontend-focused Computer Science student at International Islamic University Chittagong who builds responsive web apps with HTML, CSS, Tailwind CSS and JavaScript. Has published multiple projects on GitHub, including Recipe Finder, Movie Ghor and Clinic Care. Also works with C and C++ and has an eye for graphic design. Seeking a frontend or web development internship.',
  exp: [{ role: 'Self-taught Frontend Developer', co: 'Personal projects & GitHub', dates: '2024 – Present',
    pts: 'Learned and practised HTML, CSS, Tailwind CSS and JavaScript by building real projects\nPublished multiple web apps on GitHub, including Recipe Finder, Movie Ghor and Clinic Care\nTurned design ideas into responsive pages that work on phones, tablets and desktops\nUsed Git and GitHub to version and share every project' }],
  proj: [
    { name: 'Recipe Finder', tech: 'HTML · CSS · JavaScript',
      pts: 'Web app for searching recipes and viewing their ingredients and cooking steps\nResponsive layout that works on mobile and desktop' },
    { name: 'Movie Ghor', tech: 'HTML · CSS · JavaScript',
      pts: 'Movie browsing website where users explore and discover films\nClean card-based interface with a responsive grid' },
    { name: 'Clinic Care', tech: 'HTML · CSS · JavaScript',
      pts: 'Clinic website that presents services and helps patients get in touch\nDesigned for easy reading on small screens' },
    { name: 'Folio – Free Resume Builder', tech: 'HTML · Tailwind CSS · JavaScript · Firebase',
      pts: 'Resume builder with live A4 preview, 3 templates and PDF download\nAutosaves resumes to Firebase Firestore with guest and Google sign-in' }
  ],
  edu: [{ deg: 'B.Sc. in Computer Science & Engineering', school: 'International Islamic University Chittagong', dates: '2024 – Present' }],
  skills: 'HTML, CSS, Tailwind CSS, JavaScript, Firebase, Git & GitHub, Responsive design, C, C++, Graphic design'
});

// S is one shared object; other modules import it and read/mutate it.
export const S = blank();
try { Object.assign(S, JSON.parse(localStorage.getItem('folio')) || {}); } catch {}

export const replace = data => { Object.keys(S).forEach(k => delete S[k]); Object.assign(S, data); };
let hook = null;
export const onChange = fn => { hook = fn; };
export const persist = () => { localStorage.setItem('folio', JSON.stringify(S)); hook?.(); };
export const setPath = (p, v) => {
  const k = p.split('.'); let o = S;
  k.slice(0, -1).forEach(x => o = o[x]);
  o[k.at(-1)] = v;
};
