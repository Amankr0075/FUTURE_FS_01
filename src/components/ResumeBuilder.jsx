import { useEffect, useState } from 'react';

const projects = [
  { name: 'Rasoi Junction — Restaurant Management System', details: ['Developed a 5th semester college mini project for restaurant management with ordering and reservation-oriented workflows.', 'Built a full-stack application using React.js frontend, Node.js backend, and MongoDB Atlas for cloud data storage.', 'Designed a polished food-service experience with intuitive UI for menu browsing, order placement, and table reservations.'] },
  { name: 'GroupSathi — Collaborative Group Management Platform', details: ['Developed a full-stack collaborative platform enabling users to create and manage groups, schedule activities, and improve team communication.', 'Implemented RESTful APIs using Django with MongoDB for efficient data storage and retrieval.', 'Designed a responsive UI ensuring seamless experience across desktop and mobile devices.'] },
  { name: 'AmanCart — E-Commerce Website', details: ['Built a full-featured e-commerce application with product browsing, user authentication, shopping cart, and order management.', 'Implemented secure user sessions and database-backed product catalog using Flask and MongoDB.', 'Designed intuitive UI/UX flow for product discovery, checkout, and order tracking.'] },
  { name: 'Personal Portfolio Website', details: ['Designed and developed a modern portfolio website with dark/light mode, typing animations, scroll-reveal effects, and a working contact form.', 'Built with React.js (Vite) following component-based architecture with fully responsive layout.'] },
  { name: 'LeadFlow CRM — Smart Lead Management', details: ['Built a full-stack CRM for managing leads end-to-end.', 'Implemented analytics, conversion tracking, status pipelines, growth charts, and role-based user management.', 'Built with React.js, Vite, CSS, JavaScript, and MongoDB.'] },
  { name: 'Royal Spice — Premium Indian Restaurant Website', details: ['Designed and deployed a premium restaurant website with an award-winning fine dining theme, animated hero section, and smooth scroll navigation.', 'Implemented interactive menu, photo gallery, and table reservation section with pure HTML, CSS, and JavaScript.', 'Deployed live on GitHub Pages as part of the Future Interns internship program.'] },
];
const certifications = [
  { name: 'AWS Academy Graduate - Cloud Foundations', detail: 'AWS Academy · Amazon Web Services, Jul 2026', order: 202607 },
  { name: 'Computer Networks and Internet Protocol', detail: 'NPTEL · IIT Kharagpur (Swayam), Jan-Apr 2026', order: 202604 },
  { name: 'Network Addressing & Basic Troubleshooting', detail: 'Cisco Networking Academy · Parul University, Dec 2025', order: 202512 },
  { name: 'Design of Data Structures using C', detail: 'CodeTantra · Parul University, Dec 2025', order: 202512 },
  { name: 'Database Management System (DBMS)', detail: 'CodeTantra · Parul University, Dec 2025', order: 202512 },
  { name: 'Object Oriented Programming through Java', detail: 'CodeTantra · Parul University, Dec 2025', order: 202512 },
  { name: 'Operating Systems Basics', detail: 'Cisco Networking Academy · Parul University, Jul 2025', order: 202507 },
];
const experiences = [
  { name: 'Full Stack Web Development Intern - Future Interns', detail: 'Built real-world web features using Python, Flask, Django, MongoDB, and collaborated with cross-functional development teams.' },
  { name: 'Open Source Contributor', detail: 'Actively maintaining public repositories on GitHub (github.com/Amankr0075), contributing to collaborative workflows and version control best practices.' },
  { name: 'Active LeetCode Practitioner', detail: 'Regularly solving DSA problems to strengthen algorithmic thinking and problem-solving skills (leetcode.com/u/amankr0075).' },
];
const skillRows = [
  ...['Python', 'Java', 'C++', 'C', 'JavaScript', 'HTML5', 'CSS3'].map(name => ({ name, group: 'Programming Languages' })),
  ...['Flask', 'Django', 'React.js', 'REST APIs', 'Node.js (Learning)'].map(name => ({ name, group: 'Frameworks & Libraries' })),
  ...['MongoDB', 'MySQL', 'DBMS'].map(name => ({ name, group: 'Databases' })),
  ...['Data Structures', 'Algorithms', 'DSA with Java', 'OOP', 'Operating Systems', 'Computer Networks', 'Distributed Systems', 'Problem Solving', 'Software Development', 'Scalability'].map(name => ({ name, group: 'DSA & Core CS' })),
  ...['Git', 'GitHub', 'VS Code', 'Figma', 'Postman'].map(name => ({ name, group: 'Tools & Platforms' })),
];

