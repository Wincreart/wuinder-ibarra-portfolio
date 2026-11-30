export const profile = {
  greeting: 'Hola. Soy',
  firstName: 'WUINDER',
  lastName: 'IBARRA',
  name: 'Wuinder Ibarra',
  offer:
    'Ayudo a empresas a escalar ventas y operaciones con Growth Marketing, liderazgo de proyectos e IA.',
  recognitionLabel: 'Trayectoria comprobada',
  recognitionValue: '+10 años liderando Marketing Digital',
  roleTop: 'GROWTH',
  roleBottom: 'MANAGER',
  proofNumber: '+2.000',
  proofLabel: 'clientes recurrentes/mes gestionados',
  availability: 'Disponible para roles directivos · Bucaramanga / Remoto',
  location: 'Bucaramanga, Santander',
  workMode: 'Remoto Global · Híbrido',
  phone: '+57 314 4857412',
  phoneRaw: '573144857412',
  email: 'winder.parra.20@gmail.com',
  linkedin: 'https://www.linkedin.com/in/winder-parra/',
  cvPdfPath: '/CV_Wuinder_Ibarra.pdf',
  photoPath: '/foto_wuinder.jpg',
  languages: [
    { name: 'Español', level: 'Nativo', percent: 100 },
    { name: 'Inglés', level: 'Mínimo', percent: 24 },
  ],
}

export const marqueeCompanies = [
  { name: 'PIÑA AGENCY', style: 'heavy' },
  { name: 'VIRTUAL ASSISTTEAM', style: 'spaced' },
  { name: 'BITS TI', style: 'mono' },
  { name: 'Los Tres Editores', style: 'twoweight' },
  { name: 'OPTIVIEW NET', style: 'heavy' },
  { name: 'labsem s.a.', style: 'lower' },
  { name: 'SCIENTOLOGY BOGOTÁ', style: 'spaced' },
]

export const specialties = [
  {
    id: 'growth',
    title: 'Growth Marketing & Estrategia Comercial',
    summary:
      'Diseño estrategias B2B y B2C enfocadas en adquisición de clientes, embudos de conversión, Paid Media y optimización de ROI y ROAS.',
    meta: 'Meta Ads · Google Ads · TikTok Ads · Funnels',
  },
  {
    id: 'pm',
    title: 'Project Management & Dirección de Equipos',
    summary:
      'Construyo departamentos de marketing desde cero, coordino equipos multidisciplinarios y gestiono cronogramas, recursos y entregables de principio a fin.',
    meta: 'Equipos 0 → 1 · Cronogramas · KPIs · Stakeholders',
  },
  {
    id: 'ai',
    title: 'AI Automation & Marketing Technology',
    summary:
      'Integro flujos en n8n, APIs, Agentes de IA, CRM y soluciones digitales con Vibe Coding para automatizar operaciones comerciales y de marketing.',
    meta: 'n8n · APIs · AI Agents · HubSpot · Vibe Coding',
  },
  {
    id: 'ecom',
    title: 'E-commerce, Branding & Email Marketing',
    summary:
      'Lanzamiento de tiendas online en WooCommerce, dirección creativa, estrategia de contenidos y automatización de bases de datos masivas.',
    meta: 'WooCommerce · ActiveCampaign · Contenido · UX',
  },
]

export const statsBand = [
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
]

export const experiences = [
  {
    id: 'pina-agency',
    company: 'Piña Agency',
    role: 'Director de Ventas y Marketing',
    period: 'Enero 2026 – Actualidad',
    yearShort: '2026',
    current: true,
    category: ['agencia'],
    impactTag: 'Mercado EE. UU. · IA & CRM',
    summary:
      'Dirección comercial y de marketing digital para agencia creativa, liderando estrategias para el mercado inmobiliario de EE. UU. e integración de IA.',
    bullets: [
      'Dirección de la estrategia comercial y de marketing digital de una agencia creativa especializada en soluciones digitales.',
      'Desarrollo de estrategias de adquisición de clientes y generación de oportunidades comerciales para empresas de distintos sectores.',
      'Dirección de estrategias digitales para el mercado inmobiliario de Estados Unidos y gestión de campañas en Meta Ads y Google Ads.',
      'Desarrollo de soluciones digitales, implementación de CRM y automatización de procesos comerciales.',
      'Integración de inteligencia artificial y tecnologías de automatización para optimizar operaciones y flujos de trabajo.',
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
]

export const techStack = [
  {
    category: 'AI & Automation',
    tools: ['n8n', 'Workflow Automation', 'API Integrations', 'AI Agents', 'Asistentes Inteligentes', 'Vibe Coding'],
  },
  {
    category: 'Advertising & Analytics',
    tools: ['Meta Ads', 'Google Ads', 'TikTok Ads', 'Google Analytics', 'ROI / ROAS / CAC'],
  },
  {
    category: 'CRM & Marketing',
    tools: ['HubSpot', 'Pipedrive', 'Zoho CRM', 'Salesforce', 'Lead Nurturing'],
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
]

export const education = [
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
]

export const complementaryCourses = [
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
]

export const faqs = [
  {
    q: '¿Qué tipo de roles directivos estás buscando actualmente?',
    a: 'Roles de liderazgo donde pueda conectar negocio, marketing y tecnología: Chief Marketing Officer (CMO), Head of Growth, Director de Marketing Digital o Project Manager de iniciativas digitales y MarTech.',
  },
  {
    q: '¿Cuál es tu disponibilidad y modalidad de trabajo?',
    a: 'Estoy ubicado en Bucaramanga, Santander, con disponibilidad para modalidad remota global (LATAM, EE. UU. y Europa) o esquema híbrido. Tengo amplia experiencia liderando equipos distribuidos en Slack, Notion, Asana y Monday.',
  },
  {
    q: '¿Cómo integras la Inteligencia Artificial en un área de Marketing?',
    a: 'Implemento flujos automatizados con n8n, integración de APIs, Agentes de IA para calificación y seguimiento de leads en CRM (HubSpot, Pipedrive, Zoho, Salesforce) y desarrollo ágil de soluciones digitales mediante Vibe Coding.',
  },
  {
    q: '¿Tienes experiencia construyendo departamentos de Marketing desde cero?',
    a: 'Sí. En BITS construí el área de Marketing desde cero (estructura organizacional, reclutamiento, capacitación y procesos), y en Labsem lideré un equipo multidisciplinario de 5 especialistas entre desarrollo web, diseño y contenidos.',
  },
  {
    q: '¿Qué volumen de operación publicitaria has gestionado?',
    a: 'En Virtual AssistTeam LLC supervisé campañas publicitarias y operaciones de CRM para una estructura con más de 2.000 clientes mensuales recurrentes, y en Optiview Net generamos más de 500 leads mensuales y gestionamos bases de más de 10.000 contactos.',
  },
]
