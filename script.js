import { initScene3D } from './scene3d.js?v=19.4';

const hasTouchPointer = window.matchMedia('(pointer: coarse)').matches;

const translations = {
  es: {
    rail_hero: '01 Intro',
    rail_about: '02 Trayectoria',
    rail_sec: '05 Seguridad',
    rail_ai: '06 IA & ML',
    rail_skills: '07 Stack',
    rail_projects: '08 Repos',
    rail_contact: '09 Contacto',

    nav_about: 'Trayectoria',
    nav_sec: 'Invesoft & Parches',
    nav_ai: 'IA & ML',
    nav_projects: 'Repositorios',
    nav_contact: 'Contacto',
    nav_cv: 'CV PDF',

    hero_role: 'Desarrollador Móvil (Flutter), Web (Laravel/Node), Cloud (AWS) & Deep Learning',
    hero_desc: 'Culminé el plan de estudios de <strong>Ingeniería de Sistemas y Computación</strong> (Universidad de Cundinamarca, Ubaté) e iniciaré mi <strong>Especialización en Inteligencia Artificial</strong> en 2027. Certificado en <strong>AWS Technical Essentials</strong>, construyo apps móviles en Flutter/Firebase, sistemas seguros en Laravel 12, videojuegos 3D en Godot 4 y modelos de Deep Learning.',
    hero_btn_projects: 'Explorar Proyectos',
    hero_btn_cv_local: 'CV Local',
    kpi_repos: 'Repos GitHub',
    kpi_areas: 'Áreas Tech',
    hero_location_sub: 'Remoto & Presencial · Inglés A2–B1',

    about_badge: '02 / Formación, AWS & Áreas',
    about_title: 'Trayectoria Académica, Cloud & Dominios Técnicos',
    edu_tag: 'Educación Superior',
    edu_title: 'Ingeniería de Sistemas y Computación',
    edu_desc: 'Plan de estudios culminado (9.º semestre aprobado). Opción de grado: <strong>Especialización en Inteligencia Artificial</strong> (inicio 2027-I; grado estimado mediados de 2027).',
    aws_tag: 'Certificación Cloud',
    aws_desc: 'Arquitectura en la nube AWS: cómputo (EC2), almacenamiento (S3), redes (VPC), seguridad y gestión de identidades (IAM).',
    aws_btn: 'Ver Certificado PDF',

    domain1_title: 'Móvil Multiplataforma',
    domain1_desc: 'Flutter & Dart, Clean Architecture, Firebase Auth/Firestore, alarmas offline, MapLibre GL, TTS y PDF (MedDue).',
    domain2_title: 'Web & Backend Empresarial',
    domain2_desc: 'Laravel 12, PHP 8.2, Node.js, TypeScript, Java y C#/.NET con RBAC, auditoría y APIs RESTful (Invesoft, PlataformaDK).',
    domain3_title: 'IA, Deep Learning & Datos',
    domain3_desc: 'ConvDAE (TensorFlow/Keras), YOLO, K-Means, PCA, clasificación supervisada y chatbots LLM vía Groq/SSE.',
    domain4_title: 'Ciberseguridad Aplicativa',
    domain4_desc: 'Mitigación CSRF/OWASP, verificación de correo, control de roles RBAC, logs de auditoría y gestión de parches.',
    domain5_title: 'Videojuegos & 3D',
    domain5_desc: 'Godot Engine 4, GDScript, Jolt Physics 3D, Epic Online Services P2P, Blender y WebGL/Three.js (Proyecto Limbo).',
    domain6_title: 'Cloud, Redes & Simulación',
    domain6_desc: 'AWS, Firebase, Supabase, MySQL, PostgreSQL, Cisco Packet Tracer, FlexSim, Linux Debian y Docker.',

    exp_title: 'Experiencia Operativa & Logística (+3 años)',
    exp1_desc: 'Atención al cliente en alta demanda, gestión de pedidos y coordinación logística optimizando rutas y tiempos.',
    exp2_desc: 'Control de inventario de insumos y producto terminado bajo estándares de calidad y metas diarias.',
    exp3_desc: 'Toma y control de pedidos en alto volumen, resolución ágil de incidencias bajo presión y trabajo en equipo.',

    med_badge: '03 / Caso de Estudio Móvil · v2.38.0',
    med_desc: 'Aplicación móvil multiplataforma (proyecto de grado) desarrollada en <strong>Flutter & Dart</strong> con <strong>Clean Architecture</strong>, Provider y Result Pattern. Gestiona recetas médicas y adherencia terapéutica con alarmas nativas persistentes offline, modo Cuidador & Mascotas, geolocalización MapLibre GL, síntesis de voz (TTS) y exportación de reportes clínicos en PDF.',
    med_ai_title: 'IA Integrada en Producción',
    med_ai_desc: 'Chatbot médico bilingüe conectado a <strong>Groq API (Llama 3.1)</strong> con streaming SSE + micro-consejos clínicos con caché en disco de 12h.',
    med_alarm_title: 'Alarmas Offline & Multiperfil',
    med_alarm_desc: 'Notificaciones nativas persistentes incluso tras reinicio, modo Cuidador y gestión para dependientes y mascotas.',
    med_visit_web: 'Visitar Página Web',
    click_zoom: 'Clic en la pantalla para ampliar',

    limbo_badge: '04 / Videojuego 3D Cooperativo · v1.0.26',
    limbo_desc: 'Videojuego 3D multiplataforma (<strong>Windows y Android</strong>) con mecánicas cooperativas de doble plano (<strong>Vivo y Fantasma</strong>), grietas dimensionales, hordas de espectros enemigos y escenarios flotantes en <strong>Godot Engine 4</strong> con física <strong>Jolt Physics 3D</strong>.',
    limbo_net_title: 'Multijugador P2P & Epic Online Services',
    limbo_net_desc: 'Integración completa de lobbies, sesiones, autenticación, logros, estadísticas y red P2P mediante <strong>EOS (Epic Online Services)</strong>.',

    sec_badge: '05 / Seguridad de Aplicaciones, IA & Laravel 12',
    sec_title: 'Invesoft (Control de Inventarios con IA) & Gestión de Parches',
    invesoft_desc: 'Plataforma empresarial en <strong>Laravel 12 (PHP 8.2)</strong> con RBAC, verificación de correo, <em>SecurityHeaders</em>, observadores automáticos de auditoría y exportación en CSV/Excel/PDF. Integra <strong>Auditoría Rápida con IA (GroqService + Llama 3.1/3.3)</strong> que analiza el historial de 30 días, detecta quiebres de stock y genera planes de compra aprobables por el usuario.',
    invesoft_ai_box_title: 'Motor IA en Auditoría Rápida',
    invesoft_ai_box_desc: 'Botones rápidos de <em>Plan IA completo, Diagnóstico, Críticos, Ajustar mínimos, Revisar órdenes y Anomalías</em> con límite diario de consultas y aprobación explícita antes de ejecutar cambios.',
    patch_title: 'Gestión de Parches & Seguridad CSRF',
    patch_desc: 'Suite de seguridad aplicativa desarrollada en Laravel: <strong>Gestión de Parches</strong> con inventario de sistemas (SystemController), métricas en vivo (/dashboard-chart-data) y rutas autenticadas/verificadas, junto con laboratorios de mitigación <strong>CSRF / OWASP</strong>.',

    ai_badge: '06 / IA, Deep Learning & Simulación',
    ai_title: 'Deep Learning, FlexSim & Flujo con Agentes IA',
    dl_title: 'ConvDAE (MNIST), ML & Simulación FlexSim',
    dl_desc: 'Autoencoder convolucional de eliminación de ruido (ConvDAE sobre MNIST) logrando <strong>+11,08 dB en PSNR</strong> y <strong>+112 % en SSIM</strong>; modelos de clasificación, clustering K-Means/PCA, detección con YOLO y simulación de procesos operativos en FlexSim.',
    ai_step1_title: 'Arquitectura & Contexto',
    ai_step1_desc: 'Defino requisitos, modelos de datos y límites de seguridad antes de generar código.',
    ai_step2_title: 'Co-desarrollo con Agentes',
    ai_step2_desc: 'Orquestación de LLMs, agentes en IDE y servidores MCP para acelerar desarrollo y prototipos.',
    ai_step3_title: 'Auditoría & Pruebas',
    ai_step3_desc: 'Revisión crítica línea a línea, seguridad CSRF/RBAC y verificación real en navegador y móvil.',
    ai_step4_title: 'Entrega & Iteración',
    ai_step4_desc: 'Git limpio, documentación técnica y despliegue continuo enfocado en mantenibilidad.',

    skills_badge: '07 / Stack Tecnológico',
    skills_title: 'Habilidades & Tecnologías',
    skills_hint: 'Haz clic en cualquier tecnología para ver en qué proyectos míos la utilizo y detalles técnicos.',
    skill_projects_label: 'Proyectos donde la aplico:',
    filter_all: 'Todos',
    filter_mobile: 'Móvil',
    filter_backend: 'Backend & Web',
    filter_ai: 'IA & Datos',
    filter_sec3d: 'Seguridad & 3D',
    filter_db: 'Cloud & BD',
    filter_tools: 'Herramientas',

    projects_badge: '08 / Repositorios en Vivo',
    catalog_title: 'Todos los Repositorios Públicos',
    pfilter_all: 'Todos',
    pfilter_mobile: 'Móvil',
    pfilter_web: 'Web & Backend',
    pfilter_ai: 'IA & ML',
    pfilter_sec: 'Seguridad',
    pfilter_game: '3D & Sistemas',
    proj_view_repo: 'Ver Repositorio',
    proj_show_all: 'Ver todos los repositorios',
    proj_show_less: 'Mostrar menos',
    stat_langs_title: 'Distribución de Lenguajes en GitHub',

    contact_badge: '09 / Hablemos',
    contact_title: '¿Buscas talento para tu equipo?',
    contact_desc: 'Disponible para oportunidades en desarrollo de software (móvil/web), soporte TI, análisis de datos o roles operativos en Ubaté, Cundinamarca y modalidad remota.',
    cv_panel_title: 'Hojas de Vida (PDF)',
    cv_panel_desc: 'Elige la versión optimizada según el proceso de selección:',
    contact_toast: 'Correo invicant@gmail.com copiado al portapapeles.',
    footer_text: '© 2026 Jorge Eliecer Delgado Cortés · Ubaté, Cundinamarca, Colombia'
  },
  en: {
    rail_hero: '01 Intro',
    rail_about: '02 Background',
    rail_sec: '05 Security',
    rail_ai: '06 AI & ML',
    rail_skills: '07 Stack',
    rail_projects: '08 Repos',
    rail_contact: '09 Contact',

    nav_about: 'Background',
    nav_sec: 'Invesoft & Patches',
    nav_ai: 'AI & ML',
    nav_projects: 'Repositories',
    nav_contact: 'Contact',
    nav_cv: 'Resume PDF',

    hero_role: 'Mobile (Flutter), Web (Laravel/Node), Cloud (AWS) & Deep Learning Developer',
    hero_desc: 'Completed the <strong>Systems & Computing Engineering</strong> curriculum (Universidad de Cundinamarca, Ubaté) and starting my <strong>AI Specialization</strong> in 2027. Certified in <strong>AWS Technical Essentials</strong>, building Flutter/Firebase mobile apps, secure Laravel 12 systems, Godot 4 3D games, and Deep Learning models.',
    hero_btn_projects: 'Explore Projects',
    hero_btn_cv_local: 'Local CV',
    kpi_repos: 'GitHub Repos',
    kpi_areas: 'Tech Areas',
    hero_location_sub: 'Remote & On-site · English A2–B1',

    about_badge: '02 / Education, AWS & Domains',
    about_title: 'Academic Background, Cloud & Technical Domains',
    edu_tag: 'Higher Education',
    edu_title: 'Systems and Computing Engineering',
    edu_desc: 'Curriculum completed (9th semester passed). Degree track: <strong>Specialization in Artificial Intelligence</strong> (starting 2027-I; expected graduation mid-2027).',
    aws_tag: 'Cloud Certification',
    aws_desc: 'AWS cloud architecture fundamentals: compute (EC2), storage (S3), networking (VPC), security, and identity management (IAM).',
    aws_btn: 'View Certificate PDF',

    domain1_title: 'Cross-Platform Mobile',
    domain1_desc: 'Flutter & Dart, Clean Architecture, Firebase Auth/Firestore, offline alarms, MapLibre GL, TTS & PDF (MedDue).',
    domain2_title: 'Enterprise Web & Backend',
    domain2_desc: 'Laravel 12, PHP 8.2, Node.js, TypeScript, Java & C#/.NET with RBAC, audit logs, and REST APIs (Invesoft, PlataformaDK).',
    domain3_title: 'AI, Deep Learning & Data',
    domain3_desc: 'ConvDAE (TensorFlow/Keras), YOLO, K-Means, PCA, supervised classification, and Groq/SSE LLM chatbots.',
    domain4_title: 'Application Security',
    domain4_desc: 'CSRF/OWASP mitigation, email verification, RBAC access control, audit trails, and patch management.',
    domain5_title: 'GameDev & 3D',
    domain5_desc: 'Godot Engine 4, GDScript, Jolt Physics 3D, Epic Online Services P2P, Blender & WebGL/Three.js (Proyecto Limbo).',
    domain6_title: 'Cloud, Networks & Simulation',
    domain6_desc: 'AWS, Firebase, Supabase, MySQL, PostgreSQL, Cisco Packet Tracer, FlexSim, Linux Debian & Docker.',

    exp_title: 'Operational & Logistics Experience (3+ years)',
    exp1_desc: 'High-demand customer service, order management, and delivery logistics optimizing routes and response times.',
    exp2_desc: 'Inventory control of supplies and finished goods under strict quality standards and daily targets.',
    exp3_desc: 'High-volume order management, agile incident resolution under pressure, and teamwork.',

    med_badge: '03 / Mobile Case Study · v2.38.0',
    med_desc: 'Cross-platform mobile app (capstone project) built with <strong>Flutter & Dart</strong> using <strong>Clean Architecture</strong>, Provider, and Result Pattern. Manages prescriptions and adherence with persistent offline alarms, Caregiver & Pet multi-profile mode, MapLibre GL geolocation, TTS voice assistant, and PDF medical reports.',
    med_ai_title: 'Production AI Integration',
    med_ai_desc: 'Bilingual medical chatbot powered by <strong>Groq API (Llama 3.1)</strong> with SSE streaming + 12h disk-cached clinical AI micro-tips.',
    med_alarm_title: 'Offline Alarms & Multi-Profile',
    med_alarm_desc: 'Persistent native notifications even after device reboot, plus Caregiver mode for dependents and pets.',
    med_visit_web: 'Visit Website',
    click_zoom: 'Click screen to zoom',

    limbo_badge: '04 / 3D Co-op Game · v1.0.26',
    limbo_desc: 'Cross-platform 3D game (<strong>Windows & Android</strong>) with dual-plane cooperative mechanics (<strong>Living & Ghost</strong>), dimensional rifts, enemy specter waves, and floating islands in <strong>Godot Engine 4</strong> with <strong>Jolt Physics 3D</strong>.',
    limbo_net_title: 'P2P Multiplayer & Epic Online Services',
    limbo_net_desc: 'Full lobbies, sessions, auth, achievements, stats, and P2P networking via <strong>EOS (Epic Online Services)</strong>.',

    sec_badge: '05 / App Security, AI & Laravel 12',
    sec_title: 'Invesoft (AI Inventory Control) & Patch Management',
    invesoft_desc: 'Enterprise platform in <strong>Laravel 12 (PHP 8.2)</strong> with RBAC, email verification, <em>SecurityHeaders</em>, automatic audit observers, and CSV/Excel/PDF exports. Includes <strong>Quick Audit AI Assistant (GroqService + Llama 3.1/3.3)</strong> analyzing 30-day history, predicting stockouts, and building human-approved purchase plans.',
    invesoft_ai_box_title: 'AI Engine in Quick Audit',
    invesoft_ai_box_desc: 'Quick-action prompts for <em>Full AI Plan, Diagnostics, Critical Stock, Adjust Minimums, Review Orders, and Anomalies</em> with daily quota limits and explicit approval before execution.',
    patch_title: 'Patch Management & CSRF Security',
    patch_desc: 'Application security suite in Laravel: <strong>Patch Management</strong> with system inventory (SystemController), live analytics (/dashboard-chart-data), and verified auth routes, alongside <strong>CSRF / OWASP</strong> defense labs.',

    ai_badge: '06 / AI, Deep Learning & Simulation',
    ai_title: 'Deep Learning, FlexSim & AI Agent Workflow',
    dl_title: 'ConvDAE (MNIST), ML & FlexSim Simulation',
    dl_desc: 'Convolutional denoising autoencoder (ConvDAE on MNIST) achieving <strong>+11.08 dB PSNR</strong> and <strong>+112% SSIM</strong>; classification models, K-Means/PCA clustering, YOLO detection, and FlexSim process simulation.',
    ai_step1_title: 'Architecture & Context',
    ai_step1_desc: 'I define requirements, data models, and security boundaries before generating code.',
    ai_step2_title: 'Agent Co-Development',
    ai_step2_desc: 'Orchestrating LLMs, IDE agents, and MCP servers to accelerate delivery and prototyping.',
    ai_step3_title: 'Audit & Verification',
    ai_step3_desc: 'Line-by-line review, CSRF/RBAC security checks, and real browser/device verification.',
    ai_step4_title: 'Delivery & Iteration',
    ai_step4_desc: 'Clean Git history, technical documentation, and maintainable continuous delivery.',

    skills_badge: '07 / Tech Stack',
    skills_title: 'Skills & Technologies',
    skills_hint: 'Click any technology to see which of my real projects use it and brief technical context.',
    skill_projects_label: 'Projects built with this tool:',
    filter_all: 'All',
    filter_mobile: 'Mobile',
    filter_backend: 'Backend & Web',
    filter_ai: 'AI & Data',
    filter_sec3d: 'Security & 3D',
    filter_db: 'Cloud & DB',
    filter_tools: 'Tools',

    projects_badge: '08 / Live Repositories',
    catalog_title: 'All Public Repositories',
    pfilter_all: 'All',
    pfilter_mobile: 'Mobile',
    pfilter_web: 'Web & Backend',
    pfilter_ai: 'AI & ML',
    pfilter_sec: 'Security',
    pfilter_game: '3D & Systems',
    proj_view_repo: 'View Repository',
    proj_show_all: 'Show all repositories',
    proj_show_less: 'Show less',
    stat_langs_title: 'GitHub Language Distribution',

    contact_badge: "09 / Let's Connect",
    contact_title: 'Looking for talent for your team?',
    contact_desc: 'Available for software engineering (mobile/web), IT support, data analysis, or operational roles in Ubaté, Cundinamarca and remote.',
    cv_panel_title: 'Resumes (PDF)',
    cv_panel_desc: 'Choose the version tailored to your hiring process:',
    contact_toast: 'Email invicant@gmail.com copied to clipboard.',
    footer_text: '© 2026 Jorge Eliecer Delgado Cortés · Ubaté, Cundinamarca, Colombia'
  }
};

