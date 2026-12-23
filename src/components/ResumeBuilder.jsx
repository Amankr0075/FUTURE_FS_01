import { useEffect, useState } from 'react';

const projects = ['Rasoi Junction — Restaurant Management', 'GroupSathi', 'AmanCart — E-Commerce Website', 'Personal Portfolio Website', 'LeadFlow CRM — Smart Lead Management', 'Royal Spice — Restaurant Website'];
const certifications = ['Design of Data Structures using C — CodeTantra', 'Database Management System — CodeTantra', 'Object Oriented Programming through Java — CodeTantra', 'Operating Systems Basics — Cisco Networking Academy', 'Network Addressing & Basic Troubleshooting — Cisco Networking Academy', 'Computer Networks and Internet Protocol — NPTEL', 'AWS Academy Graduate — Cloud Foundations'];
const experiences = ['Full Stack Web Development Intern — Future Interns', 'Open Source Contributor', 'Active LeetCode Practitioner'];

const ResumeBuilder = () => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState({ projects: [0, 1], certifications: [0, 3], experiences: [0] });
  useEffect(() => { const show = () => setOpen(true); window.addEventListener('open-resume-builder', show); return () => window.removeEventListener('open-resume-builder', show); }, []);
  const select = (group, index) => setSelected(value => ({ ...value, [group]: value[group].includes(index) ? value[group].filter(i => i !== index) : [...value[group], index] }));
  const choices = (group, values) => values.map((label, index) => <label className="resume-option" key={label}><input type="checkbox" checked={selected[group].includes(index)} onChange={() => select(group, index)} /><span>{label}</span></label>);
  const print = () => {
    const list = (items) => items.map(item => `<li>${item}</li>`).join('');
    const popup = window.open('', '_blank');
    if (!popup) return;
    popup.document.write(`<!doctype html><title>Aman Kumar Resume</title><style>@page{size:A4;margin:10mm}*{box-sizing:border-box}body{color:#102334;font:9.5pt Arial;line-height:1.35}.page{max-width:190mm;margin:auto}header{border-bottom:2px solid #0f766e;padding-bottom:7px}h1{margin:0;color:#073b4c;font-size:22pt;letter-spacing:.08em}h2{margin:10px 0 4px;color:#0f766e;font-size:10pt;text-transform:uppercase;border-bottom:1px solid #b9d9df;padding-bottom:2px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}p{margin:3px 0}ul{margin:3px 0;padding-left:17px}li{margin:3px 0}.project{margin:5px 0}.project b{color:#073b4c}</style><main class="page"><header><h1>AMAN KUMAR</h1><p>Full Stack Web Developer · B.Tech Computer Science Engineering</p><p>Vadodara, Gujarat, India · +91 9693435471 · amankumar3432k@gmail.com</p><p>github.com/Amankr0075 · linkedin.com/in/amanxelon</p></header><section><h2>Profile</h2><p>Motivated B.Tech CSE student focused on scalable web applications and intelligent, user-centred digital experiences.</p></section><div class="grid"><section><h2>Education</h2><p><b>Parul University, Vadodara</b><br>B.Tech, Computer Science & Engineering · 2024–2028</p><p><b>Holy Cross School, CBSE</b><br>Class XII, Science Stream · 2022–2024</p><h2>Skills</h2><p>Python, Java, C, JavaScript, React.js, Flask, Django, MongoDB, MySQL, Git, GitHub, REST APIs</p></section><section><h2>Certifications</h2><ul>${list(selected.certifications.map(i => certifications[i]))}</ul><h2>Experience & Activities</h2><ul>${list(selected.experiences.map(i => experiences[i]))}</ul></section></div><section><h2>Selected Projects</h2>${selected.projects.map(i => `<p class="project"><b>${projects[i]}</b><br>Full-stack development project selected from portfolio.</p>`).join('')}</section></main><script>window.onload=()=>window.print()<\/script>`);
    popup.document.close();
  };
  if (!open) return null;
  return <div className="resume-builder-backdrop" role="dialog" aria-modal="true"><div className="resume-builder"><button className="resume-builder-close" onClick={() => setOpen(false)} aria-label="Close">×</button><span className="section-tag">// resume.builder</span><h2>Choose your <span>highlights</span></h2><p>Select any projects, certifications, and activities you want to include. The print view uses a compact one-page format.</p><div className="resume-builder-columns"><fieldset><legend>Projects</legend>{choices('projects', projects)}</fieldset><fieldset><legend>Certifications</legend>{choices('certifications', certifications)}</fieldset><fieldset><legend>Internships & activities</legend>{choices('experiences', experiences)}</fieldset></div><button className="resume-builder-download" onClick={print}>Generate one-page resume</button></div></div>;
};
export default ResumeBuilder;
