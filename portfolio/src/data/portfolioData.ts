export type ProjectCategory = 'all' | 'fullstack' | 'mobile' | 'web';

export interface TechIconMeta {
  src: string;
  invertOnDark?: boolean;
}

export interface ProjectItem {
  id: string;
  name: string;
  category: Exclude<ProjectCategory, 'all'>;
  period: string;
  summary: string;
  details: string;
  highlights: string[];
  stack: string[];
  previewImage?: string;
  secondaryImage?: string;
  repoUrl: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  type: 'experiencia' | 'formacao';
  organization: string;
  role: string;
  period: string;
  description: string;
  logo?: string;
  logoPlate?: 'dark' | 'light';
  monogram?: string;
  photo?: string;
  photoAlt?: string;
}

export interface DeckSlide {
  id: string;
  tag: string;
  title: string;
  text: string;
  image?: string;
  techIcons?: string[];
}

export const TECH_ICONS: Record<string, TechIconMeta> = {
  'Java 21': { src: '/tech/java.svg' },
  'Spring Boot': { src: '/tech/spring.svg' },
  PostgreSQL: { src: '/tech/postgresql.svg' },
  TypeScript: { src: '/tech/typescript.svg' },
  React: { src: '/tech/react.svg' },
  'React Native': { src: '/tech/react.svg' },
  'Next.js': { src: '/tech/nextjs.svg', invertOnDark: true },
  'Node.js': { src: '/tech/nodejs.svg' },
  Express: { src: '/tech/express.svg', invertOnDark: true },
  'Prisma ORM': { src: '/tech/prisma.svg', invertOnDark: true },
  Swift: { src: '/tech/swift.svg' },
  SwiftUI: { src: '/tech/swift.svg' },
  watchOS: { src: '/tech/swift.svg' },
  Kotlin: { src: '/tech/kotlin.svg' },
  Python: { src: '/tech/python.svg' },
  FastAPI: { src: '/tech/fastapi.svg' },
  'Three.js': { src: '/tech/threejs.svg', invertOnDark: true },
  'Socket.IO': { src: '/tech/socketio.svg', invertOnDark: true },
  WebRTC: { src: '/tech/webrtc.svg', invertOnDark: true },
  Docker: { src: '/tech/docker.svg' },
  Electron: { src: '/tech/electron.svg' },
  Vite: { src: '/tech/vite.svg' },
  'Gemini AI': { src: '/tech/gemini.svg' },
  Stripe: { src: '/tech/stripe.svg' },
};

export const PERSON = {
  name: 'João Pedro',
  fullName: 'João Pedro Carvalho',
  handle: '@pedro-jp',
  role: 'Desenvolvedor Full-Stack & Mobile',
  location: 'Taboão da Serra, São Paulo',
  headline: 'Desenvolvedor de Software',
  subheadline: 'construindo sistemas web, APIs em Java e apps para iOS.',
  bio: 'Trabalho do backend ao mobile — estruturando APIs em Java com Spring Boot e PostgreSQL, interfaces em TypeScript, React e Next.js, além de aplicativos nativos em SwiftUI.',
  email: 'joaopedroc035@gmail.com',
  githubUrl: 'https://github.com/pedro-jp',
  linkedinUrl: 'https://www.linkedin.com/in/pedro-jp/',
};

export const DECK_CARDS: DeckSlide[] = [
  {
    id: 'forma-card',
    tag: 'Projeto atual',
    title: 'Forma · Nutrição, treino e 3D',
    text: 'App nativo iOS/watchOS + Android e backend Java 21 / Spring Boot com modelos biomecânicos 3D.',
    image: '/projects/forma-supino-3d.jpg',
  },
  {
    id: 'stack-card',
    tag: 'Stack principal',
    title: 'Java, TypeScript & Swift',
    text: 'Do backend Spring Boot + PostgreSQL e APIs Express/FastAPI ao frontend Next.js e apps SwiftUI.',
    techIcons: ['Java 21', 'Spring Boot', 'TypeScript', 'Next.js', 'Swift', 'PostgreSQL', 'Docker'],
  },
  {
    id: 'agora-card',
    tag: 'Momento atual',
    title: 'CompaSSS Automação + UniFECAF',
    text: 'Técnico de Sistemas Júnior desde abr. 2026 (após passagem pela CCN Automação) e graduando em ADS na UniFECAF.',
    image: '/brands/compasss-photo.jpg',
  },
];

