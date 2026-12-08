export type ProjectCategory = 'all' | 'fullstack' | 'mobile' | 'web';

export type ProjectStatusKind =
  | 'in_dev'
  | 'prod_private'
  | 'live_study'
  | 'offline_built';

export interface TechIconMeta {
  src: string;
  invertOnDark?: boolean;
}

export interface ProjectItem {
  id: string;
  name: string;
  category: Exclude<ProjectCategory, 'all'>;
  statusKind: ProjectStatusKind;
  statusLabel: string;
  period: string;
  summary: string;
  details: string;
  highlights: string[];
  stack: string[];
  previewImage?: string;
  secondaryImage?: string;
  repoUrl?: string;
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
  phone: '(11) 92685-7565',
  phoneHref: 'tel:+5511926857565',
  githubUrl: 'https://github.com/pedro-jp',
  linkedinUrl: 'https://www.linkedin.com/in/pedro-jp/',
};

export const DECK_CARDS: DeckSlide[] = [
  {
    id: 'brion-fit-card',
    tag: 'Em desenvolvimento',
    title: 'Brion Fit · Nutrição & Biomecânica 3D',
    text: 'Nutrição clínica assistida por IA (Foto do Prato & Tabela TACO), estúdio 3D em 360° e app para iPhone e Apple Watch.',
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
    text: 'Técnico de Sistemas desde abr. 2026 (após passagem pela CCN Automação) e graduando em ADS na UniFECAF (2025–2027).',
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
    id: 'brion-fit',
    name: 'Brion Fit',
    category: 'mobile',
    statusKind: 'in_dev',
    statusLabel: 'Em desenvolvimento',
    period: '2026',
    featured: true,
    summary:
      'Nutrição clínica assistida por IA (Foto do Prato e Tabela TACO), biomecânica 3D interativa em 360° e evolução contínua para iPhone, Apple Watch e Widgets.',
    details:
      'Único projeto atualmente em desenvolvimento ativo, com site oficial no ar em brionfit.com. Reúne apps nativos em SwiftUI para iPhone, Apple Watch e Widgets com Foto do Prato por IA, Tabela TACO completa, TDEE adaptativo semanal, estúdio de biomecânica 3D em 360° (modelos masculino/feminino e músculos ativos), console web em React/Vite e API Spring Boot (Java 21) com PostgreSQL, JWT revogável e criptografia AES-256-GCM (LGPD).',
    highlights: [
      'Site oficial no ar em brionfit.com · apps nativos em SwiftUI para iPhone, Apple Watch e Widgets',
      'Nutrição clínica assistida por IA (Foto do Prato, Tabela TACO completa e TDEE adaptativo semanal)',
      'Estúdio de biomecânica 3D em 360° + API Spring Boot (Java 21) com PostgreSQL e AES-256-GCM',
    ],
    stack: ['Swift', 'SwiftUI', 'watchOS', 'Java 21', 'Spring Boot', 'PostgreSQL', 'Python', 'React', 'Docker'],
    previewImage: '/projects/forma-inclinado-3d.jpg',
    secondaryImage: '/projects/forma-supino-3d.jpg',
    liveUrl: 'https://www.brionfit.com',
  },
  {
    id: 'relatorios-tecnicos',
    name: 'Relatórios Técnicos',
    category: 'web',
    statusKind: 'prod_private',
    statusLabel: 'No ar · Produção (privado)',
    period: '2025–2026',
    summary:
      'Sistema em produção com acesso privado para controle operacional de falhas e geração de relatórios técnicos.',
    details:
      'Aplicação já concluída e rodando no ar em produção de uso privado. Monorepo full-stack em Next.js, TypeScript e Node.js voltado para importar relatórios anteriores, comparar falhas de forma determinística e estruturar entregas técnicas.',
    highlights: [
      'No ar em produção para operação real, com acesso restrito e código privado',
      'Monorepo estruturado em TypeScript com comparação determinística de histórico',
      'Geração assistida de resumos mantendo validação humana nos dados técnicos',
    ],
    stack: ['Next.js', 'TypeScript', 'Node.js'],
  },
  {
    id: 'no-panic',
    name: 'No Panic',
    category: 'web',
    statusKind: 'live_study',
    statusLabel: 'Desenvolvido · No ar (estudos)',
    period: '2025',
    summary:
      'Plataforma de estudos voltada à terapia online com Next.js 15, Three.js, backend Python FastAPI e WebRTC.',
    details:
      'Projeto desenvolvido para estudos no contexto da UniFECAF e publicado no ar para testes e demonstração técnica. Une frontend em Next.js + Three.js, API Python FastAPI, PostgreSQL e servidor separado Socket.IO para sessões de áudio/vídeo WebRTC.',
    highlights: [
      'Projeto de estudos publicado no ar em Vercel com código aberto no GitHub',
      'Backend em Python (FastAPI) + schema relacional PostgreSQL e sinalização P2P',
      'Comunicação de salas e mídia em tempo real via WebRTC e Socket.IO',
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
    statusKind: 'live_study',
    statusLabel: 'Desenvolvido · No ar (estudos)',
    period: '2025',
    summary:
      'Aplicação de estudos em Next.js 15, Express, Prisma ORM e PostgreSQL para agendamentos e reservas online.',
    details:
      'Projeto concluído para fins de estudo de arquitetura SaaS e mantido no ar na Vercel. Inclui frontend Next.js 15 e backend TypeScript/Express com Prisma + PostgreSQL, Swagger, QR Codes e rotinas de notificação.',
    highlights: [
      'Projeto de estudos full-stack no ar com foco em reservas e páginas dinâmicas',
      'Persistência relacional em PostgreSQL via Prisma ORM e Express + Swagger',
      'Ambiente containerizado com Docker Compose e Nginx',
    ],
    stack: ['Next.js', 'TypeScript', 'Node.js', 'Express', 'Prisma ORM', 'PostgreSQL', 'Stripe', 'Docker'],
    previewImage: '/projects/reserveii-live.jpg',
    liveUrl: 'https://agenda-navy-tau.vercel.app',
  },
  {
    id: 'corrige-ia',
    name: 'Corrige-IA',
    category: 'web',
    statusKind: 'live_study',
    statusLabel: 'Desenvolvido · No ar (estudos)',
    period: '2025',
    summary:
      'Projeto de estudos para digitalização e avaliação de redações estilo ENEM com React, Express e Gemini AI.',
    details:
      'Aplicação desenvolvida para estudo de integração com IA e publicada no ar para demonstração. Une frontend React 18 + Vite e API Express com `@google/generative-ai` para análise por competências.',
    highlights: [
      'Publicado no ar para estudos com frontend e backend abertos no GitHub',
      'Integração REST em TypeScript/Express com a API oficial do Google Gemini',
      'Frontend leve construído em React e Vite para leitura e envio do texto',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Node.js', 'Express', 'Gemini AI'],
    previewImage: '/projects/corrige-live.jpg',
    repoUrl: 'https://github.com/pedro-jp/corrige_ai_front',
    liveUrl: 'https://corrige-ai-seven.vercel.app',
  },
  {
    id: 'helo-realtor',
    name: 'Helo Realtor',
    category: 'fullstack',
    statusKind: 'offline_built',
    statusLabel: 'Desenvolvido · Fora do ar',
    period: '2025',
    summary:
      'Plataforma imobiliária multi-serviço já desenvolvida (Next.js, Node/Express, Prisma e Expo) — atualmente fora do ar.',
    details:
      'Sistema completo já desenvolvido e com código-fonte público no GitHub, mas cujo ambiente online se encontra atualmente fora do ar. Reúne API TypeScript (Express + Prisma + Swagger + Docker), frentes Next.js e app mobile em React Native / Expo.',
    highlights: [
      'Código concluído e público no GitHub (deploy externo atualmente inativo)',
      'Arquitetura multi-serviço com backend/, portais Next.js e app mobile Expo',
      'Containerização com Docker Compose e proxy reverso Nginx',
    ],
    stack: ['Next.js', 'TypeScript', 'Node.js', 'Express', 'Prisma ORM', 'React Native', 'Docker', 'Stripe'],
    repoUrl: 'https://github.com/pedro-jp/helo-realtor',
  },
  {
    id: 'sistema-eventos-ingressos',
    name: 'Sistema de Eventos e Ingressos',
    category: 'fullstack',
    statusKind: 'offline_built',
    statusLabel: 'Desenvolvido · Fora do ar',
    period: '2026',
    summary:
      'Sistema já desenvolvido em Java 21 + Spring Boot e Next.js para lotes e ingressos — atualmente fora do ar.',
    details:
      'Projeto já desenvolvido com backend em Java 21 / Spring Boot 3.5 / JPA / Docker e interface Next.js + TypeScript (Radix UI + TipTap), atualmente mantido em repositório privado e sem implantação pública no ar.',
    highlights: [
      'Projeto já construído e estruturado, sem deploy público ativo no momento',
      'Backend Spring Boot 3.5 (Java 21) com PostgreSQL e Docker Compose',
      'Frontend em Next.js + TypeScript com Radix UI e editor TipTap',
    ],
    stack: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Next.js', 'TypeScript', 'Docker'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'compasss',
    type: 'experiencia',
    organization: 'CompaSSS Automação',
    role: 'Técnico de Sistemas',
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
    role: 'Desenvolvedor ASP.NET (C#)',
    period: 'mai. 2024 – set. 2024',
    description:
      'Desenvolvimento em tempo integral de aplicações web em ASP.NET com C#, atuando na implementação de funcionalidades e integração de APIs em ambiente remoto.',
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
    period: '2025 – 2027 (em andamento)',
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
