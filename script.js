// ==========================================
// 1. TRANSLATIONS DICTIONARY (ES / EN)
// ==========================================
const translations = {
  es: {
    // Nav
    nav_about: "Sobre Mí",
    nav_skills: "Habilidades",
    nav_projects: "Proyectos en Vivo",
    nav_github: "Métricas GitHub",
    nav_contact: "Contacto",
    
    // Hero
    hero_badge: "Disponible para Pasantías & Oportunidades",
    hero_greeting: "Hola, soy",
    hero_role: "Desarrollador Full-Stack & Móvil | Estudiante de Ing. de Software",
    hero_desc: "Especializado en construir aplicaciones móviles fluidas con Flutter y backends escalables con Node.js, Java y C#. Enfocado en código limpio, arquitecturas modernas y soluciones innovadoras.",
    hero_btn_projects: "Explorar Proyectos",
    hero_btn_contact: "Contáctame",
    hero_btn_github: "GitHub Oficial",
    
    // About
    about_badge: "Perfil & Filosofía",
    about_title: "Sobre Mí & Enfoque Técnico",
    about_p1: "Soy estudiante de <strong>Ingeniería de Software / Sistemas</strong> con un fuerte enfoque en el desarrollo de productos digitales ágiles, robustos y escalables.",
    about_p2: "Me apasiona el ecosistema de <strong>Flutter & Dart</strong> para soluciones móviles, así como el diseño de arquitecturas de backend eficientes y bases de datos optimizadas.",
    about_card1_title: "Desarrollo Móvil Multiplataforma",
    about_card1_desc: "Interfaces reactivas, fluidas y con excelente experiencia de usuario en Android e iOS con Flutter.",
    about_card2_title: "Arquitectura & Backend",
    about_card2_desc: "Diseño de APIs RESTful seguras, patrones de diseño limpios y microservicios con Node.js, Java y C#.",
    about_card3_title: "Bases de Datos & Cloud",
    about_card3_desc: "Modelado eficiente relacional (PostgreSQL, MySQL) y NoSQL (Firebase, MongoDB).",
    about_card4_title: "DevOps & Metodologías",
    about_card4_desc: "Control de versiones Git, contenedores Docker, CI/CD y mentalidad de mejora continua.",

    // Skills
    skills_badge: "Stack Tecnológico",
    skills_title: "Habilidades & Tecnologías",
    filter_all: "Todos",
    filter_mobile: "Móvil",
    filter_backend: "Backend & Web",
    filter_db: "Bases de Datos",
    filter_tools: "Herramientas",

    // Projects (Dynamic GitHub)
    projects_badge: "Repositorios en Vivo",
    projects_title: "Proyectos Destacados en GitHub",
    projects_desc: "Conectado en tiempo real a la API de GitHub para mostrar repositorios públicos actualizados.",
    proj_stars: "Estrellas",
    proj_forks: "Forks",
    proj_updated: "Actualizado",
    proj_view_repo: "Ver Repositorio",
    proj_loading: "Sincronizando repositorios desde GitHub...",

    // GitHub Stats (Dynamic Native)
    github_badge: "Métricas en Tiempo Real",
    github_title: "Estadísticas & Top Lenguajes",
    github_desc: "Datos calculados en vivo directamente de mis repositorios y commits públicos.",
    stat_repos: "Repositorios Públicos",
    stat_stars: "Estrellas Totales",
    stat_followers: "Seguidores",
    stat_langs_title: "Distribución de Lenguajes Más Usados",

    // Contact
    contact_badge: "¿Hablamos?",
    contact_title: "¿Tienes una vacante o proyecto en mente?",
    contact_desc: "Estoy activamente disponible para pasantías de ingeniería de software, puestos junior y proyectos de desarrollo.",
    contact_copy_btn: "Copiar Email",
    contact_send_mail: "Enviar Correo Directo",
    contact_linkedin_btn: "Conectar en LinkedIn",
    contact_toast: "¡Correo electrónico copiado al portapapeles! 🚀",

    // Footer
    footer_text: "Diseñado y desarrollado por JDkinior. Todos los derechos reservados."
  },
  en: {
    // Nav
    nav_about: "About Me",
    nav_skills: "Skills",
    nav_projects: "Live Projects",
    nav_github: "GitHub Metrics",
    nav_contact: "Contact",
    
    // Hero
    hero_badge: "Open to Internships & Opportunities",
    hero_greeting: "Hi, I'm",
    hero_role: "Full-Stack & Mobile Developer | Software Engineering Student",
    hero_desc: "Specialized in crafting fluid mobile applications with Flutter and scalable backends with Node.js, Java, and C#. Dedicated to clean code, modern architecture, and innovative solutions.",
    hero_btn_projects: "Explore Projects",
    hero_btn_contact: "Get in Touch",
    hero_btn_github: "Official GitHub",
    
    // About
    about_badge: "Profile & Philosophy",
    about_title: "About Me & Technical Focus",
    about_p1: "I am a <strong>Software Engineering / Computer Science Student</strong> with a deep focus on building scalable, high-performance digital products.",
    about_p2: "Passionate about the <strong>Flutter & Dart</strong> ecosystem for cross-platform mobile experiences, as well as robust backend architecture and data design.",
    about_card1_title: "Cross-Platform Mobile",
    about_card1_desc: "Creating responsive, fluid, and accessible mobile apps with Flutter & Dart for Android & iOS.",
    about_card2_title: "Architecture & Backend",
    about_card2_desc: "Designing secure RESTful APIs, clean patterns, and services with Node.js, Java, and C#.",
    about_card3_title: "Databases & Cloud",
    about_card3_desc: "Efficient data modeling in relational (PostgreSQL, MySQL) and NoSQL (Firebase, MongoDB).",
    about_card4_title: "DevOps & Tooling",
    about_card4_desc: "Version control with Git, Docker containers, CI/CD, and agile problem solving.",

    // Skills
    skills_badge: "Tech Stack",
    skills_title: "Skills & Technologies",
    filter_all: "All",
    filter_mobile: "Mobile",
    filter_backend: "Backend & Web",
    filter_db: "Databases",
    filter_tools: "Tools",

    // Projects (Dynamic GitHub)
    projects_badge: "Live Repositories",
    projects_title: "Featured GitHub Projects",
    projects_desc: "Connected in real-time to GitHub REST API showcasing live public repositories.",
    proj_stars: "Stars",
    proj_forks: "Forks",
    proj_updated: "Updated",
    proj_view_repo: "View Repository",
    proj_loading: "Syncing repositories from GitHub...",

    // GitHub Stats (Dynamic Native)
    github_badge: "Real-time Metrics",
    github_title: "Analytics & Top Languages",
    github_desc: "Live calculated data directly from my public repositories and commits.",
    stat_repos: "Public Repositories",
    stat_stars: "Total Stars Earned",
    stat_followers: "Followers",
    stat_langs_title: "Top Languages Breakdown",

    // Contact
    contact_badge: "Let's Connect",
    contact_title: "Have an internship or project in mind?",
    contact_desc: "I am actively open to software engineering internships, junior developer roles, and collaborations.",
    contact_copy_btn: "Copy Email",
    contact_send_mail: "Send Direct Email",
    contact_linkedin_btn: "Connect on LinkedIn",
    contact_toast: "Email address copied to clipboard! 🚀",

    // Footer
    footer_text: "Designed and built by JDkinior. All rights reserved."
  }
};