// Detailed per-skill knowledge base grounded in Jorge's real projects
const SKILL_DETAILS = {
  flutter: {
    name: 'Flutter',
    role: { es: 'Framework Móvil Multiplataforma', en: 'Cross-Platform Mobile Framework' },
    desc: {
      es: 'Framework principal para construir MedDue (v2.38.0) en Android/iOS con Clean Architecture, Provider, alarmas nativas persistentes, MapLibre GL, TTS y generación de reportes médicos PDF.',
      en: 'Core framework behind MedDue (v2.38.0) on Android/iOS using Clean Architecture, Provider, persistent native alarms, MapLibre GL, TTS, and PDF clinical exports.'
    },
    projects: [
      { label: 'MedDue (Caso de Estudio)', href: '#showcase-mediduo' },
      { label: 'MedDue Web', href: 'https://jdkinior.github.io/MedDue/', external: true },
      { label: 'Profundizacion', href: 'https://github.com/JDkinior/Profundizacion', external: true },
      { label: 'educaci-n', href: 'https://github.com/JDkinior/educaci-n', external: true }
    ]
  },
  dart: {
    name: 'Dart',
    role: { es: 'Lenguaje Móvil & Arquitectura', en: 'Mobile Language & Architecture' },
    desc: {
      es: 'Tipado fuerte, programación asíncrona (Streams/SSE para Groq AI en MedDue), Result Pattern para manejo seguro de errores y servicios desacoplados.',
      en: 'Strongly typed async programming (Streams/SSE for Groq AI in MedDue), Result Pattern for safe error handling, and decoupled domain services.'
    },
    projects: [
      { label: 'MedDue (GitHub)', href: 'https://github.com/JDkinior/MediTime', external: true },
      { label: 'Profundizacion', href: 'https://github.com/JDkinior/Profundizacion', external: true }
    ]
  },
  laravel: {
    name: 'Laravel 12',
    role: { es: 'Framework Backend Empresarial', en: 'Enterprise Backend Framework' },
    desc: {
      es: 'Arquitectura MVC en Invesoft y Gestión de Parches: middlewares RBAC, verificación de email, observers de auditoría antes/después, protección CSRF, DomPDF y QuickAudit con Groq AI.',
      en: 'MVC architecture in Invesoft & Patch Management: RBAC middlewares, email verification, before/after audit observers, CSRF protection, DomPDF, and Groq AI QuickAudit.'
    },
    projects: [
      { label: 'Invesoft & Parches', href: '#showcase-security' },
      { label: 'Gestión de Parches', href: 'https://github.com/JDkinior/Gesti-n-de-Parches', external: true },
      { label: 'Laravel CSRF', href: 'https://github.com/JDkinior/P-gina-Web-Segura-con-Laravel-CSRF-', external: true }
    ]
  },
  php: {
    name: 'PHP 8.2',
    role: { es: 'Backend & Seguridad Web', en: 'Backend & Web Security' },
    desc: {
      es: 'Servicios backend orientados a objetos en Invesoft (`QuickAuditService`, `GroqService`, `DashboardService`) y laboratorios de defensa OWASP/CSRF.',
      en: 'Object-oriented backend services in Invesoft (`QuickAuditService`, `GroqService`, `DashboardService`) and OWASP/CSRF defense labs.'
    },
    projects: [
      { label: 'Invesoft (Ver Capturas)', href: '#showcase-security' },
      { label: 'Laravel CSRF', href: 'https://github.com/JDkinior/P-gina-Web-Segura-con-Laravel-CSRF-', external: true }
    ]
  },
  nodejs: {
    name: 'Node.js',
    role: { es: 'APIs & Servicios Web', en: 'APIs & Web Services' },
    desc: {
      es: 'Desarrollo de servicios RESTful, herramientas de scripting y utilidades web modernas en el ecosistema JavaScript/TypeScript.',
      en: 'Building RESTful services, tooling scripts, and modern web utilities in the JavaScript/TypeScript ecosystem.'
    },
    projects: [
      { label: 'PlataformaDK', href: 'https://github.com/JDkinior/PlataformaDK', external: true },
      { label: 'Tabordic-Taller-2-DSS', href: 'https://github.com/JDkinior/Tabordic-Taller-2-DSS', external: true }
    ]
  },
  javascript: {
    name: 'JavaScript',
    role: { es: 'Frontend Interactivo & Scrollytelling', en: 'Interactive Frontend & Scrollytelling' },
    desc: {
      es: 'Motor completo de este portafolio 3D Scrollytelling (ES Modules, GSAP ScrollTrigger, Lenis, GitHub API) además de plataformas educativas y gráficas en Invesoft.',
      en: 'Powers this 3D Scrollytelling portfolio (ES Modules, GSAP ScrollTrigger, Lenis, GitHub API) as well as educational web platforms and Invesoft charts.'
    },
    projects: [
      { label: 'JDkinior.github.io', href: 'https://github.com/JDkinior/JDkinior.github.io', external: true },
      { label: 'PlataformaDK', href: 'https://github.com/JDkinior/PlataformaDK', external: true },
      { label: 'educacion', href: 'https://github.com/JDkinior/educacion', external: true }
    ]
  },
  typescript: {
    name: 'TypeScript',
    role: { es: 'Desarrollo Tipado Web', en: 'Typed Web Development' },
    desc: {
      es: 'Contratos de datos seguros y tipado estático para proyectos web y módulos de arquitectura de software.',
      en: 'Type-safe data contracts and static typing for web apps and software architecture modules.'
    },
    projects: [
      { label: 'Tabordic-Taller-2-DSS', href: 'https://github.com/JDkinior/Tabordic-Taller-2-DSS', external: true }
    ]
  },
  python: {
    name: 'Python',
    role: { es: 'IA, Deep Learning & Automatización', en: 'AI, Deep Learning & Automation' },
    desc: {
      es: 'Autoencoder convolucional ConvDAE (+11,08 dB PSNR / +112 % SSIM), detección con YOLO, clustering K-Means/PCA, clasificación supervisada y procesamiento multimedia.',
      en: 'Convolutional denoising autoencoder ConvDAE (+11.08 dB PSNR / +112% SSIM), YOLO detection, K-Means/PCA clustering, supervised classification, and automation.'
    },
    projects: [
      { label: 'Sección IA & Deep Learning', href: '#ai-workflow' },
      { label: 'K-Means & PCA', href: 'https://github.com/JDkinior/customer-segmentation-kmeans-pca', external: true },
      { label: 'Clasificación ML', href: 'https://github.com/JDkinior/Tarea-Clasificacion-ML', external: true }
    ]
  },
  tensorflow: {
    name: 'TensorFlow / Keras',
    role: { es: 'Redes Neuronales & Deep Learning', en: 'Neural Networks & Deep Learning' },
    desc: {
      es: 'Diseño y entrenamiento de redes neuronales convolucionales (ConvDAE sobre MNIST) evaluadas con métricas PSNR y SSIM.',
      en: 'Design and training of convolutional neural networks (ConvDAE on MNIST) evaluated with PSNR and SSIM metrics.'
    },
    projects: [
      { label: 'Ver Resultados ConvDAE', href: '#ai-workflow' }
    ]
  },
  jupyter: {
    name: 'Jupyter / ML',
    role: { es: 'Ciencia de Datos & Experimentación', en: 'Data Science & Experimentation' },
    desc: {
      es: 'Notebooks reproducibles para reducción de dimensionalidad (PCA), clustering K-Means y clasificación supervisada.',
      en: 'Reproducible notebooks for dimensionality reduction (PCA), K-Means clustering, and supervised classification.'
    },
    projects: [
      { label: 'customer-segmentation-kmeans-pca', href: 'https://github.com/JDkinior/customer-segmentation-kmeans-pca', external: true },
      { label: 'Tarea_Dimensionalidad_Clustering', href: 'https://github.com/JDkinior/Tarea_Dimensionalidad_Clustering', external: true },
      { label: 'Tarea-Clasificacion-ML', href: 'https://github.com/JDkinior/Tarea-Clasificacion-ML', external: true }
    ]
  },
  godot: {
    name: 'Godot Engine 4 & GDScript',
    role: { es: 'Motor de Videojuegos 3D', en: '3D Game Engine' },
    desc: {
      es: 'Motor de Proyecto Limbo (Windows y Android): mecánicas cooperativas de doble plano (Vivo/Fantasma), Jolt Physics 3D, Epic Online Services P2P y addons propios.',
      en: 'Engine behind Proyecto Limbo (Windows & Android): dual-plane co-op mechanics (Living/Ghost), Jolt Physics 3D, Epic Online Services P2P, and custom addons.'
    },
    projects: [
      { label: 'Proyecto Limbo (Showcase)', href: '#showcase-limbo' },
      { label: 'proyecto-limbo (GitHub)', href: 'https://github.com/JDkinior/proyecto-limbo', external: true }
    ]
  },
  blender: {
    name: 'Blender',
    role: { es: 'Modelado & Texturizado 3D', en: '3D Modeling & Texturing' },
    desc: {
      es: 'Creación y optimización de assets 3D, escenarios flotantes, props y materiales exportados hacia Godot Engine 4 para Proyecto Limbo.',
      en: 'Creation and optimization of 3D assets, floating islands, props, and materials exported to Godot Engine 4 for Proyecto Limbo.'
    },
    projects: [
      { label: 'Proyecto Limbo 3D', href: '#showcase-limbo' }
    ]
  },
  threejs: {
    name: 'Three.js / WebGL',
    role: { es: 'Gráficos 3D en Navegador', en: 'Browser 3D Graphics' },
    desc: {
      es: 'Motor de partículas WebGL con morphing en tiempo real (Esfera, ADN, Gamepad, Escudo, Red Neuronal y Toroide) sincronizado con GSAP ScrollTrigger y Lenis en este portafolio.',
      en: 'Real-time WebGL particle morphing engine (Sphere, DNA, Gamepad, Shield, Neural Net, Torus) synced with GSAP ScrollTrigger and Lenis in this portfolio.'
    },
    projects: [
      { label: 'JDkinior.github.io', href: 'https://github.com/JDkinior/JDkinior.github.io', external: true }
    ]
  },
  aws: {
    name: 'AWS (Amazon Web Services)',
    role: { es: 'Cloud Computing · Certificado 2026', en: 'Cloud Computing · Certified 2026' },
    desc: {
      es: 'Certificación oficial AWS Technical Essentials (noviembre 2026): cómputo EC2, almacenamiento S3, redes VPC e identidad/seguridad IAM.',
      en: 'Official AWS Technical Essentials certification (Nov 2026): EC2 compute, S3 storage, VPC networking, and IAM security.'
    },
    projects: [
      { label: 'Ver Certificado PDF', href: 'assets/cv/Certificado_AWS_Technical_Essentials.pdf', external: true },
      { label: 'Trayectoria Cloud', href: '#about' }
    ]
  },
  firebase: {
    name: 'Firebase (Auth, Firestore, Storage)',
    role: { es: 'Backend Serverless & Tiempo Real', en: 'Serverless & Real-Time Backend' },
    desc: {
      es: 'Autenticación Google/Email, sincronización en tiempo real multiperfil (Cuidador y Mascotas), reglas de seguridad Firestore y almacenamiento en MedDue.',
      en: 'Google/Email authentication, real-time multi-profile sync (Caregiver & Pets), Firestore security rules, and storage in MedDue.'
    },
    projects: [
      { label: 'MedDue (Showcase)', href: '#showcase-mediduo' },
      { label: 'MedDue Web', href: 'https://jdkinior.github.io/MedDue/', external: true }
    ]
  },
  mysql: {
    name: 'MySQL / SQLite',
    role: { es: 'Bases de Datos Relacionales', en: 'Relational Databases' },
    desc: {
      es: 'Modelado relacional, migraciones, índices y trazabilidad transaccional para inventarios, movimientos, órdenes de compra y auditorías en Invesoft y Gestión de Parches.',
      en: 'Relational modeling, migrations, indexing, and transactional audit trails for inventory, movements, and purchase orders in Invesoft & Patch Management.'
    },
    projects: [
      { label: 'Invesoft & Parches', href: '#showcase-security' }
    ]
  },
  postgresql: {
    name: 'PostgreSQL',
    role: { es: 'Base de Datos Relacional Avanzada', en: 'Advanced Relational Database' },
    desc: {
      es: 'Diseño de esquemas normalizados, integridad referencial y consultas analíticas para sistemas web y backends estructurados.',
      en: 'Normalized schema design, referential integrity, and analytical queries for structured backends and web systems.'
    },
    projects: [
      { label: 'Invesoft / Arquitectura Backend', href: '#showcase-security' }
    ]
  },
  linux: {
    name: 'Linux Debian & Automatización',
    role: { es: 'Sistemas Operativos & Scripting', en: 'Operating Systems & Scripting' },
    desc: {
      es: 'Administración de entornos Linux Debian, scripting de automatización y documentación técnica en zenityOS y servidores de desarrollo.',
      en: 'Linux Debian environment administration, automation scripting, and system documentation in zenityOS and dev servers.'
    },
    projects: [
      { label: 'zenityOS', href: 'https://github.com/JDkinior/zenityOS', external: true }
    ]
  },
  docker: {
    name: 'Docker',
    role: { es: 'Contenedores & Despliegue', en: 'Containers & Deployment' },
    desc: {
      es: 'Empaquetado reproducible de entornos de desarrollo y servicios backend para mantener consistencia entre desarrollo y producción.',
      en: 'Reproducible containerization of dev environments and backend services for consistent local-to-production parity.'
    },
    projects: [
      { label: 'Flujo DevOps & Entrega', href: '#ai-workflow' }
    ]
  },
  git: {
    name: 'Git & GitHub',
    role: { es: 'Control de Versiones & CI/Pages', en: 'Version Control & CI/Pages' },
    desc: {
      es: 'Más de 20 repositorios públicos, flujos con ramas limpias, despliegue estático en GitHub Pages (JDkinior.github.io, MedDue, kiniorlabs).',
      en: '20+ public repositories, clean branching workflows, and static deployments via GitHub Pages (JDkinior.github.io, MedDue, kiniorlabs).'
    },
    projects: [
      { label: 'Perfil GitHub', href: 'https://github.com/JDkinior', external: true },
      { label: 'Catálogo Completo', href: '#projects' }
    ]
  }
};

