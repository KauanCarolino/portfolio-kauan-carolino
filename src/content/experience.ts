export interface ExperienceItem {
  id: string
  title: string
  org: string
  period: string
  bullets: string[]
}

export const experience: ExperienceItem[] = [
  // {
  //   id: 'auralux-exp',
  //   title: 'Engenharia de software — GIS e operação',
  //   org: 'Auralux / iluminação pública',
  //   period: 'Projeto principal',
  //   bullets: [
  //     'GeoDjango + PostGIS para parque de ativos georreferenciados.',
  //     'Otimização de endpoint de mapa (queries, índices, Redis).',
  //     'API DRF, papéis (ADMIN/GESTOR/AGENTE/ATENDENTE) e conformidade LGPD.',
  //   ],
  // },
  {
    id: 'gov-exp',
    title: 'Sistemas governamentais em produção',
    org: 'Legislativo e Acolher',
    period: 'Experiência profissional',
    bullets: [
      'Manutenção e evolução de sistemas usados em ambiente real.',
      'Deploy e troubleshooting em Linux / Apache / mod_wsgi.',
      'Filas assíncronas (Celery/Redis), cache e integrações via API.',
    ],
  },
  {
    id: 'fullstack-exp',
    title: 'Full Stack — web e extensões',
    org: 'Projetos open source e ferramentas',
    period: 'Contínuo',
    bullets: [
      'React, TypeScript e Tailwind em interfaces web.',
      'Extensão Chrome Manifest V3 (Êxodo ID) com processamento local.',
      'Foco em performance, documentação e boas práticas de entrega.',
    ],
  },
]

export const skills = [
  'Python',
  'Django',
  'Django REST Framework',
  'PostgreSQL',
  'PostGIS',
  'React',
  'TypeScript',
  'Docker',
  'Celery',
  'Redis',
  'HTMX',
  'Tailwind CSS',
  'Nginx / Apache',
  'pytest',
] as const

export const contact = {
  github: 'https://github.com/KauanCarolino',
  linkedin: 'https://www.linkedin.com/in/kauan-carolino-8bb2b0194',
  githubLabel: 'github.com/KauanCarolino',
  linkedinLabel: 'LinkedIn',
} as const
