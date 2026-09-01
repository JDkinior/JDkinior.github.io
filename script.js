// Translations Dictionary
const translations = {
  es: {
    // Nav
    nav_about: "Sobre Mí",
    nav_skills: "Habilidades",
    nav_projects: "Proyectos",
    nav_github: "GitHub Stats",
    nav_contact: "Contacto",
    
    // Hero
    hero_badge: "Disponible para Oportunidades & Pasantías",
    hero_greeting: "Hola, soy",
    hero_role: "Desarrollador Full-Stack & Móvil | Estudiante de Ing. de Software",
    hero_desc: "Especializado en crear aplicaciones móviles fluidas con Flutter y sistemas web robustos con Node.js, Java y C#. Enfocado en código limpio, escalabilidad y experiencias intuitivas.",
    hero_btn_projects: "Ver Proyectos",
    hero_btn_contact: "Contáctame",
    hero_btn_github: "Perfil de GitHub",
    
    // About
    about_badge: "Conóceme",
    about_title: "Sobre Mí & Enfoque",
    about_p1: "Soy estudiante de <strong>Ingeniería de Software / Sistemas</strong> con una sólida pasión por la construcción de productos digitales modernos.",
    about_p2: "Mi objetivo es transformar desafíos complejos en aplicaciones móviles elegantes y arquitecturas de backend altamente escalables.",
    about_card1_title: "Desarrollo Móvil Multiplataforma",
    about_card1_desc: "Construcción de interfaces fluidas, reactivas y accesibles con Flutter y Dart para Android e iOS.",
    about_card2_title: "Arquitectura & Backend",
    about_card2_desc: "Diseño de APIs RESTful, microservicios y código limpio con Node.js, Java, C# y .NET.",
    about_card3_title: "Bases de Datos & Cloud",
    about_card3_desc: "Modelado eficiente en bases relacionales (PostgreSQL, MySQL) y NoSQL (Firebase, MongoDB).",
    about_card4_title: "Buenas Prácticas & DevOps",
    about_card4_desc: "Control de versiones con Git, contenedores Docker y metodologías ágiles orientadas a resultados.",

    // Skills
    skills_badge: "Stack Tecnológico",
    skills_title: "Habilidades & Tecnologías",
    filter_all: "Todos",
    filter_mobile: "Móvil",
    filter_backend: "Backend & Web",
    filter_db: "Bases de Datos",
    filter_tools: "Herramientas",

    // Projects
    projects_badge: "Portafolio",
    projects_title: "Proyectos Destacados",
    proj1_desc: "Aplicación móvil desarrollada en Flutter/Dart para la gestión integral de recetas médicas, control y recordatorio inteligente de tratamientos y salud.",
    proj1_feat1: "Seguimiento y registro de medicamentos",
    proj1_feat2: "Interfaz reactiva y amigable",
    proj1_feat3: "Arquitectura escalable en Dart",
    proj_btn_view: "Ver en GitHub",
    proj_btn_demo: "Detalles",

    proj2_title: "Arquitectura Backend & REST API",
    proj2_desc: "Servicios web robustos con autenticación segura JWT, control de acceso por roles y persistencia optimizada de datos.",
    proj2_feat1: "Autenticación & Autorización",
    proj2_feat2: "Control de errores y logs",
    proj2_feat3: "Conexión a PostgreSQL / MongoDB",

    proj3_title: "Plataforma Web Interactiva",
    proj3_desc: "Aplicación web moderna con componentes reutilizables, consumo de APIs y diseño totalmente adaptativo.",
    proj3_feat1: "UI/UX moderna & fluida",
    proj3_feat2: "Integración con Cloud / Firebase",
    proj3_feat3: "Despliegue continuo",

    // GitHub
    github_badge: "Actividad",
    github_title: "Métricas & Estadísticas de GitHub",
    github_desc: "Mi actividad de código continuo y lenguajes más utilizados en repositorios públicos.",

    // Contact
    contact_badge: "Hablemos",
    contact_title: "¿Tienes un proyecto o vacante en mente?",
    contact_desc: "Estoy activamente abierto a ofertas laborales, pasantías y colaboraciones en proyectos.",
    contact_copy_btn: "Copiar Correo",
    contact_send_mail: "Enviar un Correo",
    contact_linkedin_btn: "Conectar en LinkedIn",
    contact_toast: "¡Correo electrónico copiado al portapapeles! 🚀",

    // Footer
    footer_text: "Diseñado y desarrollado por JDkinior. Todos los derechos reservados."
  },
  en: {
    // Nav
    nav_about: "About Me",
    nav_skills: "Skills",
    nav_projects: "Projects",
    nav_github: "GitHub Stats",
    nav_contact: "Contact",
    
    // Hero
    hero_badge: "Open to Internships & Work Opportunities",
    hero_greeting: "Hi, I'm",
    hero_role: "Full-Stack & Mobile Developer | Software Engineering Student",
    hero_desc: "Specialized in building seamless mobile apps with Flutter and scalable web backends with Node.js, Java, and C#. Dedicated to clean architecture and intuitive user experiences.",
    hero_btn_projects: "View Projects",
    hero_btn_contact: "Get in Touch",
    hero_btn_github: "GitHub Profile",
    
    // About
    about_badge: "Get to know me",
    about_title: "About Me & Focus",
    about_p1: "I am a <strong>Software Engineering / Computer Science Student</strong> passionate about building impactful, high-performance software.",
    about_p2: "My focus is turning complex challenges into elegant cross-platform mobile apps and scalable backend solutions.",
    about_card1_title: "Cross-Platform Mobile",
    about_card1_desc: "Crafting fluid, reactive, and accessible UIs with Flutter & Dart for Android & iOS.",
    about_card2_title: "Architecture & Backend",
    about_card2_desc: "Designing RESTful APIs, clean architectures, and microservices using Node.js, Java, C#, and .NET.",
    about_card3_title: "Databases & Cloud",
    about_card3_desc: "Efficient data modeling in relational (PostgreSQL, MySQL) and NoSQL (Firebase, MongoDB) systems.",
    about_card4_title: "Best Practices & DevOps",
    about_card4_desc: "Version control with Git, containerization with Docker, and agile development workflows.",

    // Skills
    skills_badge: "Tech Stack",
    skills_title: "Skills & Technologies",
    filter_all: "All",
    filter_mobile: "Mobile",
    filter_backend: "Backend & Web",
    filter_db: "Databases",
    filter_tools: "Tools",

    // Projects
    projects_badge: "Portfolio",
    projects_title: "Featured Projects",
    proj1_desc: "Cross-platform mobile application built with Flutter & Dart for medical prescription management, treatment tracking, and user healthcare convenience.",
    proj1_feat1: "Medication & prescription tracking",
    proj1_feat2: "Intuitive and responsive mobile UI",
    proj1_feat3: "Clean Architecture in Dart",
    proj_btn_view: "View on GitHub",
    proj_btn_demo: "Details",

    proj2_title: "Backend Architecture & REST API",
    proj2_desc: "Scalable backend services featuring JWT authentication, role-based access control, and optimized database persistence.",
    proj2_feat1: "Auth & Security integration",
    proj2_feat2: "Error handling & logging",
    proj2_feat3: "PostgreSQL / MongoDB connection",

    proj3_title: "Interactive Web Platform",
    proj3_desc: "Modern responsive web application with reusable component architecture and cloud service integration.",
    proj3_feat1: "Modern & fluid UI/UX",
    proj3_feat2: "Firebase / Cloud integration",
    proj3_feat3: "CI/CD & fast deployments",

    // GitHub
    github_badge: "Activity",
    github_title: "GitHub Metrics & Analytics",
    github_desc: "Continuous coding activity and top languages across public repositories.",

    // Contact
    contact_badge: "Let's Connect",
    contact_title: "Have a project or opportunity in mind?",
    contact_desc: "I am actively open to internships, junior software engineer roles, and collaborative projects.",
    contact_copy_btn: "Copy Email",
    contact_send_mail: "Send an Email",
    contact_linkedin_btn: "Connect on LinkedIn",
    contact_toast: "Email copied to clipboard! 🚀",

    // Footer
    footer_text: "Designed and built by JDkinior. All rights reserved."
  }
};