let currentLang = localStorage.getItem('jdkinior_lang') || 'es';
let currentProjectFilter = 'all';
let showAllRepos = false;
let cachedRepos = [];
let selectedSkillKey = null;

const LANGUAGE_COLORS = {
  Dart: '#00B4AB',
  JavaScript: '#F7DF1E',
  TypeScript: '#3178C6',
  HTML: '#E34F26',
  CSS: '#1572B6',
  Java: '#ED8B00',
  'C#': '#239120',
  Python: '#3776AB',
  'Jupyter Notebook': '#F37626',
  PHP: '#777BB4',
  Blade: '#F7523F',
  GDScript: '#478CBF',
  Shell: '#89e051'
};

const FALLBACK_REPOS = [
  { name: 'MedDue', language: 'Dart', description: 'App móvil Flutter/Dart (MedDue v2.38) para gestión médica, alarmas offline, Groq AI chatbot y reportes PDF.', stargazers_count: 2, forks_count: 0, html_url: 'https://github.com/JDkinior/MediTime', domain: 'mobile' },
  { name: 'proyecto-limbo', language: 'GDScript', description: 'Videojuego 3D cooperativo en Godot Engine 4 con Jolt Physics 3D, Epic Online Services P2P y Blender.', stargazers_count: 0, forks_count: 0, html_url: 'https://github.com/JDkinior/proyecto-limbo', domain: 'gamedev' },
  { name: 'Gesti-n-de-Parches', language: 'Blade', description: 'Plataforma Laravel de gestión de parches, inventario de sistemas y analítica operativa.', stargazers_count: 0, forks_count: 0, html_url: 'https://github.com/JDkinior/Gesti-n-de-Parches', domain: 'security' },
  { name: 'P-gina-Web-Segura-con-Laravel-CSRF-', language: 'PHP', description: 'Implementación práctica de defensa contra ataques CSRF y seguridad aplicativa en Laravel.', stargazers_count: 0, forks_count: 0, html_url: 'https://github.com/JDkinior/P-gina-Web-Segura-con-Laravel-CSRF-', domain: 'security' },
  { name: 'customer-segmentation-kmeans-pca', language: 'Jupyter Notebook', description: 'Segmentación de clientes con aprendizaje no supervisado usando K-Means y PCA.', stargazers_count: 0, forks_count: 0, html_url: 'https://github.com/JDkinior/customer-segmentation-kmeans-pca', domain: 'ai' },
  { name: 'Tarea-Clasificacion-ML', language: 'Jupyter Notebook', description: 'Modelos de clasificación supervisada en Python y Jupyter Notebook.', stargazers_count: 0, forks_count: 0, html_url: 'https://github.com/JDkinior/Tarea-Clasificacion-ML', domain: 'ai' },
  { name: 'Tarea_Dimensionalidad_Clustering', language: 'Jupyter Notebook', description: 'Análisis de dimensionalidad y algoritmos de clustering en Python.', stargazers_count: 0, forks_count: 0, html_url: 'https://github.com/JDkinior/Tarea_Dimensionalidad_Clustering', domain: 'ai' },
  { name: 'PlataformaDK', language: 'JavaScript', description: 'Plataforma web interactiva con arquitectura modular en JavaScript.', stargazers_count: 0, forks_count: 0, html_url: 'https://github.com/JDkinior/PlataformaDK', domain: 'web' },
  { name: 'Tabordic-Taller-2-DSS', language: 'JavaScript', description: 'Proyecto de Diseño de Software (DSS) aplicando arquitectura limpia.', stargazers_count: 0, forks_count: 0, html_url: 'https://github.com/JDkinior/Tabordic-Taller-2-DSS', domain: 'web' },
  { name: 'Profundizacion', language: 'Dart', description: 'Proyecto de profundización técnica en desarrollo móvil con Dart y Flutter.', stargazers_count: 0, forks_count: 0, html_url: 'https://github.com/JDkinior/Profundizacion', domain: 'mobile' },
  { name: 'educaci-n', language: 'Dart', description: 'Aplicación educativa multiplataforma construida en Dart/Flutter.', stargazers_count: 0, forks_count: 0, html_url: 'https://github.com/JDkinior/educaci-n', domain: 'mobile' },
  { name: 'zenityOS', language: 'Shell', description: 'Documentación y utilidades de sistema enfocadas en automatización.', stargazers_count: 0, forks_count: 0, html_url: 'https://github.com/JDkinior/zenityOS', domain: 'gamedev' },
  { name: 'JDkinior.github.io', language: 'JavaScript', description: 'Portafolio 3D Scrollytelling con Three.js, GSAP ScrollTrigger y Lenis.', stargazers_count: 0, forks_count: 0, html_url: 'https://github.com/JDkinior/JDkinior.github.io', domain: 'web' },
  { name: 'kiniorlabs.github.io', language: 'HTML', description: 'Sitio web de laboratorio y experimentos de ingeniería de software.', stargazers_count: 0, forks_count: 0, html_url: 'https://github.com/JDkinior/kiniorlabs.github.io', domain: 'web' },
  { name: 'Tabordic-s', language: 'HTML', description: 'Maquetación web interactiva con enfoque responsivo.', stargazers_count: 0, forks_count: 0, html_url: 'https://github.com/JDkinior/Tabordic-s', domain: 'web' },
  { name: 'educacion', language: 'JavaScript', description: 'Módulo web educativo desarrollado en JavaScript.', stargazers_count: 0, forks_count: 0, html_url: 'https://github.com/JDkinior/educacion', domain: 'web' }
];