const ResumeBuilder = () => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState({ projects: [0, 1], certifications: [0, 3], experiences: [0], skills: [] });
  useEffect(() => { const show = () => setOpen(true); window.addEventListener('open-resume-builder', show); return () => window.removeEventListener('open-resume-builder', show); }, []);
  const select = (group, index) => setSelected(value => ({ ...value, [group]: value[group].includes(index) ? value[group].filter(i => i !== index) : [...value[group], index] }));
  const choices = (group, values) => values.map((item, index) => { const label = typeof item === 'string' ? item : item.name; return <label className="resume-option" key={label}><input type="checkbox" checked={selected[group].includes(index)} onChange={() => select(group, index)} /><span>{label}</span></label>; });
  const print = () => {
    window.dispatchEvent(new Event('resume-downloaded'));
    const list = (items) => items.slice().sort((a, b) => (b.order || 0) - (a.order || 0)).map(item => {
      if (typeof item === 'string') return `<li>${item}</li>`;
      const linkedDetail = item.detail
        .replace('github.com/Amankr0075', '<a href="https://github.com/Amankr0075">github.com/Amankr0075</a>')
        .replace('leetcode.com/u/amankr0075', '<a href="https://leetcode.com/u/amankr0075/">leetcode.com/u/amankr0075</a>');
      return `<li><b>${item.name}</b> - ${linkedDetail}</li>`;
    }).join('');
    const defaultSkillsMarkup = '<b>Programming Languages:</b> Python, Java, C++, C, JavaScript, HTML5, CSS3<br><b>Frameworks & Libraries:</b> Flask, Django, React.js, REST APIs, Node.js (Learning)<br><b>Databases:</b> MongoDB, MySQL, DBMS<br><b>DSA & Core CS:</b> Data Structures, Algorithms, DSA with Java, OOP, Operating Systems, Computer Networks, Distributed Systems, Problem Solving, Software Development, Scalability<br><b>Tools & Platforms:</b> Git, GitHub, VS Code, Figma, Postman';
    const selectedGroups = selected.skills.reduce((groups, index) => {
      const skill = skillRows[index];
      (groups[skill.group] ||= []).push(skill.name);
      return groups;
    }, {});
    const skillsMarkup = selected.skills.length ? Object.entries(selectedGroups).map(([group, skills]) => `<b>${group}:</b> ${skills.join(', ')}`).join('<br>') : defaultSkillsMarkup;
    const popup = window.open('', '_blank');
    if (!popup) return;
    popup.document.write(`<!doctype html><title>Aman Kumar Resume</title><style>@page{size:A4;margin:0}*{box-sizing:border-box;font-family:'Times New Roman',Times,serif!important}body{margin:0;color:#111;font-size:9.4pt;line-height:1.3}.page{max-width:210mm;min-height:297mm;margin:auto;padding:10mm 13mm}.header{text-align:center;border-bottom:1.5px solid #000;padding-bottom:5px}.header h1{margin:0 0 3px;font-size:21pt;letter-spacing:.055em}.contact{font-size:8.9pt}.contact a{color:#0000EE;text-decoration:none}.location{font-size:8.8pt;color:#333}section{margin-top:7px}h2{margin:0 0 3px;padding-bottom:2px;border-bottom:1px solid #000;font-size:10pt;letter-spacing:.05em}p{margin:2px 0}.edu{display:flex;justify-content:space-between;gap:8px}.edu b{font-size:9.5pt}.muted{font-style:italic;color:#444;font-size:8.7pt}.skills{font-size:9pt}.project{margin:4px 0}.project b{font-size:9.4pt}.project ul{margin:1px 0 3px}.project li{font-size:8.7pt}ul{margin:2px 0;padding-left:16px}li{margin:2px 0;font-size:8.9pt}</style><main class="page"><header class="header"><h1>AMAN KUMAR</h1><div class="contact">+91 9693435471 | <a href="mailto:amankumar3432k@gmail.com">amankumar3432k@gmail.com</a> | <a href="https://github.com/Amankr0075">GitHub ↗</a> | <a href="https://www.linkedin.com/in/amanxelon">LinkedIn ↗</a> | <a href="https://leetcode.com/u/amankr0075/">LeetCode ↗</a> | <a href="https://amankr0075.github.io/FUTURE_FS_01/">Portfolio ↗</a></div><div class="location">Vadodara, Gujarat - 391760, India</div></header><section><h2>OBJECTIVE</h2><p>Motivated and curious 3rd-year B.Tech CSE student with a strong foundation in Python, web development, Flask, Django, MongoDB, and JavaScript, seeking a Full Stack Development internship to apply practical skills and contribute to real-world projects. I am deeply passionate about continuously gaining new skills and believe that hands-on experience in live, production-grade environments is the best way to grow. I bring strong analytical thinking, teamwork, and communication skills to every challenge.</p></section><section><h2>EDUCATION</h2><div class="edu"><div><b>Parul University - Vadodara, Gujarat</b><br>Bachelor of Technology (B.Tech) in Computer Science & Engineering<br><i class="muted">Current: 3rd Year | Expected Graduation: 2028</i></div><div>2024 - 2028</div></div><div class="edu"><div><b>Holy Cross School - CBSE Board</b><br>Class XII - Science Stream (Physics, Chemistry, Mathematics)</div><div>2024</div></div><div class="edu"><div><b>Agrasen DAV Public School - CBSE Board</b><br>Class X - All Subjects</div><div>2022</div></div></section><section><h2>TECHNICAL SKILLS</h2><p class="skills"><b>Programming Languages:</b> Python, Java, C, JavaScript, HTML5, CSS3<br><b>Frameworks & Libraries:</b> Flask, Django, React.js, REST APIs, Node.js (Learning)<br><b>Databases:</b> MongoDB, MySQL, DBMS<br><b>DSA & Core CS:</b> Data Structures using C, DSA with Java, Computer Networks, Operating Systems, OOP<br><b>Tools & Platforms:</b> Git, GitHub, VS Code, Figma, Postman</p></section><section><h2>PROJECTS</h2>${selected.projects.map(i => `<div class="project"><b>${projects[i].name}</b><ul>${list(projects[i].details)}</ul></div>`).join('')}</section><section><h2>CERTIFICATIONS & COURSES</h2><ul>${list(selected.certifications.map(i => certifications[i]))}</ul></section><section><h2>ACHIEVEMENTS & EXPERIENCE</h2><ul>${list(selected.experiences.map(i => experiences[i]))}</ul></section><section><h2>LANGUAGES</h2><p>Hindi <i>(Native)</i> | English <i>(Professional Working Proficiency)</i></p></section></main><script>window.onload=()=>window.print()<\/script>`);
    popup.document.close();
    const skillsSection = popup.document.querySelector('.skills');
    if (skillsSection) skillsSection.innerHTML = skillsMarkup;
    const contactSection = popup.document.querySelector('.contact');
    if (contactSection) {
      contactSection.style.cssText = 'display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:4px 16px;font-size:8.9pt;line-height:1.35;';
      contactSection.innerHTML = '<span>+91 9693435471</span><span>|</span><a href="mailto:amankumar3432k@gmail.com">amankumar3432k@gmail.com</a><span>|</span><a href="https://github.com/Amankr0075">GitHub ↗</a><span>|</span><a href="https://www.linkedin.com/in/amanxelon">LinkedIn ↗</a><span>|</span><a href="https://leetcode.com/u/amankr0075/">LeetCode ↗</a><span>|</span><a href="https://amankr0075.github.io/FUTURE_FS_01/">Portfolio ↗</a>';
    }
  };
  if (!open) return null;
  return <div className="resume-builder-backdrop" role="dialog" aria-modal="true"><div className="resume-builder"><button className="resume-builder-close" onClick={() => setOpen(false)} aria-label="Close">×</button><span className="section-tag">// resume.builder</span><h2>Choose your <span>highlights</span></h2><p>Select any projects, certifications, experiences, and skills you want to include. Leaving Skills unselected preserves the default `resume.html` format.</p><div className="resume-builder-columns"><fieldset><legend>Projects</legend>{choices('projects', projects)}</fieldset><fieldset><legend>Certifications</legend>{choices('certifications', certifications)}</fieldset><fieldset><legend>Internships & activities</legend>{choices('experiences', experiences)}</fieldset><fieldset className="resume-skills-selector"><legend>Technical Skills <small>Optional</small></legend>{choices('skills', skillRows)}</fieldset></div><button className="resume-builder-download" onClick={print}>Generate one-page resume</button></div></div>;
};
export default ResumeBuilder;