let currentLang = localStorage.getItem('jdkinior_lang') || 'es';

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('jdkinior_lang', lang);
  
  // Update texts
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });

  // Update button label
  const langToggleBtn = document.getElementById('langToggleText');
  if (langToggleBtn) {
    langToggleBtn.textContent = lang === 'es' ? 'EN 🇺🇸' : 'ES 🇪🇸';
  }

  // Refresh Lucide icons
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// Copy Email Function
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

// Tech Filter logic
function filterSkills(category) {
  const cards = document.querySelectorAll('.skill-card');
  const buttons = document.querySelectorAll('.filter-btn');

  buttons.forEach(btn => {
    if (btn.getAttribute('data-filter') === category) {
      btn.classList.add('bg-sky-500/20', 'text-sky-400', 'border-sky-500/50');
      btn.classList.remove('text-slate-400', 'border-slate-800');
    } else {
      btn.classList.remove('bg-sky-500/20', 'text-sky-400', 'border-sky-500/50');
      btn.classList.add('text-slate-400', 'border-slate-800');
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

// Mobile Menu Toggle
function setupMobileMenu() {
  const toggleBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const links = mobileMenu.querySelectorAll('a');

  toggleBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  setLanguage(currentLang);
  setupMobileMenu();

  const langBtn = document.getElementById('langToggle');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      setLanguage(currentLang === 'es' ? 'en' : 'es');
    });
  }

  // Lucide Icons init
  if (window.lucide) {
    window.lucide.createIcons();
  }
});