const REPO_DOMAIN_MAP = new Map(FALLBACK_REPOS.map(r => [r.name.toLowerCase(), r]));

function classifyRepoDomain(repo) {
  const known = REPO_DOMAIN_MAP.get(repo.name.toLowerCase());
  if (known) return known.domain;
  const lang = (repo.language || '').toLowerCase();
  const n = repo.name.toLowerCase();
  if (lang === 'dart') return 'mobile';
  if (lang.includes('jupyter') || lang === 'python' || n.includes('ml') || n.includes('kmeans')) return 'ai';
  if (n.includes('csrf') || n.includes('parch') || lang === 'php' || lang === 'blade') return 'security';
  if (lang === 'gdscript' || n.includes('limbo') || n.includes('zenity')) return 'gamedev';
  return 'web';
}

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('jdkinior_lang', lang);
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });

  const langToggleText = document.getElementById('langToggleText');
  if (langToggleText) {
    langToggleText.textContent = lang === 'es' ? 'EN' : 'ES';
  }
  const languageLabel = lang === 'es' ? 'Cambiar idioma a inglés' : 'Switch language to Spanish';
  document.querySelectorAll('#langToggle, #mobileLangToggle').forEach(button => {
    button.setAttribute('aria-label', languageLabel);
  });
  if (selectedSkillKey) renderSkillDetail(selectedSkillKey);
  if (cachedRepos.length) renderRepositories(cachedRepos);
  if (window.lucide) window.lucide.createIcons();
}