export const STACK_LIST = [
  'Java 21',
  'Spring Boot',
  'PostgreSQL',
  'TypeScript',
  'React',
  'Next.js',
  'Swift',
  'Kotlin',
  'Python',
  'FastAPI',
  'Three.js',
  'Node.js',
  'Express',
  'Prisma ORM',
  'Socket.IO',
  'WebRTC',
  'Docker',
  'Gemini AI',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'forma',
    name: 'Forma',
    category: 'mobile',
    period: '2026',
    featured: true,
    summary:
      'Ecossistema multiplataforma de nutrição, hidratação e treinos em 3D para iOS, watchOS, Android e Spring Boot.',
    details:
      'Projeto completo composto por apps nativos SwiftUI / watchOS / Widgets, versão Android em Kotlin, console administrativo em React/Vite, pipeline 3D em Python e API Spring Boot em Java 21 com PostgreSQL/Supabase, criptografia AES-256-GCM e conformidade LGPD.',
    highlights: [
      'Apps nativos em Swift/SwiftUI (iOS + Apple Watch + Dynamic Island) e Kotlin (Android)',
      'API Spring Boot (Java 21) com JWT HMAC-SHA256 revogável e criptografia AES-256-GCM em repouso',
      'Engine 3D interativa de biomecânica para demonstração segura dos exercícios',
    ],
    stack: ['Swift', 'Kotlin', 'Java 21', 'Spring Boot', 'PostgreSQL', 'Python', 'React', 'Docker'],
    previewImage: '/projects/forma-inclinado-3d.jpg',
    secondaryImage: '/projects/forma-supino-3d.jpg',
    repoUrl: 'https://github.com/pedro-jp',
  },
  {
    id: 'helo-realtor',
    name: 'Helo Realtor',
    category: 'fullstack',
    period: '2025',
    summary:
      'Plataforma imobiliária completa com múltiplos portais Next.js, API Node/Express + Prisma, Docker e app mobile.',
    details:
      'Repositório público multi-serviço unindo backend em TypeScript (Express, Prisma, JWT, SendGrid, Stripe e documentação Swagger), três frentes web em Next.js com SSR e aplicativo mobile em React Native / Expo.',
    highlights: [
      'Arquitetura dividida em backend/, front-app/, portais Next.js e cliente mobile Expo',
      'Infraestrutura containerizada com Docker Compose e proxy reverso Nginx',
      'API documentada em Swagger com Prisma ORM e integração Stripe + SendGrid',
    ],
    stack: ['Next.js', 'TypeScript', 'Node.js', 'Express', 'Prisma ORM', 'React Native', 'Docker', 'Stripe'],
    repoUrl: 'https://github.com/pedro-jp/helo-realtor',
    liveUrl: 'https://imoveis.intg.com.br',
  },
  {
    id: 'no-panic',
    name: 'No Panic',
    category: 'web',
    period: '2025',
    summary:
      'Plataforma voltada à terapia online com Next.js 15, Three.js, backend Python FastAPI e chamadas WebRTC em tempo real.',
    details:
      'Desenvolvida no contexto acadêmico da UniFECAF unindo frontend em Next.js + Three.js (`@react-three/fiber`), API em Python FastAPI, banco PostgreSQL e servidor separado de sinalização Socket.IO para sessões de áudio/vídeo WebRTC.',
    highlights: [
      'Renderização 3D interativa no navegador com Three.js e Framer Motion',
      'Backend em Python (FastAPI) + schema relacional PostgreSQL e servidor de sinalização P2P',
      'Negociação de salas e mídia em tempo real via WebRTC e Socket.IO',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Three.js', 'Python', 'FastAPI', 'PostgreSQL', 'Socket.IO', 'WebRTC'],
    previewImage: '/projects/nopanic-live.jpg',
    repoUrl: 'https://github.com/pedro-jp/no-panic',
    liveUrl: 'https://no-panic-fecaf.vercel.app',
  },
  {
    id: 'reserveii',
    name: 'Reserveii',
    category: 'fullstack',
    period: '2025',
    summary:
      'SaaS de agendamentos com páginas públicas, Next.js 15, Express, Prisma ORM, pagamentos Stripe e mensageria.',
    details:
      'Aplicação de reservas com frontend em Next.js 15 e backend TypeScript/Express utilizando Prisma + PostgreSQL, documentação Swagger, pagamentos via Stripe, geração de QR Codes e notificações automáticas por Twilio e SendGrid.',
    highlights: [
      'Controle transacional de disponibilidade em PostgreSQL via Prisma ORM',
      'Lembretes automáticos via cron jobs combinados a Twilio e SendGrid',
      'Containerização com Docker Compose e Nginx pronta para deploy',
    ],
    stack: ['Next.js', 'TypeScript', 'Node.js', 'Express', 'Prisma ORM', 'PostgreSQL', 'Stripe', 'Docker'],
    previewImage: '/projects/reserveii-live.jpg',
    repoUrl: 'https://github.com/pedro-jp',
    liveUrl: 'https://agenda-navy-tau.vercel.app',
  },
  {
    id: 'sistema-eventos-ingressos',
    name: 'Sistema de Eventos e Ingressos',
    category: 'fullstack',
    period: '2026',
    summary:
      'Plataforma de gestão de eventos, lotes e emissão de ingressos com backend Java 21 + Spring Boot e frontend Next.js.',
    details:
      'Sistema composto por API em Java 21 / Spring Boot 3.5 / Spring Data JPA empacotada em Docker e interface Next.js + TypeScript estruturada com Radix UI e editor rico TipTap para publicação e gestão de participantes.',
    highlights: [
      'Backend Spring Boot 3.5 (Java 21) com persistência JPA e Docker Compose',
      'Frontend em Next.js + TypeScript com Radix UI e edição rica em TipTap',
      'Gestão completa de inscrições, tratamento seguro de CPF e envio transacional',
    ],
    stack: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Next.js', 'TypeScript', 'Docker'],
    repoUrl: 'https://github.com/pedro-jp',
  },
  {
    id: 'corrige-ia',
    name: 'Corrige-IA',
    category: 'web',
    period: '2025',
    summary:
      'Digitalização e correção automatizada de redações nos critérios do ENEM com React, Express e Google Gemini AI.',
    details:
      'Repositórios públicos de frontend (React 18 + TypeScript + Vite) e backend (Node.js + Express + `@google/generative-ai`) integrados para analisar redações nas cinco competências oficiais com feedback detalhado.',
    highlights: [
      'Integração direta no servidor com a API oficial do Google Gemini (`@google/generative-ai`)',
      'Frontend leve construído em React, TypeScript e Vite com foco na leitura do editor',
      'Separação limpa entre interface de envio e API REST dedicada de correção',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Node.js', 'Express', 'Gemini AI'],
    previewImage: '/projects/corrige-live.jpg',
    repoUrl: 'https://github.com/pedro-jp/corrige_ai_front',
    liveUrl: 'https://corrige-ai-seven.vercel.app',
  },
  {
    id: 'relatorios-tecnicos',
    name: 'Relatórios Técnicos',
    category: 'web',
    period: '2025–2026',
    summary:
      'Monorepo full-stack em Next.js e Node.js para organizar histórico operacional e consolidar relatórios técnicos.',
    details:
      'Workspace estruturado para importar relatórios anteriores, comparar ocorrências resolvidas ou pendentes de forma determinística e apoiar a geração de resumos técnicos padronizados.',
    highlights: [
      'Monorepo com workspaces integrados de frontend Next.js e backend Node.js/TypeScript',
      'Classificação determinística de ocorrências antes da síntese textual assistida',
      'Padronização de entrega para documentação e histórico técnico mensal',
    ],
    stack: ['Next.js', 'TypeScript', 'Node.js'],
    repoUrl: 'https://github.com/pedro-jp',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'compasss',
    type: 'experiencia',
    organization: 'CompaSSS Automação',
    role: 'Técnico de Sistemas Júnior',
    period: 'abr. 2026 – atual',
    description:
      'Atuação em acompanhamento operacional, manutenção preventiva e diagnóstico estruturado de sistemas e infraestrutura, apoiando a continuidade das operações.',
    logo: '/brands/compasss-logo.svg',
    logoPlate: 'dark',
    photo: '/brands/compasss-photo.jpg',
    photoAlt: 'Centro de operação e monitoramento da CompaSSS',
  },
  {
    id: 'ccn',
    type: 'experiencia',
    organization: 'CCN Automação',
    role: 'Técnico de Sistemas e Automação',
    period: 'abr. 2025 – abr. 2026',
    description:
      'Início como técnico volante em atividades de implantação e posterior atuação como técnico residente em manutenção preventiva, acompanhamento operacional e diagnóstico de sistemas e infraestrutura tecnológica.',
    logo: '/brands/ccn-logo.svg',
    logoPlate: 'dark',
  },
  {
    id: 'risepay',
    type: 'experiencia',
    organization: 'RisePay',
    role: 'Desenvolvedor Front-end Web',
    period: 'mai. 2024 – set. 2024',
    description:
      'Desenvolvimento em tempo integral de interfaces web em TypeScript/React e integração com APIs em ambiente remoto.',
    monogram: 'RP',
  },
  {
    id: 'conab',
    type: 'experiencia',
    organization: 'Conab Conserbombas',
    role: 'Assistente Administrativo',
    period: 'mar. 2023 – mar. 2024',
    description:
      'Apoio às rotinas administrativas, documentação técnica e organização de fluxos operacionais durante programa de aprendizagem.',
    logo: '/brands/conab-logo.png',
    logoPlate: 'light',
  },
  {
    id: 'unifecaf',
    type: 'formacao',
    organization: 'UniFECAF',
    role: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
    period: 'fev. 2024 – em andamento',
    description:
      'Graduação tecnológica em Taboão da Serra focada em engenharia de software, bancos de dados relacionais, arquitetura de sistemas e gestão de projetos.',
    logo: '/brands/unifecaf-logo.svg',
    logoPlate: 'dark',
    photo: '/brands/unifecaf-cover.png',
    photoAlt: 'Identidade oficial da UniFECAF',
  },
  {
    id: 'etec',
    type: 'formacao',
    organization: 'ETEC Taboão da Serra · CPS',
    role: 'Técnico em Desenvolvimento de Sistemas',
    period: 'fev. 2020 – dez. 2022',
    description:
      'Formação técnica pelo Centro Paula Souza cobrindo lógica de programação, desenvolvimento web, bancos de dados SQL, redes e desenvolvimento mobile.',
    logo: '/brands/cps-logo.svg',
    logoPlate: 'light',
    photo: '/brands/etec-campus.jpg',
    photoAlt: 'Vista aérea do campus da ETEC de Taboão da Serra (Centro Paula Souza)',
  },
];