let currentLang = localStorage.getItem('jdkinior_lang') || 'es';

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('jdkinior_lang', lang);
  
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });

  const langToggleText = document.getElementById('langToggleText');
  if (langToggleText) {
    langToggleText.textContent = lang === 'es' ? 'EN 🇺🇸' : 'ES 🇪🇸';
  }

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// ==========================================
// 2. THEME MANAGER (DARK / LIGHT MODE)
// ==========================================
let currentTheme = localStorage.getItem('jdkinior_theme') || 'dark';

function applyTheme(theme) {
  currentTheme = theme;
  localStorage.setItem('jdkinior_theme', theme);
  const html = document.documentElement;

  if (theme === 'dark') {
    html.classList.add('dark');
  } else {
    html.classList.remove('dark');
  }
}

function toggleTheme() {
  const isDark = document.documentElement.classList.contains('dark');
  applyTheme(isDark ? 'light' : 'dark');
}

// ==========================================
// 3. ORGANIC DYNAMIC TRIANGULATION (ASYMMETRIC LIVING MESH + AMBIENT PARTICLES)
// ==========================================
function initTriangleCanvas() {
  const canvas = document.getElementById('triangleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width, height;
  const spacing = window.innerWidth < 768 ? 52 : 68;
  const rowHeight = spacing * Math.sqrt(3) / 2;
  const interactionRadius = window.innerWidth < 768 ? 160 : 220;

  let vertices = [];
  let triangles = [];
  let edges = [];

  let mouseX = -2000;
  let mouseY = -2000;
  let easedMouseX = -2000;
  let easedMouseY = -2000;

  function initMesh() {
    vertices = [];
    triangles = [];
    edges = [];
    const edgeSet = new Set();

    const cols = Math.ceil(width / spacing) + 3;
    const rows = Math.ceil(height / rowHeight) + 3;

    const grid = {};

    for (let r = -1; r < rows; r++) {
      grid[r] = {};
      const y = r * rowHeight;
      const xOffset = (r % 2 !== 0) ? spacing / 2 : 0;

      for (let c = -1; c < cols; c++) {
        // Random organic jitter for natural asymmetric triangles
        const jx = (Math.random() - 0.5) * (spacing * 0.50);
        const jy = (Math.random() - 0.5) * (rowHeight * 0.50);
        const baseX = c * spacing + xOffset + jx;
        const baseY = y + jy;

        // ~35% of vertices act as visible ambient floating particles
        const isAmbient = Math.random() < 0.35;
        const ambientBaseAlpha = isAmbient ? (0.16 + Math.random() * 0.16) : 0;

        const idx = vertices.length;
        vertices.push({
          baseX: baseX,
          baseY: baseY,
          x: baseX,
          y: baseY,
          isAmbient: isAmbient,
          ambientBaseAlpha: ambientBaseAlpha,
          twinkleSpeed: 0.0010 + Math.random() * 0.0016,
          twinklePhase: Math.random() * Math.PI * 2,
          radius: isAmbient ? (1.5 + Math.random() * 1.2) : 2.2,
          mouseAlpha: 0,
          targetMouseAlpha: 0,
          pointAlpha: 0,
          // Organic floating drift parameters
          freqX: 0.0006 + Math.random() * 0.0009,
          freqY: 0.0006 + Math.random() * 0.0009,
          phaseX: Math.random() * Math.PI * 2,
          phaseY: Math.random() * Math.PI * 2,
          ampX: 7 + Math.random() * 9,
          ampY: 7 + Math.random() * 9
        });
        grid[r][c] = idx;
      }
    }

    for (let r = -1; r < rows - 1; r++) {
      for (let c = -1; c < cols - 1; c++) {
        if (
          grid[r] && grid[r + 1] &&
          grid[r][c] !== undefined && grid[r][c + 1] !== undefined &&
          grid[r + 1][c] !== undefined && grid[r + 1][c + 1] !== undefined
        ) {
          const tl = grid[r][c];
          const tr = grid[r][c + 1];
          const bl = grid[r + 1][c];
          const br = grid[r + 1][c + 1];

          let tList;
          if (r % 2 === 0) {
            tList = [[tl, tr, bl], [tr, br, bl]];
          } else {
            tList = [[tl, tr, br], [tl, br, bl]];
          }

          tList.forEach(t => {
            triangles.push(t);
            for (let i = 0; i < 3; i++) {
              const a = Math.min(t[i], t[(i + 1) % 3]);
              const b = Math.max(t[i], t[(i + 1) % 3]);
              const key = `${a}_${b}`;
              if (!edgeSet.has(key)) {
                edgeSet.add(key);
                edges.push([a, b]);
              }
            }
          });
        }
      }
    }
  }

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    initMesh();
  }

  window.addEventListener('resize', resize);
  resize();

  function updateMouse(x, y) {
    mouseX = x;
    mouseY = y;
  }

  window.addEventListener('mousemove', (e) => {
    updateMouse(e.clientX, e.clientY);
  });

  window.addEventListener('touchmove', (e) => {
    if (e.touches && e.touches.length > 0) {
      updateMouse(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  window.addEventListener('mouseleave', () => {
    mouseX = -2000;
    mouseY = -2000;
  });

  window.addEventListener('touchend', () => {
    mouseX = -2000;
    mouseY = -2000;
  });

  function render(time) {
    ctx.clearRect(0, 0, width, height);

    // Easing creates the smooth trailing delay
    easedMouseX += (mouseX - easedMouseX) * 0.12;
    easedMouseY += (mouseY - easedMouseY) * 0.12;

    const isDark = document.documentElement.classList.contains('dark');

    // 1. Update vertex positions and visibility (both ambient & mouse)
    for (let i = 0; i < vertices.length; i++) {
      const v = vertices[i];

      // Smooth harmonic undulation
      const floatX = Math.sin(time * v.freqX + v.phaseX) * v.ampX;
      const floatY = Math.cos(time * v.freqY + v.phaseY) * v.ampY;
      const curBaseX = v.baseX + floatX;
      const curBaseY = v.baseY + floatY;

      const dx = easedMouseX - curBaseX;
      const dy = easedMouseY - curBaseY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < interactionRadius) {
        const factor = 1 - dist / interactionRadius;
        v.targetMouseAlpha = Math.pow(factor, 1.2);
        // Subtle organic deflection towards cursor
        const pull = factor * 11;
        v.x += (curBaseX + (dx / (dist || 1)) * pull - v.x) * 0.15;
        v.y += (curBaseY + (dy / (dist || 1)) * pull - v.y) * 0.15;
      } else {
        // Smoothly resets to floating base when away from cursor
        v.targetMouseAlpha = 0;
        v.x += (curBaseX - v.x) * 0.15;
        v.y += (curBaseY - v.y) * 0.15;
      }

      // Smooth decay / delay for mouse interaction
      v.mouseAlpha += (v.targetMouseAlpha - v.mouseAlpha) * 0.10;

      // Ambient particle gentle breathing / twinkling at low intensity
      let ambientAlpha = 0;
      if (v.isAmbient) {
        const twinkle = (Math.sin(time * v.twinkleSpeed + v.twinklePhase) + 1) * 0.5;
        ambientAlpha = v.ambientBaseAlpha * (0.65 + 0.35 * twinkle);
      }

      // Point overall alpha (ambient when far, intense when hovered)
      v.pointAlpha = Math.max(ambientAlpha, v.mouseAlpha);
    }

    // 2. Draw Asymmetric Triangles (Surfaces) - only where mouse is active!
    for (let i = 0; i < triangles.length; i++) {
      const [i1, i2, i3] = triangles[i];
      const v1 = vertices[i1];
      const v2 = vertices[i2];
      const v3 = vertices[i3];

      const minMouseAlpha = Math.min(v1.mouseAlpha, v2.mouseAlpha, v3.mouseAlpha);
      if (minMouseAlpha > 0.03) {
        ctx.beginPath();
        ctx.moveTo(v1.x, v1.y);
        ctx.lineTo(v2.x, v2.y);
        ctx.lineTo(v3.x, v3.y);
        ctx.closePath();

        ctx.fillStyle = isDark
          ? `rgba(16, 185, 129, ${minMouseAlpha * 0.22})`
          : `rgba(52, 211, 153, ${minMouseAlpha * 0.18})`;
        ctx.fill();
      }
    }

    // 3. Draw Connecting Edges - only where mouse is active!
    for (let i = 0; i < edges.length; i++) {
      const [i1, i2] = edges[i];
      const v1 = vertices[i1];
      const v2 = vertices[i2];

      const edgeMouseAlpha = Math.min(v1.mouseAlpha, v2.mouseAlpha);
      if (edgeMouseAlpha > 0.02) {
        ctx.beginPath();
        ctx.moveTo(v1.x, v1.y);
        ctx.lineTo(v2.x, v2.y);
        ctx.strokeStyle = isDark
          ? `rgba(52, 211, 153, ${edgeMouseAlpha * 0.75})`
          : `rgba(16, 185, 129, ${edgeMouseAlpha * 0.70})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    // 4. Draw Points (Ambient floating particles + High-intensity active vertices)
    for (let i = 0; i < vertices.length; i++) {
      const v = vertices[i];
      if (v.pointAlpha > 0.02) {
        ctx.beginPath();
        ctx.arc(v.x, v.y, v.radius, 0, Math.PI * 2);

        if (v.mouseAlpha > 0.2) {
          // Intense active state near cursor
          ctx.fillStyle = isDark
            ? `rgba(110, 231, 183, ${v.pointAlpha})`
            : `rgba(5, 150, 105, ${v.pointAlpha})`;
          ctx.shadowColor = isDark
            ? 'rgba(52, 211, 153, 0.8)'
            : 'rgba(16, 185, 129, 0.6)';
          ctx.shadowBlur = 6 * v.mouseAlpha;
          ctx.fill();
          ctx.shadowBlur = 0;
        } else {
          // Subtle ambient floating particle state
          ctx.fillStyle = isDark
            ? `rgba(110, 231, 183, ${v.pointAlpha})`
            : `rgba(16, 185, 129, ${v.pointAlpha})`;
          ctx.fill();
        }
      }
    }

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
}

// ==========================================
// 4. SCROLL PROGRESS & REVEAL ANIMATIONS
// ==========================================
function initScrollFeatures() {
  const progressBar = document.getElementById('scrollProgressBar');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const progressCircle = backToTopBtn ? backToTopBtn.querySelector('.progress-circle') : null;
  const circumference = 2 * Math.PI * 23;

  if (progressCircle) {
    progressCircle.style.strokeDasharray = `${circumference} ${circumference}`;
    progressCircle.style.strokeDashoffset = `${circumference}`;
  }

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) : 0;

    if (progressBar) {
      progressBar.style.width = `${scrollPercent * 100}%`;
    }

    if (backToTopBtn) {
      if (scrollTop > 250) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }

      if (progressCircle) {
        const offset = circumference - scrollPercent * circumference;
        progressCircle.style.strokeDashoffset = offset;
      }
    }

    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    let currentSectionId = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 140;
      const sectionHeight = section.offsetHeight;
      if (scrollTop >= sectionTop && scrollTop < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('text-emerald-500', 'font-semibold');
      } else {
        link.classList.remove('text-emerald-500', 'font-semibold');
      }
    });
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    root: null,
    threshold: 0.08,
    rootMargin: '0px 0px -20px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  initCardInteractions();
}

function initCardInteractions() {
  const cards = document.querySelectorAll('.glass-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}

// ==========================================
// 5. GITHUB REST API SERVICE (REAL DATA)
// ==========================================
const GITHUB_USERNAME = 'JDkinior';

const LANGUAGE_COLORS = {
  Dart: '#00B4AB',
  JavaScript: '#F7DF1E',
  TypeScript: '#3178C6',
  HTML: '#E34F26',
  CSS: '#1572B6',
  Java: '#ED8B00',
  'C#': '#239120',
  Python: '#3776AB',
  Shell: '#89e051',
  Vue: '#41B883',
  Other: '#10b981'
};

const FALLBACK_REPOS = [
  {
    name: "MediTime",
    description: "Aplicación móvil desarrollada en Flutter/Dart para la gestión y recordatorio inteligente de recetas médicas y tratamientos.",
    html_url: "https://github.com/JDkinior/MediTime",
    language: "Dart",
    stargazers_count: 2,
    forks_count: 0,
    topics: ["flutter", "dart", "healthcare", "mobile-app"],
    updated_at: "2026-08-20T12:00:00Z",
    featured: true
  },
  {
    name: "Tabordic-Taller-2-DSS",
    description: "Proyecto de desarrollo de software y arquitectura de sistemas con buenas prácticas de ingeniería.",
    html_url: "https://github.com/JDkinior/Tabordic-Taller-2-DSS",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    topics: ["javascript", "software-design", "clean-code"],
    updated_at: "2026-07-15T12:00:00Z",
    featured: false
  },
  {
    name: "Tabordic-s",
    description: "Componente web y maquetación interactiva con enfoque responsivo y accesible.",
    html_url: "https://github.com/JDkinior/Tabordic-s",
    language: "HTML",
    stargazers_count: 0,
    forks_count: 0,
    topics: ["html5", "css3", "web"],
    updated_at: "2026-06-10T12:00:00Z",
    featured: false
  },
  {
    name: "zenityOS",
    description: "Sistema y utilidades de automatización con enfoque en rendimiento y desarrollo estructurado.",
    html_url: "https://github.com/JDkinior/zenityOS",
    language: "Shell",
    stargazers_count: 0,
    forks_count: 0,
    topics: ["automation", "os", "devops"],
    updated_at: "2026-05-18T12:00:00Z",
    featured: false
  }
];

async function loadGitHubData() {
  try {
    const userRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`);
    let userData = { public_repos: 21, followers: 0, following: 0 };
    if (userRes.ok) {
      userData = await userRes.json();
    }

    const reposRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`);
    let repos = [];
    if (reposRes.ok) {
      repos = await reposRes.json();
    } else {
      repos = FALLBACK_REPOS;
    }

    let totalStars = 0;
    const languageCounts = {};

    repos.forEach(repo => {
      totalStars += repo.stargazers_count || 0;
      if (repo.language) {
        languageCounts[repo.language] = (languageCounts[repo.language] || 0) + 1;
      }
    });

    renderStats(userData.public_repos || repos.length, totalStars, userData.followers || 0);
    renderLanguages(languageCounts);
    renderRepositories(repos);

  } catch (error) {
    console.error('Error loading GitHub data:', error);
    renderStats(21, 2, 0);
    renderLanguages({ Dart: 4, JavaScript: 8, HTML: 5, Java: 2, CSS: 2 });
    renderRepositories(FALLBACK_REPOS);
  }
}

function renderStats(reposCount, totalStars, followers) {
  const r = document.getElementById('statTotalRepos');
  const s = document.getElementById('statTotalStars');
  const f = document.getElementById('statTotalFollowers');
  if (r) r.textContent = reposCount;
  if (s) s.textContent = totalStars;
  if (f) f.textContent = followers;
}

function renderLanguages(langCounts) {
  const total = Object.values(langCounts).reduce((a, b) => a + b, 0);
  const container = document.getElementById('githubLangsBreakdown');
  const barContainer = document.getElementById('langProgressBar');
  if (!container || !barContainer) return;

  container.innerHTML = '';
  barContainer.innerHTML = '';

  const sortedLangs = Object.entries(langCounts).sort((a, b) => b[1] - a[1]);

  sortedLangs.slice(0, 5).forEach(([lang, count]) => {
    const percentage = ((count / total) * 100).toFixed(1);
    const color = LANGUAGE_COLORS[lang] || '#10b981';

    const segment = document.createElement('div');
    segment.style.width = `${percentage}%`;
    segment.style.backgroundColor = color;
    segment.title = `${lang}: ${percentage}%`;
    segment.className = 'h-full transition-all duration-700';
    barContainer.appendChild(segment);

    const item = document.createElement('div');
    item.className = 'flex items-center justify-between p-2.5 rounded-xl bg-slate-500/5 border border-emerald-500/20 text-xs';
    item.innerHTML = `
      <div class="flex items-center space-x-2.5">
        <span class="w-2.5 h-2.5 rounded-full" style="background-color: ${color}"></span>
        <span class="font-medium">${lang}</span>
      </div>
      <span class="font-mono text-emerald-500 font-semibold">${percentage}%</span>
    `;
    container.appendChild(item);
  });
}

function renderRepositories(repos) {
  const grid = document.getElementById('githubProjectsGrid');
  if (!grid) return;
  grid.innerHTML = '';

  const sorted = [...repos].sort((a, b) => {
    if (a.name.toLowerCase() === 'meditime') return -1;
    if (b.name.toLowerCase() === 'meditime') return 1;
    return (b.stargazers_count || 0) - (a.stargazers_count || 0);
  });

  const displayRepos = sorted.slice(0, 6);

  displayRepos.forEach(repo => {
    const isFeatured = repo.name.toLowerCase() === 'meditime';
    const langColor = LANGUAGE_COLORS[repo.language] || '#34d399';
    const desc = repo.description || 'Proyecto de desarrollo de software desarrollado por JDkinior.';
    
    const card = document.createElement('div');
    card.className = `glass-card rounded-3xl p-7 flex flex-col justify-between space-y-6 ${
      isFeatured ? 'border-emerald-500/50 md:col-span-2 shadow-lg' : ''
    }`;

    let topicsHtml = '';
    if (repo.topics && repo.topics.length > 0) {
      topicsHtml = repo.topics.slice(0, 4).map(t => 
        `<span class="px-2.5 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-mono text-emerald-600 dark:text-emerald-300">#${t}</span>`
      ).join(' ');
    }

    card.innerHTML = `
      <div class="space-y-4">
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-2">
            ${isFeatured ? `
              <span class="px-3 py-1 rounded-full badge-emerald text-xs font-semibold flex items-center space-x-1.5">
                <i data-lucide="sparkles" class="w-3.5 h-3.5 text-emerald-500"></i>
                <span>Proyecto Destacado</span>
              </span>
            ` : `
              <span class="px-2.5 py-0.5 rounded-full bg-slate-500/10 border border-slate-500/20 text-xs font-mono">
                Public Repo
              </span>
            `}
          </div>

          <div class="flex items-center space-x-3 text-xs text-slate-400 font-mono">
            <span class="flex items-center space-x-1"><i data-lucide="star" class="w-3.5 h-3.5 text-yellow-400 fill-yellow-400"></i> <span>${repo.stargazers_count || 0}</span></span>
            <span class="flex items-center space-x-1"><i data-lucide="git-fork" class="w-3.5 h-3.5"></i> <span>${repo.forks_count || 0}</span></span>
          </div>
        </div>

        <h3 class="text-xl sm:text-2xl font-bold transition-colors">
          ${repo.name}
        </h3>

        <p class="text-xs sm:text-sm leading-relaxed opacity-85">
          ${desc}
        </p>

        ${topicsHtml ? `<div class="flex flex-wrap gap-1.5 pt-1">${topicsHtml}</div>` : ''}
      </div>

      <div class="pt-4 border-t border-slate-500/15 flex items-center justify-between">
        <div class="flex items-center space-x-2 text-xs font-medium">
          <span class="w-3 h-3 rounded-full" style="background-color: ${langColor}"></span>
          <span>${repo.language || 'Software'}</span>
        </div>

        <a href="${repo.html_url}" target="_blank" class="px-4 py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500 hover:text-white border border-emerald-500/30 text-xs font-semibold transition-all flex items-center space-x-1.5">
          <span>Ver en GitHub</span>
          <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
        </a>
      </div>
    `;

    grid.appendChild(card);
  });

  if (window.lucide) {
    window.lucide.createIcons();
  }

  initCardInteractions();
}

// ==========================================
// 6. TERMINAL CODE ANIMATION (HERO)
// ==========================================
const terminalCodeSnippet = `const developer = {
  name: "JDkinior",
  role: "Full-Stack & Mobile Developer",
  focus: ["Flutter", "Dart", "Node.js", "Java", "C#"],
  status: "🟢 Available for Opportunities & Internships",
  location: "Colombia",
  passion: "Clean Architecture & High-Performance Apps"
};`;

function initTerminal() {
  const terminalContent = document.getElementById('terminalCode');
  if (!terminalContent) return;
  terminalContent.textContent = terminalCodeSnippet;
}

// ==========================================
// 7. UTILITIES
// ==========================================
function copyEmail(email) {
  navigator.clipboard.writeText(email).then(() => {
    showToast(translations[currentLang].contact_toast);
  }).catch(err => {
    console.error('Error copying email:', err);
  });
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}

function filterSkills(category) {
  const cards = document.querySelectorAll('.skill-card');
  const buttons = document.querySelectorAll('.filter-btn');

  buttons.forEach(btn => {
    if (btn.getAttribute('data-filter') === category) {
      btn.classList.add('bg-emerald-500/20', 'text-emerald-500', 'border-emerald-500/50');
      btn.classList.remove('opacity-70', 'border-transparent');
    } else {
      btn.classList.remove('bg-emerald-500/20', 'text-emerald-500', 'border-emerald-500/50');
      btn.classList.add('opacity-70', 'border-transparent');
    }
  });

  cards.forEach(card => {
    const cat = card.getAttribute('data-category');
    if (category === 'all' || cat.includes(category)) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}

function setupMobileMenu() {
  const toggleBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (!toggleBtn || !mobileMenu) return;

  toggleBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}

// ==========================================
// 8. INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  applyTheme(currentTheme);
  setLanguage(currentLang);
  initTriangleCanvas();
  initTerminal();
  initScrollFeatures();
  loadGitHubData();
  setupMobileMenu();

  const langBtn = document.getElementById('langToggle');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      setLanguage(currentLang === 'es' ? 'en' : 'es');
    });
  }

  const themeBtns = document.querySelectorAll('.theme-toggle-btn');
  themeBtns.forEach(btn => {
    btn.addEventListener('click', toggleTheme);
  });

  if (window.lucide) {
    window.lucide.createIcons();
  }
});