function applyTheme(theme, scene3d) {
  localStorage.setItem('jdkinior_theme', theme);
  const isDark = theme === 'dark';
  document.documentElement.classList.toggle('dark', isDark);
  if (scene3d) scene3d.setTheme(isDark);
}

async function loadGitHubData() {
  try {
    const reposRes = await fetch('https://api.github.com/users/JDkinior/repos?sort=updated&per_page=100');
    if (!reposRes.ok) throw new Error('Rate limited');
    const apiRepos = await reposRes.json();

    const merged = apiRepos.map(repo => {
      const fb = REPO_DOMAIN_MAP.get(repo.name.toLowerCase());
      return {
        ...repo,
        description: repo.description || (fb ? fb.description : 'Proyecto de ingeniería de software por JDkinior.'),
        language: repo.language || (fb ? fb.language : 'Software'),
        domain: classifyRepoDomain(repo)
      };
    });

    const langCounts = {};
    merged.forEach(r => {
      if (r.language && r.language !== 'Software') {
        langCounts[r.language] = (langCounts[r.language] || 0) + 1;
      }
    });
    cachedRepos = merged;
    renderLanguages(langCounts);
    renderRepositories(merged);
  } catch {
    cachedRepos = FALLBACK_REPOS;
    const langCounts = {};
    FALLBACK_REPOS.forEach(r => {
      langCounts[r.language] = (langCounts[r.language] || 0) + 1;
    });
    renderLanguages(langCounts);
    renderRepositories(FALLBACK_REPOS);
  }
}

