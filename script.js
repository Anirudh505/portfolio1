// Navbar scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// Mobile menu
const toggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');
toggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// Scroll animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-in,.fade-up').forEach(el => observer.observe(el));

// Skills data
const skills = [
  { title: "Languages", items: [
    { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
    { name: "C", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" },
    { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  ]},
  { title: "Frontend", items: [
    { name: "React.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
    { name: "Bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
  ]},
  { title: "Backend", items: [
    { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { name: "Express.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
  ]},
  { title: "Databases", items: [
    { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
    { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  ]},
  { title: "Tools", items: [
    { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
    { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
    { name: "Postman", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg" },
    { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
  ]},
];

const skillsGrid = document.getElementById('skillsGrid');
skills.forEach(cat => {
  const card = document.createElement('div');
  card.className = 'glass-card glow-border skill-card fade-up';
  card.innerHTML = `<h3>${cat.title}</h3><div class="skill-items">${cat.items.map(s =>
    `<div class="skill-item"><img src="${s.icon}" alt="${s.name}"/>${s.name}</div>`
  ).join('')}</div>`;
  skillsGrid.appendChild(card);
  observer.observe(card);
});

// Certifications
const certs = [
  "Deloitte Data Analytics Virtual Internship",
  "TCS ION Career Edge – Young Professional",
  "Responsive Web Design – freeCodeCamp",
  "Full Stack Development using React JS – Codelab Systems",
  "Data Structures and Algorithms Using Java – Infosys SpringBoard"
];
const certGrid = document.getElementById('certGrid');
certs.forEach(c => {
  const el = document.createElement('div');
  el.className = 'glass-card cert-item fade-up';
  el.innerHTML = `<span class="cert-icon">🏆</span><span>${c}</span>`;
  certGrid.appendChild(el);
  observer.observe(el);
});

// Education
const edu = [
  { title: "B.E. Computer Science and Engineering", place: "SDM Institute of Technology", date: "2022 – Present" },
  { title: "Class 12", place: "Score: 70.1%", date: "" },
  { title: "Class 10", place: "Score: 85.1%", date: "" },
];
const eduTimeline = document.getElementById('eduTimeline');
edu.forEach(e => {
  const el = document.createElement('div');
  el.className = 'edu-item fade-up';
  el.innerHTML = `<div class="edu-dot"></div><h3>${e.title}</h3><p class="edu-place">${e.place}</p>${e.date ? `<p class="edu-date">${e.date}</p>` : ''}`;
  eduTimeline.appendChild(el);
  observer.observe(el);
});
