export const marqueeCompanies = [
  { name: 'PIÑA AGENCY', style: 'heavy' },
  { name: 'VIRTUAL ASSISTTEAM', style: 'spaced' },
  { name: 'BITS TI', style: 'mono' },
  { name: 'Los Tres Editores', style: 'twoweight' },
  { name: 'OPTIVIEW NET', style: 'heavy' },
  { name: 'labsem s.a.', style: 'lower' },
  { name: 'SCIENTOLOGY BOGOTÁ', style: 'spaced' },
]

const sharedContact = {
  firstName: 'WUINDER',
  lastName: 'IBARRA',
  name: 'Wuinder Ibarra',
  headline:
    'Digital Marketing & Growth | Marketing Workflow Automation Specialist B2B - B2C | AI Agents & MarTech',
  location: 'Bucaramanga, Colombia',
  phone: '+57 314 4857412',
  phoneRaw: '573144857412',
  email: 'winder.parra.20@gmail.com',
  linkedin: 'https://www.linkedin.com/in/winder-parra/',
  photoPath: '/foto_wuinder.jpg',
}

export const portfolioContent = {
  es: {
    metaTitle:
      'Wuinder Ibarra — Digital Marketing & Growth | Marketing Workflow Automation B2B-B2C | AI Agents & MarTech',
    nav: {
      ariaLabel: 'Navegación principal',
      items: [
        { id: 'perfil', label: 'Inicio' },
        { id: 'especialidades', label: 'Especialidades' },
        { id: 'trayectoria', label: 'Trayectoria' },
        { id: 'stack', label: 'Stack & Educación' },
        { id: 'faq', label: 'FAQ' },
      ],
      cta: 'Hablemos',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      langSwitchAria: 'Cambiar idioma',
    },
    profile: {
      ...sharedContact,
      greeting: 'Hola. Soy',
      offer:
        'Digital Marketing & Growth | Marketing Workflow Automation Specialist B2B - B2C | AI Agents & MarTech (GoHighLevel & n8n).',
      recognitionLabel: 'Especialidad & Trayectoria',
      recognitionValue: '+10 años · GoHighLevel, n8n & AI Agents',
      roleTop: 'GROWTH &',
      roleBottom: 'AI MARTECH',
      proofNumber: '+2.000',
      proofLabel: 'clientes recurrentes/mes gestionados',
      availability: 'Disponible · Bucaramanga, Colombia / Remoto',
      workMode: 'Remoto Global · Híbrido',
      cvPdfPath: '/CV_Wuinder_Ibarra.pdf',
      cvPdfFilename: 'CV_Wuinder_Ibarra.pdf',
      cvButtonLabel: 'Descargar CV',
      portraitAlt: 'Retrato de Wuinder Ibarra',
      copyEmailLabel: 'Copiar correo electrónico',
      linkedinLabel: 'Abrir perfil de LinkedIn',
      marqueeLabel: 'Empresas donde he liderado Marketing, Ventas y Automatización',
      languages: [
        { name: 'Español', level: 'Nativo', percent: 100 },
        { name: 'Inglés', level: 'Básico', percent: 28 },
      ],
    },
    pillarsSection: {
      titleMain: 'Cuatro frentes de impacto.',
      titleMuted: 'Crecimiento, GoHighLevel e IA en producción.',
      description:
        'Conecto estrategia comercial B2B y B2C con Marketing Workflow Automation, GoHighLevel, n8n y Agentes de IA para escalar operaciones sin fricción.',
      cta: 'Ver trayectoria',
      statsTitleMain: 'Resultados respaldados por ejecución real.',
      statsTitleMuted: 'Sin teoría vacía.',
      statsCardTitle: 'Growth + AI & Workflows',
      statsCardDownloadAria: 'Descargar CV en PDF (Español)',
    },
    specialties: [
      {
        id: 'ai',
        title: 'Marketing Workflow Automation, GoHighLevel & AI Agents',
        summary:
          'Diseño e implemento flujos automatizados B2B y B2C con GoHighLevel (GHL), n8n, integración de APIs, Agentes de IA y desarrollo ágil con Vibe Coding para convertir y fidelizar leads 24/7.',
        meta: 'GoHighLevel (GHL) · n8n · AI Agents · APIs · Vibe Coding',
      },
      {
        id: 'growth',
        title: 'Digital Marketing & Growth B2B - B2C',
        summary:
          'Estrategias de adquisición de clientes, embudos de conversión, Paid Media de alto rendimiento y optimización continua de ROI, ROAS y CAC.',
        meta: 'Meta Ads · Google Ads · TikTok Ads · Funnels B2B/B2C',
      },
      {
        id: 'pm',
        title: 'Project Management & Dirección de Equipos',
        summary:
          'Construyo departamentos de marketing desde cero, coordino equipos multidisciplinarios y gestiono cronogramas, recursos y entregables de principio a fin.',
        meta: 'Equipos 0 → 1 · Cronogramas · KPIs · Stakeholders',
      },
      {
        id: 'ecom',
        title: 'CRM, E-commerce & Email Automation',
        summary:
          'Arquitectura de pipelines en GoHighLevel, HubSpot y Salesforce, tiendas en WooCommerce y automatización de nurturing sobre bases masivas.',
        meta: 'GoHighLevel CRM · HubSpot · WooCommerce · ActiveCampaign',
      },
    ],
    statsBand: [
      {
        target: 10,
        suffix: '+',
        label: 'Años dirigiendo marketing digital, crecimiento y transformación operativa.',
      },
      {
        target: 2000,
        suffix: '+',
        label: 'Clientes mensuales recurrentes bajo supervisión de Ads y CRM.',
      },
      {
        target: 500,
        suffix: '+',
        label: 'Leads mensuales generados en Paid Media y bases de +10.000 contactos.',
      },
    ],
    experienceSection: {
      titleMain: 'Siete organizaciones.',
      titleMuted: 'Diez años de crecimiento.',
      filters: [
        { id: 'all', label: 'Todas (7)' },
        { id: 'agencia', label: 'Agencia & Escala' },
        { id: 'cero-a-uno', label: 'Construcción 0 → 1' },
        { id: 'direccion', label: 'Dirección Digital' },
      ],
      modalCloseAria: 'Cerrar detalle',
      modalResponsibilitiesTitle: 'Responsabilidades y logros',
    },
    experiences: [
      {
        id: 'pina-agency',
        company: 'Piña Agency',
        role: 'Director de Ventas y Marketing',
        period: 'Enero 2026 – Actualidad',
        yearShort: '2026',
        current: true,
        category: ['agencia'],
        impactTag: 'Mercado EE. UU. · GHL, IA & Workflows',
        summary:
          'Dirección comercial y de marketing digital para agencia creativa, liderando estrategias para el mercado inmobiliario de EE. UU., implementación de GoHighLevel e integración de Agentes de IA.',
        bullets: [
          'Dirección de la estrategia comercial y de marketing digital de una agencia creativa especializada en soluciones digitales.',
          'Desarrollo de estrategias de adquisición de clientes B2B y B2C y generación de oportunidades comerciales para empresas de distintos sectores.',
          'Dirección de estrategias digitales para el mercado inmobiliario de Estados Unidos y gestión de campañas en Meta Ads y Google Ads.',
          'Desarrollo de soluciones digitales, implementación de CRM (GoHighLevel) y automatización de procesos comerciales.',
          'Integración de inteligencia artificial, AI Agents, n8n y workflows automatizados para optimizar operaciones y seguimiento comercial.',
          'Planificación, ejecución, coordinación de proyectos, entregables y supervisión integral de procesos.',
        ],
      },
      {
        id: 'virtual-assistteam',
        company: 'Virtual AssistTeam LLC',
        role: 'Director de Marketing',
        period: 'Octubre 2023 – Diciembre 2025',
        yearShort: '2023–25',
        current: false,
        category: ['agencia'],
        impactTag: '+2.000 Clientes Recurrentes/Mes',
        summary:
          'Liderazgo de campañas publicitarias y CRM para una operación de alta escala con más de 2.000 clientes mensuales recurrentes.',
        bullets: [
          'Liderazgo del área de campañas publicitarias y CRM de la agencia.',
          'Dirección y supervisión de la ejecución de campañas publicitarias para una operación con más de 2.000 clientes mensuales recurrentes.',
          'Coordinación de equipos responsables de campañas Ads y administración de CRM.',
          'Planificación y seguimiento de estrategias de marketing y procesos comerciales.',
          'Organización de tareas, distribución de responsabilidades, control de entregables y optimización de procesos internos.',
        ],
      },
      {
        id: 'bits',
        company: 'BITS – Soluciones Integrales en TI',
        role: 'Chief Marketing Officer (CMO)',
        period: 'Enero 2023 – Octubre 2023',
        yearShort: '2023',
        current: false,
        category: ['cero-a-uno'],
        impactTag: 'Construcción de Área 0 → 1',
        summary:
          'Construcción del departamento de Marketing desde cero: diseño organizacional, reclutamiento, capacitación y puesta en marcha operativa.',
        bullets: [
          'Construcción del departamento de Marketing desde cero.',
          'Diseño de la estructura organizacional y definición de responsabilidades del departamento.',
          'Reclutamiento, selección y capacitación del equipo de marketing.',
          'Coordinación y dirección del personal para establecer las operaciones del área.',
          'Organización de procesos, asignación de tareas y supervisión del trabajo del equipo.',
        ],
      },
      {
        id: 'los-tres-editores',
        company: 'Los Tres Editores S.A.S.',
        role: 'Director de Marketing',
        period: 'Enero 2022 – Diciembre 2022',
        yearShort: '2022',
        current: false,
        category: ['direccion'],
        impactTag: 'Contenidos, Ads & Email',
        summary:
          'Dirección de la estrategia de contenidos digitales, pauta en Facebook y Google Ads, email marketing y comunicación multiplataforma.',
        bullets: [
          'Dirección y coordinación de la estrategia de contenidos digitales para redes sociales, sitio web y canales de comunicación.',
          'Planificación y ejecución de campañas publicitarias en Facebook Ads y Google Ads.',
          'Desarrollo de estrategias de email marketing.',
          'Coordinación de proyectos de contenido y supervisión de la producción de materiales gráficos multiplataforma.',
        ],
      },
      {
        id: 'optiview',
        company: 'Optiview Net S.A.',
        role: 'Director de Marketing',
        period: 'Febrero 2020 – Octubre 2020',
        yearShort: '2020',
        current: false,
        category: ['cero-a-uno'],
        impactTag: '+500 Leads/Mes · WooCommerce',
        summary:
          'Lanzamiento de e-commerce desde cero en WooCommerce, generación de +500 leads mensuales y email marketing sobre +10.000 contactos.',
        bullets: [
          'Dirección de la estrategia de marketing digital y presencia online de la empresa.',
          'Desarrollo y lanzamiento integral de una tienda de comercio electrónico desde cero utilizando WooCommerce.',
          'Planificación y ejecución de campañas en Facebook e Instagram orientadas a generar más de 500 clientes potenciales mensuales.',
          'Implementación de estrategias de email marketing sobre una base de datos superior a 10.000 contactos.',
          'Coordinación integral de actividades de marketing, diseño y desarrollo digital.',
        ],
      },
      {
        id: 'labsem',
        company: 'Labsem S.A.',
        role: 'Director de Marketing',
        period: 'Enero 2019 – Diciembre 2019',
        yearShort: '2019',
        current: false,
        category: ['cero-a-uno'],
        impactTag: 'Equipo de 5 Especialistas',
        summary:
          'Liderazgo de un equipo multidisciplinario de 5 personas (desarrollo web, diseño gráfico, community y content) alineado a objetivos digitales y UX.',
        bullets: [
          'Dirección de la estrategia digital, experiencia de usuario y desarrollo de contenidos multiplataforma.',
          'Liderazgo y coordinación de un equipo multidisciplinario de cinco personas: 2 desarrolladores web, 1 diseñador gráfico, 1 Community Manager y 1 Content Manager.',
          'Supervisión de proyectos de diseño, desarrollo web y comunicación digital.',
          'Planificación de actividades, distribución de responsabilidades, seguimiento de entregables y alineación con objetivos empresariales.',
        ],
      },
      {
        id: 'scientology-bogota',
        company: 'Scientology Bogotá',
        role: 'Director de Marketing',
        period: 'Octubre 2015 – Enero 2019',
        yearShort: '2015–19',
        current: false,
        category: ['direccion'],
        impactTag: 'Funnels, E-commerce & Streaming',
        summary:
          'Más de 3 años dirigiendo estrategias integrales de marketing digital, embudos de conversión, comercio electrónico y eventos en vivo.',
        bullets: [
          'Planificación y ejecución de estrategias integrales de marketing digital y dirección de contenidos.',
          'Desarrollo y gestión de landing pages, embudos de conversión y tiendas online.',
          'Coordinación de proyectos de diseño y desarrollo web, además de campañas de email marketing.',
          'Organización y coordinación de transmisiones en vivo y eventos virtuales mediante plataformas de streaming.',
        ],
      },
    ],
    skillsSection: {
      titleMain: 'Stack MarTech y formación continua.',
      titleMuted: 'Herramientas que domino en producción.',
      coursesHeading: 'Formación complementaria',
      coursesCount: '(19 cursos)',
    },
    techStack: [
      {
        category: 'AI Agents & Workflow Automation',
        tools: [
          'GoHighLevel (GHL)',
          'n8n',
          'AI Agents',
          'Marketing Workflow Automation',
          'API Integrations',
          'Vibe Coding',
        ],
      },
      {
        category: 'CRM & Marketing Operations',
        tools: [
          'GoHighLevel',
          'HubSpot',
          'Pipedrive',
          'Zoho CRM',
          'Salesforce',
          'Lead Nurturing',
        ],
      },
      {
        category: 'Advertising & Analytics',
        tools: ['Meta Ads', 'Google Ads', 'TikTok Ads', 'Google Analytics', 'ROI / ROAS / CAC'],
      },
      {
        category: 'Project Management',
        tools: ['Notion', 'Trello', 'Monday', 'Asana', 'Slack', 'Google Workspace', 'Microsoft 365'],
      },
      {
        category: 'Email Marketing',
        tools: ['ActiveCampaign', 'Mailchimp', 'Sendinblue', 'GetResponse'],
      },
      {
        category: 'Creative & Multimedia',
        tools: ['Adobe Photoshop', 'Illustrator', 'Premiere Pro', 'After Effects'],
      },
    ],
    education: [
      {
        institution: 'Platzi',
        program: 'Escuela de Marketing Digital',
        period: '2022 – Actualidad',
        description:
          'Formación continua en marketing digital, publicidad, Growth Marketing, estrategia comercial y disciplinas afines.',
      },
      {
        institution: 'Crehana',
        program: 'Carrera de Marketing Digital y Especialización en E-commerce',
        period: '2020',
        description:
          'Especialización integral en comercio electrónico, adquisición digital y gestión estratégica de ventas online.',
      },
    ],
    complementaryCourses: [
      {
        id: 'marketing',
        category: 'Marketing & Business',
        courses: [
          'Growth Marketing',
          'Especialización en Marketing Digital',
          'Estrategia Comercial B2B',
          'Marketing para E-commerce',
          'Marketing de Contenidos',
          'Investigación de Mercados Digitales',
          'Brand Storytelling',
          'Copywriting para Plataformas Digitales',
          'Creación de Startups',
          'Business Model Canvas',
        ],
      },
      {
        id: 'ads',
        category: 'Advertising & Analytics',
        courses: [
          'Publicidad Digital',
          'Planeación y Medición de Campañas Digitales',
          'SEO y Posicionamiento en Buscadores',
        ],
      },
      {
        id: 'design',
        category: 'Design & Creative',
        courses: [
          'Escuela de Diseño Gráfico',
          'Diseño para Redes Sociales',
          'Adobe Photoshop',
          'Introducción al Diseño',
        ],
      },
      {
        id: 'tech',
        category: 'Technology & Business Tools',
        courses: ['Google Suite', 'Creación y Optimización de Sitios Web'],
      },
    ],
    faqSection: {
      titleMain: 'Preguntas frecuentes.',
      titleMuted: 'Respuestas directas para reclutadores y fundadores.',
      description:
        'Todo lo clave sobre mi experiencia en Growth, GoHighLevel, automatización con IA y liderazgo de equipos.',
    },
    faqs: [
      {
        q: '¿Qué tipo de roles estás buscando actualmente?',
        a: 'Roles de liderazgo y especialización donde conecto negocio, crecimiento y tecnología: Digital Marketing & Growth Manager, Marketing Workflow Automation Specialist (B2B/B2C), CMO, Head of Growth o MarTech & AI Automation Lead.',
      },
      {
        q: '¿Cuál es tu especialidad con GoHighLevel (GHL), Workflows y Agentes de IA?',
        a: 'Diseño ecosistemas completos de captación y conversión: arquitectura de CRM y pipelines en GoHighLevel (GHL), automatizaciones de workflows B2B y B2C con n8n e integraciones vía API, Agentes de IA para atención y calificación de leads, y desarrollo ágil con Vibe Coding.',
      },
      {
        q: '¿Cuál es tu disponibilidad y modalidad de trabajo?',
        a: 'Estoy ubicado en Bucaramanga, Colombia, con disponibilidad para modalidad remota global (LATAM, EE. UU. y Europa) o esquema híbrido. Tengo amplia experiencia liderando equipos distribuidos en Slack, Notion, Asana y Monday.',
      },
      {
        q: '¿Tienes experiencia construyendo departamentos de Marketing desde cero?',
        a: 'Sí. En BITS construí el área de Marketing desde cero (estructura organizacional, reclutamiento, capacitación y procesos), y en Labsem lideré un equipo multidisciplinario de 5 especialistas entre desarrollo web, diseño y contenidos.',
      },
      {
        q: '¿Qué volumen de operación publicitaria has gestionado?',
        a: 'En Virtual AssistTeam LLC supervisé campañas publicitarias y operaciones de CRM para una estructura con más de 2.000 clientes mensuales recurrentes, y en Optiview Net generamos más de 500 leads mensuales y gestionamos bases de más de 10.000 contactos.',
      },
    ],
    contactSection: {
      ctaTitleMain: '¿Buscas escalar Marketing, Growth y Automatización con IA?',
      ctaTitleMuted: 'Conversemos hoy.',
      whatsappLabel: 'Escribir por WhatsApp',
      cvButtonLabel: 'CV PDF (ES)',
      copyLabel: 'Copiar',
      copiedLabel: 'Copiado',
      footerNavTitle: 'Navegación',
      footerContactTitle: 'Contacto',
      footerRights: 'Todos los derechos reservados.',
      backToTop: 'Volver arriba',
    },
    toasts: {
      email: 'Correo copiado al portapapeles',
      phone: 'Teléfono copiado al portapapeles',
    },
  },

  en: {
    metaTitle:
      'Wuinder Ibarra — Digital Marketing & Growth | Marketing Workflow Automation B2B-B2C | AI Agents & MarTech',
    nav: {
      ariaLabel: 'Main navigation',
      items: [
        { id: 'perfil', label: 'Home' },
        { id: 'especialidades', label: 'Specialties' },
        { id: 'trayectoria', label: 'Experience' },
        { id: 'stack', label: 'Stack & Education' },
        { id: 'faq', label: 'FAQ' },
      ],
      cta: "Let's talk",
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      langSwitchAria: 'Switch language',
    },
    profile: {
      ...sharedContact,
      greeting: "Hi. I'm",
      offer:
        'Digital Marketing & Growth | Marketing Workflow Automation Specialist B2B - B2C | AI Agents & MarTech (GoHighLevel & n8n).',
      recognitionLabel: 'Specialty & Track Record',
      recognitionValue: '10+ years · GoHighLevel, n8n & AI Agents',
      roleTop: 'GROWTH &',
      roleBottom: 'AI MARTECH',
      proofNumber: '+2,000',
      proofLabel: 'monthly recurring clients managed',
      availability: 'Available · Bucaramanga, Colombia / Remote',
      workMode: 'Global Remote · Hybrid',
      cvPdfPath: '/CV_Wuinder_Ibarra_EN.pdf',
      cvPdfFilename: 'CV_Wuinder_Ibarra_EN.pdf',
      cvButtonLabel: 'Download CV (EN)',
      portraitAlt: 'Portrait of Wuinder Ibarra',
      copyEmailLabel: 'Copy email address',
      linkedinLabel: 'Open LinkedIn profile',
      marqueeLabel: 'Organizations where I led Marketing, Sales & Automation',
      languages: [
        { name: 'Spanish', level: 'Native', percent: 100 },
        { name: 'English', level: 'Basic', percent: 28 },
      ],
    },
    pillarsSection: {
      titleMain: 'Four impact fronts.',
      titleMuted: 'Growth, GoHighLevel & AI in production.',
      description:
        'I connect B2B and B2C commercial strategy with Marketing Workflow Automation, GoHighLevel, n8n, and AI Agents to build marketing operations that scale seamlessly.',
      cta: 'View experience',
      statsTitleMain: 'Results backed by real execution.',
      statsTitleMuted: 'No empty theory.',
      statsCardTitle: 'Growth + AI & Workflows',
      statsCardDownloadAria: 'Download CV PDF (English)',
    },
    specialties: [
      {
        id: 'ai',
        title: 'Marketing Workflow Automation, GoHighLevel & AI Agents',
        summary:
          'Design and deploy end-to-end B2B & B2C automated workflows with GoHighLevel (GHL), n8n, API integrations, AI Agents, and Vibe Coding to qualify, follow up, and convert leads 24/7.',
        meta: 'GoHighLevel (GHL) · n8n · AI Agents · APIs · Vibe Coding',
      },
      {
        id: 'growth',
        title: 'Digital Marketing & Growth B2B - B2C',
        summary:
          'Customer acquisition strategies, high-converting sales funnels, performance Paid Media, and continuous ROI, ROAS, and CAC optimization.',
        meta: 'Meta Ads · Google Ads · TikTok Ads · B2B/B2C Funnels',
      },
      {
        id: 'pm',
        title: 'Project Management & Team Leadership',
        summary:
          'Build marketing departments from scratch, lead multidisciplinary teams, and manage timelines, resources, and deliverables end-to-end.',
        meta: '0 → 1 Teams · Timelines · KPIs · Stakeholders',
      },
      {
        id: 'ecom',
        title: 'CRM, E-commerce & Email Automation',
        summary:
          'Sales pipeline architecture in GoHighLevel, HubSpot, and Salesforce, WooCommerce online stores, and lead nurturing automation at scale.',
        meta: 'GoHighLevel CRM · HubSpot · WooCommerce · ActiveCampaign',
      },
    ],
    statsBand: [
      {
        target: 10,
        suffix: '+',
        label: 'Years leading digital marketing, business growth, and operational transformation.',
      },
      {
        target: 2000,
        suffix: '+',
        label: 'Monthly recurring clients overseen across Paid Ads and CRM operations.',
      },
      {
        target: 500,
        suffix: '+',
        label: 'Monthly leads generated via Paid Media and email databases of 10,000+ contacts.',
      },
    ],
    experienceSection: {
      titleMain: 'Seven organizations.',
      titleMuted: 'Ten years of measurable growth.',
      filters: [
        { id: 'all', label: 'All (7)' },
        { id: 'agencia', label: 'Agency & Scale' },
        { id: 'cero-a-uno', label: '0 → 1 Building' },
        { id: 'direccion', label: 'Digital Leadership' },
      ],
      modalCloseAria: 'Close details',
      modalResponsibilitiesTitle: 'Key responsibilities & achievements',
    },
    experiences: [
      {
        id: 'pina-agency',
        company: 'Piña Agency',
        role: 'Director of Sales & Marketing',
        period: 'January 2026 – Present',
        yearShort: '2026',
        current: true,
        category: ['agencia'],
        impactTag: 'U.S. Market · GHL, AI & Workflows',
        summary:
          'Commercial and digital marketing leadership for a creative agency, directing U.S. real estate strategies, GoHighLevel CRM architecture, and AI Agent workflow automation.',
        bullets: [
          'Lead commercial and digital marketing strategy for a creative agency specializing in digital solutions.',
          'Develop B2B & B2C client acquisition strategies and business development opportunities across diverse industries.',
          'Direct digital strategies for the U.S. real estate market and manage Meta Ads and Google Ads campaigns.',
          'Build digital solutions, implement CRM systems (GoHighLevel), and automate commercial processes.',
          'Integrate AI Agents, n8n, and automated workflows to streamline operations and lead follow-up.',
          'Plan, execute, and coordinate projects end-to-end, managing deliverables and comprehensive process supervision.',
        ],
      },
      {
        id: 'virtual-assistteam',
        company: 'Virtual AssistTeam LLC',
        role: 'Marketing Director',
        period: 'October 2023 – December 2025',
        yearShort: '2023–25',
        current: false,
        category: ['agencia'],
        impactTag: '2,000+ Monthly Recurring Clients',
        summary:
          'Led paid advertising and CRM operations for a high-scale agency serving more than 2,000 monthly recurring clients.',
        bullets: [
          "Led the agency's paid advertising and CRM division.",
          'Directed and oversaw ad campaign execution for an operation serving 2,000+ monthly recurring clients.',
          'Coordinated Ads specialists and CRM administration teams.',
          'Planned and monitored marketing strategies, commercial workflows, and advertising implementation.',
          'Organized tasks, delegated responsibilities, controlled deliverables, and optimized internal processes.',
        ],
      },
      {
        id: 'bits',
        company: 'BITS – Soluciones Integrales en TI',
        role: 'Chief Marketing Officer (CMO)',
        period: 'January 2023 – October 2023',
        yearShort: '2023',
        current: false,
        category: ['cero-a-uno'],
        impactTag: '0 → 1 Department Build',
        summary:
          'Built the Marketing department from scratch: organizational design, recruitment, training, and full operational rollout.',
        bullets: [
          'Built the Marketing department from scratch.',
          'Designed the organizational structure and defined key departmental roles.',
          'Recruited, selected, and trained the marketing team.',
          'Led staff to establish full departmental marketing operations.',
          'Structured workflows, assigned tasks, and supervised deliverables across the team.',
        ],
      },
      {
        id: 'los-tres-editores',
        company: 'Los Tres Editores S.A.S.',
        role: 'Marketing Director',
        period: 'January 2022 – December 2022',
        yearShort: '2022',
        current: false,
        category: ['direccion'],
        impactTag: 'Content, Paid Ads & Email',
        summary:
          'Directed digital content strategy, Facebook & Google Ads campaigns, email marketing, and multiplatform communication.',
        bullets: [
          'Directed and coordinated digital content strategy across social media, website, and communication channels.',
          'Planned and executed Facebook Ads and Google Ads campaigns.',
          'Developed email marketing strategies.',
          'Coordinated digital communication projects and oversaw multiplatform graphic and content production.',
        ],
      },
      {
        id: 'optiview',
        company: 'Optiview Net S.A.',
        role: 'Marketing Director',
        period: 'February 2020 – October 2020',
        yearShort: '2020',
        current: false,
        category: ['cero-a-uno'],
        impactTag: '+500 Leads/Mo · WooCommerce',
        summary:
          'Launched an e-commerce store from scratch in WooCommerce, generated +500 monthly leads, and ran email marketing across 10,000+ contacts.',
        bullets: [
          'Directed digital marketing strategy and overall online presence.',
          'Built and launched a full e-commerce store from scratch using WooCommerce.',
          'Created content and ran Facebook & Instagram ad campaigns generating +500 monthly leads.',
          'Implemented email marketing strategies across a database of 10,000+ contacts.',
          'Coordinated marketing, design, and web development initiatives end-to-end.',
        ],
      },
      {
        id: 'labsem',
        company: 'Labsem S.A.',
        role: 'Marketing Director',
        period: 'January 2019 – December 2019',
        yearShort: '2019',
        current: false,
        category: ['cero-a-uno'],
        impactTag: '5-Person Multidisciplinary Team',
        summary:
          'Led a 5-person multidisciplinary team (web dev, graphic design, community, and content) aligned with UX and commercial objectives.',
        bullets: [
          'Directed digital strategy, user experience, and multiplatform content development.',
          'Led and coordinated a 5-person multidisciplinary team: 2 web developers, 1 graphic designer, 1 Community Manager, and 1 Content Manager.',
          'Supervised design, web development, and digital communication projects.',
          'Planned activities, assigned ownership, tracked deliverables, and aligned team execution with business goals.',
        ],
      },
      {
        id: 'scientology-bogota',
        company: 'Scientology Bogotá',
        role: 'Marketing Director',
        period: 'October 2015 – January 2019',
        yearShort: '2015–19',
        current: false,
        category: ['direccion'],
        impactTag: 'Funnels, E-commerce & Streaming',
        summary:
          'Over 3 years leading comprehensive digital marketing strategies, conversion funnels, e-commerce stores, and live virtual events.',
        bullets: [
          'Planned and executed comprehensive digital marketing strategies and directed platform content.',
          'Built and managed landing pages, conversion funnels, and online stores.',
          'Coordinated web design and development projects alongside email marketing campaigns.',
          'Organized and coordinated live broadcasts and virtual events via streaming platforms.',
        ],
      },
    ],
    skillsSection: {
      titleMain: 'MarTech stack & continuous learning.',
      titleMuted: 'Tools I operate in production.',
      coursesHeading: 'Additional training',
      coursesCount: '(19 courses)',
    },
    techStack: [
      {
        category: 'AI Agents & Workflow Automation',
        tools: [
          'GoHighLevel (GHL)',
          'n8n',
          'AI Agents',
          'Marketing Workflow Automation',
          'API Integrations',
          'Vibe Coding',
        ],
      },
      {
        category: 'CRM & Marketing Operations',
        tools: [
          'GoHighLevel',
          'HubSpot',
          'Pipedrive',
          'Zoho CRM',
          'Salesforce',
          'Lead Nurturing',
        ],
      },
      {
        category: 'Advertising & Analytics',
        tools: ['Meta Ads', 'Google Ads', 'TikTok Ads', 'Google Analytics', 'ROI / ROAS / CAC'],
      },
      {
        category: 'Project Management',
        tools: ['Notion', 'Trello', 'Monday', 'Asana', 'Slack', 'Google Workspace', 'Microsoft 365'],
      },
      {
        category: 'Email Marketing',
        tools: ['ActiveCampaign', 'Mailchimp', 'Sendinblue', 'GetResponse'],
      },
      {
        category: 'Creative & Multimedia',
        tools: ['Adobe Photoshop', 'Illustrator', 'Premiere Pro', 'After Effects'],
      },
    ],
    education: [
      {
        institution: 'Platzi',
        program: 'School of Digital Marketing',
        period: '2022 – Present',
        description:
          'Ongoing training in digital marketing, advertising, Growth Marketing, commercial strategy, and related disciplines.',
      },
      {
        institution: 'Crehana',
        program: 'Digital Marketing & E-commerce Specialization',
        period: '2020',
        description:
          'Specialized training in integrated digital strategies, online sales, and e-commerce management.',
      },
    ],
    complementaryCourses: [
      {
        id: 'marketing',
        category: 'Marketing & Business',
        courses: [
          'Growth Marketing',
          'Digital Marketing Specialization',
          'B2B Commercial Strategy',
          'E-commerce Marketing',
          'Content Marketing',
          'Digital Market Research',
          'Brand Storytelling',
          'Copywriting for Digital Platforms',
          'Startup Creation',
          'Business Model Canvas',
        ],
      },
      {
        id: 'ads',
        category: 'Advertising & Analytics',
        courses: [
          'Digital Advertising',
          'Digital Campaign Planning & Measurement',
          'SEO & Search Engine Positioning',
        ],
      },
      {
        id: 'design',
        category: 'Design & Creative',
        courses: [
          'Graphic Design School',
          'Social Media Design',
          'Adobe Photoshop',
          'Introduction to Design',
        ],
      },
      {
        id: 'tech',
        category: 'Technology & Business Tools',
        courses: ['Google Suite', 'Website Creation & Optimization'],
      },
    ],
    faqSection: {
      titleMain: 'Frequently asked questions.',
      titleMuted: 'Direct answers for recruiters and founders.',
      description:
        'Key details about my background in Growth, GoHighLevel, AI workflow automation, and team leadership.',
    },
    faqs: [
      {
        q: 'What types of roles are you currently looking for?',
        a: 'Leadership and specialist roles connecting business, growth, and technology: Digital Marketing & Growth Manager, Marketing Workflow Automation Specialist (B2B/B2C), CMO, Head of Growth, or MarTech & AI Automation Lead.',
      },
      {
        q: 'What is your specialty with GoHighLevel (GHL), Workflows & AI Agents?',
        a: 'I build end-to-end acquisition and conversion ecosystems: GoHighLevel (GHL) CRM & pipeline architecture, automated B2B & B2C workflows with n8n and API integrations, AI Agents for lead qualification and follow-up, and rapid digital solutions via Vibe Coding.',
      },
      {
        q: 'What is your availability and work modality?',
        a: 'I am based in Bucaramanga, Colombia, available for global remote roles (LATAM, U.S., and Europe) or hybrid setups. I have extensive experience leading distributed teams using Slack, Notion, Asana, and Monday.',
      },
      {
        q: 'Do you have experience building Marketing departments from scratch?',
        a: 'Yes. At BITS I built the Marketing department from zero (org structure, recruitment, training, and SOPs), and at Labsem I led a 5-person multidisciplinary team spanning web development, graphic design, and content.',
      },
      {
        q: 'What advertising volume and operational scale have you managed?',
        a: 'At Virtual AssistTeam LLC I oversaw paid ad campaigns and CRM operations for a structure serving 2,000+ monthly recurring clients, and at Optiview Net we generated +500 monthly leads while running email automation over 10,000+ contacts.',
      },
    ],
    contactSection: {
      ctaTitleMain: 'Looking to scale Marketing, Growth & AI Automation?',
      ctaTitleMuted: "Let's talk today.",
      whatsappLabel: 'Message on WhatsApp',
      cvButtonLabel: 'CV PDF (EN)',
      copyLabel: 'Copy',
      copiedLabel: 'Copied',
      footerNavTitle: 'Navigation',
      footerContactTitle: 'Contact',
      footerRights: 'All rights reserved.',
      backToTop: 'Back to top',
    },
    toasts: {
      email: 'Email copied to clipboard',
      phone: 'Phone number copied to clipboard',
    },
  },
}