function renderLanguages(langCounts) {
  const total = Object.values(langCounts).reduce((a, b) => a + b, 0) || 1;
  const container = document.getElementById('githubLangsBreakdown');
  const barContainer = document.getElementById('langProgressBar');
  if (!container || !barContainer) return;

  container.innerHTML = '';
  barContainer.innerHTML = '';

  Object.entries(langCounts).sort((a, b) => b[1] - a[1]).slice(0, 6).forEach(([lang, count]) => {
    const pct = ((count / total) * 100).toFixed(1);
    const color = LANGUAGE_COLORS[lang] || '#10b981';

    const seg = document.createElement('div');
    seg.style.width = `${pct}%`;
    seg.style.backgroundColor = color;
    seg.title = `${lang}: ${pct}%`;
    barContainer.appendChild(seg);

    const item = document.createElement('div');
    item.className = 'flex items-center justify-between p-2.5 rounded-xl accent-box text-xs';
    item.innerHTML = `
      <div class="flex items-center space-x-2">
        <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background-color: ${color}"></span>
        <span class="font-medium">${lang}</span>
      </div>
      <span class="font-mono accent-text font-semibold">${pct}%</span>
    `;
    container.appendChild(item);
  });
}

function renderRepositories(repos) {
  const grid = document.getElementById('githubProjectsGrid');
  const toggleBtn = document.getElementById('toggleAllReposBtn');
  if (!grid) return;

  const filtered = repos.filter(repo =>
    currentProjectFilter === 'all' || classifyRepoDomain(repo) === currentProjectFilter
  );

  const sorted = [...filtered].sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0));
  const visible = sorted.slice(0, showAllRepos ? sorted.length : 9);

  grid.innerHTML = '';
  visible.forEach(repo => {
    const langColor = LANGUAGE_COLORS[repo.language] || '#10b981';
    const domain = classifyRepoDomain(repo);
    const card = document.createElement('article');
    card.className = 'glass-card rounded-2xl p-6 flex flex-col justify-between space-y-4';
    card.innerHTML = `
      <div class="space-y-3">
        <div class="flex items-center justify-between gap-2 text-xs">
          <span class="px-2.5 py-0.5 rounded-full accent-box font-mono accent-text uppercase">${domain}</span>
          <div class="flex items-center space-x-3 font-mono opacity-75">
            <span class="flex items-center space-x-1"><i data-lucide="star" class="w-3.5 h-3.5 text-amber-400"></i><span>${repo.stargazers_count || 0}</span></span>
            <span class="flex items-center space-x-1"><i data-lucide="git-fork" class="w-3.5 h-3.5"></i><span>${repo.forks_count || 0}</span></span>
          </div>
        </div>
        <h4 class="text-base font-bold break-words">${repo.name}</h4>
        <p class="text-xs leading-relaxed opacity-80">${repo.description || 'Proyecto de ingeniería de software.'}</p>
      </div>
      <div class="repo-card-footer pt-3 flex items-center justify-between text-xs">
        <span class="flex items-center space-x-2 font-medium">
          <span class="w-2.5 h-2.5 rounded-full" style="background-color: ${langColor}"></span>
          <span>${repo.language || 'Software'}</span>
        </span>
        <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="font-semibold accent-text hover:underline inline-flex items-center space-x-1">
          <span>${translations[currentLang].proj_view_repo}</span>
          <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
        </a>
      </div>
    `;
    grid.appendChild(card);
  });

  if (toggleBtn) {
    if (sorted.length > 9) {
      toggleBtn.classList.remove('hidden');
      toggleBtn.textContent = showAllRepos
        ? translations[currentLang].proj_show_less
        : `${translations[currentLang].proj_show_all} (${sorted.length})`;
    } else {
      toggleBtn.classList.add('hidden');
    }
  }

  initCardTiltAndSpotlight();
  if (window.lucide) window.lucide.createIcons();
}

// ==========================================
// LOOPING NAVBAR TYPEWRITER + LINE-BY-LINE TERMINAL
// ==========================================
function initBrandTypewriterLoop() {
  const target = document.getElementById('brandTypewriter');
  if (!target) return;

  const word = 'JDkinior';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    target.textContent = word;
    return;
  }

  let charCount = word.length;
  let deleting = true;

  function step() {
    if (deleting) {
      charCount--;
      target.textContent = word.slice(0, Math.max(0, charCount));
      if (charCount <= 0) {
        deleting = false;
        setTimeout(step, 350);
      } else {
        setTimeout(step, 75);
      }
    } else {
      charCount++;
      target.textContent = word.slice(0, charCount);
      if (charCount >= word.length) {
        deleting = true;
        setTimeout(step, 2000);
      } else {
        setTimeout(step, 115);
      }
    }
  }

  setTimeout(step, 1600);
}

function initTerminalTyping() {
  const el = document.getElementById('terminalCode');
  const space = document.getElementById('terminalCodeSpace');
  const profile = document.getElementById('heroProfileCard');
  const profileName = document.getElementById('heroProfileName');
  if (!el || !space || !profile || !profileName) return;

  const developer = {
    name: 'Jorge Eliecer Delgado Cortés',
    degree: 'Ing. Sistemas y Computación',
    cloud: 'AWS Technical Essentials 2026',
    stack: ['Flutter', 'Laravel 12', 'Godot 4', 'Python'],
    ai: ['Groq LLM', 'ConvDAE', 'Agents & MCP']
  };
  const lines = [
    'const developer = {',
    Object.entries(developer).map(([key, value]) => {
      const literal = Array.isArray(value)
        ? `[${value.map(item => JSON.stringify(item)).join(', ')}]`
        : JSON.stringify(value);
      return `  ${key}: ${literal}`;
    }).join(',\n'),
    '};',
    'renderProfile(developer);'
  ];
  const source = lines.join('\n');
  space.textContent = source;

  function renderProfile({ name }) {
    profileName.textContent = name;
    profile.classList.replace('profile-pending', 'profile-ready');
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = source;
    renderProfile(developer);
    return;
  }

  profile.classList.add('profile-pending');
  let typedLength = 0;
  function typeNext() {
    typedLength += 2;
    el.textContent = source.slice(0, typedLength);
    if (typedLength >= source.length) {
      renderProfile(developer);
    } else {
      setTimeout(typeNext, 22);
    }
  }

  typeNext();
}

function initCustomCursor() {
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let mouseX = -100, mouseY = -100;
  let ringX = -100, ringY = -100;
  let visible = false;
  let ringFrame = null;

  function queueRingUpdate() {
    if (visible && ringFrame === null) ringFrame = requestAnimationFrame(updateRing);
  }

  window.addEventListener('pointermove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!visible) {
      visible = true;
      dot.style.opacity = '1';
      ring.style.opacity = '1';
    }
    dot.style.transform = `translate3d(${mouseX - 3.5}px, ${mouseY - 3.5}px, 0)`;

    const interactive = e.target.closest('a, button, .glass-card, .lightbox-trigger, video');
    ring.classList.toggle('is-hover', Boolean(interactive));
    queueRingUpdate();
  }, { passive: true });

  window.addEventListener('pointerdown', () => {
    ring.classList.add('is-down');
    queueRingUpdate();
  });
  window.addEventListener('pointerup', () => {
    ring.classList.remove('is-down');
    queueRingUpdate();
  });
  document.addEventListener('mouseleave', () => {
    visible = false;
    dot.style.opacity = '0';
    ring.style.opacity = '0';
  });

  function updateRing() {
    ringFrame = null;
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    const settled = Math.abs(mouseX - ringX) < 0.05 && Math.abs(mouseY - ringY) < 0.05;
    if (settled) {
      ringX = mouseX;
      ringY = mouseY;
    }
    const size = ring.classList.contains('is-hover') ? 25 : (ring.classList.contains('is-down') ? 12 : 17);
    ring.style.transform = `translate3d(${ringX - size}px, ${ringY - size}px, 0)`;
    if (!settled) queueRingUpdate();
  }
}

function initCardTiltAndSpotlight() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll('.glass-card:not(.showcase-shell)').forEach(card => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = '1';

    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
      const rx = ((y - rect.height / 2) / (rect.height / 2)) * -3.5;
      const ry = ((x - rect.width / 2) / (rect.width / 2)) * 3.5;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

// ==========================================
// SCROLL-TRIGGERED VIDEO AUTOPLAY + CAROUSELS + SKILL DETAILS
// ==========================================
function initScrollAutoplayVideos() {
  const videos = document.querySelectorAll('video.scroll-autoplay-video');
  if (!videos.length) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const minimumVisibility = 0.25;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const video = entry.target;
      if (reduced) return;
      if (entry.isIntersecting && entry.intersectionRatio >= minimumVisibility) {
        video.muted = true;
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      } else if (!video.paused) {
        video.pause();
      }
    });
  }, { threshold: minimumVisibility });

  videos.forEach(v => {
    v.muted = true;
    observer.observe(v);
  });
}

function initMedDueCarousel() {
  const stage = document.querySelector('#showcase-mediduo .phone-stage');
  if (!stage) return;
  const imgs = stage.querySelectorAll('.carousel-img');
  const dots = document.querySelectorAll('#medDots button');
  const prev = document.getElementById('medPrevBtn');
  const next = document.getElementById('medNextBtn');
  if (!imgs.length) return;

  let idx = 0;
  let timer;
  let inView = false;
  let hovering = false;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function scheduleAdvance() {
    clearTimeout(timer);
    if (imgs.length < 2 || !inView || hovering || document.hidden || reducedMotion.matches) return;
    timer = setTimeout(() => {
      if (!document.getElementById('lightbox')?.classList.contains('open')) show(idx + 1);
      else scheduleAdvance();
    }, 5000);
  }

  function show(i) {
    idx = (i + imgs.length) % imgs.length;
    imgs.forEach((img, k) => img.classList.toggle('active', k === idx));
    dots.forEach((d, k) => {
      d.classList.toggle('accent-dot-bg', k === idx);
      d.classList.toggle('accent-dot-muted', k !== idx);
    });
    scheduleAdvance();
  }

  if (prev) prev.addEventListener('click', () => show(idx - 1));
  if (next) next.addEventListener('click', () => show(idx + 1));
  dots.forEach(d => d.addEventListener('click', () => show(Number(d.dataset.slide))));

  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= 0.25;
    scheduleAdvance();
  }, { threshold: 0.25 });
  observer.observe(stage);
  stage.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch') return;
    hovering = true;
    scheduleAdvance();
  });
  stage.addEventListener('pointerleave', () => {
    hovering = false;
    scheduleAdvance();
  });
  document.addEventListener('visibilitychange', scheduleAdvance);
  reducedMotion.addEventListener('change', scheduleAdvance);
}

function initInvesoftGallery() {
  const mainShot = document.getElementById('invesoftMainShot');
  const thumbs = document.querySelectorAll('.invesoft-thumb');
  if (!mainShot || !thumbs.length) return;

  thumbs.forEach(btn => {
    btn.addEventListener('click', () => {
      const src = btn.getAttribute('data-invesoft-shot');
      const cap = btn.getAttribute('data-caption');
      if (src) mainShot.setAttribute('src', src);
      if (cap) mainShot.setAttribute('data-caption', cap);
      thumbs.forEach(t => {
        const active = t === btn;
        t.classList.toggle('opacity-100', active);
        t.classList.toggle('opacity-70', !active);
      });
    });
  });
}

function renderSkillDetail(skillKey) {
  const data = SKILL_DETAILS[skillKey];
  const panel = document.getElementById('skillDetailPanel');
  const titleEl = document.getElementById('skillDetailTitle');
  const roleEl = document.getElementById('skillDetailRole');
  const descEl = document.getElementById('skillDetailDesc');
  const projsEl = document.getElementById('skillDetailProjects');
  if (!data || !panel || !titleEl || !roleEl || !descEl || !projsEl) return;

  roleEl.textContent = data.role[currentLang] || data.role.es;
  titleEl.textContent = data.name;
  descEl.textContent = data.desc[currentLang] || data.desc.es;
  projsEl.innerHTML = '';

  data.projects.forEach(p => {
    const a = document.createElement('a');
    a.href = p.href;
    a.className = 'btn-press px-3.5 py-1.5 rounded-xl accent-box text-xs font-semibold accent-text inline-flex items-center space-x-1.5';
    if (p.external) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    a.innerHTML = `<span>${p.label}</span><i data-lucide="${p.external ? 'external-link' : 'arrow-up-right'}" class="w-3.5 h-3.5"></i>`;
    projsEl.appendChild(a);
  });

  panel.classList.remove('hidden');
  if (window.lucide) window.lucide.createIcons();
}

function setupInteractiveSkills() {
  const buttons = document.querySelectorAll('.skill-filter-btn');
  const cards = document.querySelectorAll('.skill-card');
  const panel = document.getElementById('skillDetailPanel');
  const closeBtn = document.getElementById('closeSkillDetailBtn');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-skill-filter');
      buttons.forEach(b => b.classList.toggle('is-active', b.getAttribute('data-skill-filter') === filter));
      cards.forEach(card => {
        const cats = card.getAttribute('data-category') || '';
        card.style.display = filter === 'all' || cats.includes(filter) ? 'flex' : 'none';
      });
    });
  });

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const key = card.getAttribute('data-skill');
      if (!key) return;

      if (selectedSkillKey === key && panel && !panel.classList.contains('hidden')) {
        selectedSkillKey = null;
        panel.classList.add('hidden');
        card.classList.remove('is-selected');
        card.setAttribute('aria-pressed', 'false');
        return;
      }

      selectedSkillKey = key;
      cards.forEach(c => {
        const active = c === card;
        c.classList.toggle('is-selected', active);
        c.setAttribute('aria-pressed', String(active));
      });
      renderSkillDetail(key);
    });
  });

  if (closeBtn && panel) {
    closeBtn.addEventListener('click', () => {
      selectedSkillKey = null;
      panel.classList.add('hidden');
      cards.forEach(c => {
        c.classList.remove('is-selected');
        c.setAttribute('aria-pressed', 'false');
      });
    });
  }
}

function initLightbox() {
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbCap = document.getElementById('lightboxCaption');
  const lbClose = document.getElementById('lightboxClose');
  if (!lb || !lbImg) return;

  function open(src, caption, alt) {
    lbImg.src = src;
    lbImg.alt = alt || '';
    if (lbCap) lbCap.textContent = caption || '';
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
  }

  function close() {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.lightbox-trigger');
    if (trigger) {
      open(trigger.getAttribute('src'), trigger.getAttribute('data-caption'), trigger.getAttribute('alt'));
    }
  });

  if (lbClose) lbClose.addEventListener('click', close);
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && lb.classList.contains('open')) close(); });
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3200);
}

function setupProjectFilters() {
  const buttons = document.querySelectorAll('.proj-filter-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      currentProjectFilter = btn.getAttribute('data-project-filter') || 'all';
      showAllRepos = false;
      buttons.forEach(b => b.classList.toggle('is-active', b.getAttribute('data-project-filter') === currentProjectFilter));
      renderRepositories(cachedRepos);
    });
  });

  const toggleBtn = document.getElementById('toggleAllReposBtn');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      showAllRepos = !showAllRepos;
      renderRepositories(cachedRepos);
    });
  }
}

function initScrollytelling(scene3d) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  let lenis = null;

  if (gsap && ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
  }

  if (!prefersReducedMotion && !hasTouchPointer && window.Lenis && gsap && ScrollTrigger) {
    lenis = new window.Lenis({ lerp: 0.085, wheelMultiplier: 1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  if (!prefersReducedMotion && gsap) {
    gsap.ticker.add(scene3d.tick);
  }

  if (!prefersReducedMotion && gsap && ScrollTrigger) {
    gsap.from('.hero-anim', {
      y: 26, scale: 0.96, opacity: 0, duration: 0.65, stagger: 0.06, ease: 'power3.out', clearProps: 'transform,opacity'
    });

    if (!hasTouchPointer) {
      gsap.set('.stagger-item', { y: 26, scale: 0.96, opacity: 0 });
      ScrollTrigger.batch('.stagger-item', {
        start: 'top bottom',
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            y: 0, scale: 1, opacity: 1, duration: 0.55, stagger: 0.05, ease: 'power3.out', clearProps: 'transform,opacity'
          });
        }
      });

      document.querySelectorAll('.parallax-media').forEach(el => {
        gsap.to(el, {
          y: -14,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 }
        });
      });
    }

    document.querySelectorAll('.count-up').forEach(el => {
      const target = Number(el.dataset.target || 0);
      const suffix = el.dataset.suffix || '';
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.1,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        onUpdate: () => { el.textContent = `${Math.round(obj.val)}${suffix}`; }
      });
    });
  }

  const sections = document.querySelectorAll('main section[id]');
  const railDots = document.querySelectorAll('#chapterRail .chapter-dot');
  const navLinks = document.querySelectorAll('header nav a[href^="#"]');

  function updateActiveChapter(id) {
    document.body.dataset.chapter = id;
    scene3d.setChapter(id);
    railDots.forEach(dot => dot.classList.toggle('is-active', dot.getAttribute('data-chapter') === id));
    navLinks.forEach(link => {
      const match = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', match);
      link.classList.toggle('font-semibold', match);
    });
  }

  updateActiveChapter('hero');

  if (ScrollTrigger) {
    const sectionObserver = new ResizeObserver(() => ScrollTrigger.refresh(true));
    sections.forEach(sec => {
      ScrollTrigger.create({
        trigger: sec,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => updateActiveChapter(sec.id),
        onEnterBack: () => updateActiveChapter(sec.id)
      });
      sectionObserver.observe(sec);
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: -72 });
      else target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  });

  const progressBar = document.getElementById('scrollProgressBar');
  const siteHeader = document.querySelector('header.glass-nav');
  const supportsScrollTimeline = CSS.supports('animation-timeline', 'scroll()');
  const supportsScrollDrivenNav = CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const progressCircle = backToTopBtn ? backToTopBtn.querySelector('.progress-circle') : null;
  const circumference = 2 * Math.PI * 21;

  if (progressCircle) {
    progressCircle.style.strokeDasharray = `${circumference} ${circumference}`;
    progressCircle.style.strokeDashoffset = `${circumference}`;
  }

  let progressFrame = null;

  function onScrollUpdate() {
    progressFrame = null;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

    if (siteHeader && (!supportsScrollDrivenNav || prefersReducedMotion)) {
      siteHeader.classList.toggle('is-scrolled', scrollTop > 8);
    }
    if (progressBar && !supportsScrollTimeline && !prefersReducedMotion) {
      progressBar.style.transform = `scaleX(${pct})`;
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollTop > 280);
      if (progressCircle) progressCircle.style.strokeDashoffset = circumference - pct * circumference;
    }
  }

  function queueScrollUpdate() {
    if (progressFrame === null) progressFrame = requestAnimationFrame(onScrollUpdate);
  }

  window.addEventListener('scroll', queueScrollUpdate, { passive: true });
  window.addEventListener('resize', queueScrollUpdate, { passive: true });
  onScrollUpdate();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      if (lenis) lenis.scrollTo(0);
      else window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const scene3d = initScene3D('webgl-canvas');
  const savedTheme = localStorage.getItem('jdkinior_theme') ||
    (document.documentElement.classList.contains('dark') ? 'dark' : 'light');

  applyTheme(savedTheme, scene3d);
  setLanguage(currentLang);
  initBrandTypewriterLoop();
  initCustomCursor();
  initTerminalTyping();
  initCardTiltAndSpotlight();
  initScrollAutoplayVideos();
  initMedDueCarousel();
  initInvesoftGallery();
  initLightbox();
  setupInteractiveSkills();
  setupProjectFilters();
  initScrollytelling(scene3d);
  loadGitHubData();

  document.querySelectorAll('.theme-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
      applyTheme(next, scene3d);
    });
  });

  const toggleLang = () => setLanguage(currentLang === 'es' ? 'en' : 'es');
  const langBtn = document.getElementById('langToggle');
  const mobileLangBtn = document.getElementById('mobileLangToggle');
  if (langBtn) langBtn.addEventListener('click', toggleLang);
  if (mobileLangBtn) mobileLangBtn.addEventListener('click', toggleLang);

  const siteHeader = document.querySelector('header.glass-nav');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.toggle('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
      if (siteHeader) siteHeader.classList.toggle('is-menu-open', !isHidden);
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        if (siteHeader) siteHeader.classList.remove('is-menu-open');
      });
    });
  }

  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText('invicant@gmail.com')
        .then(() => showToast(translations[currentLang].contact_toast))
        .catch(() => showToast('invicant@gmail.com'));
    });
  }

  if (window.lucide) window.lucide.createIcons();
});
