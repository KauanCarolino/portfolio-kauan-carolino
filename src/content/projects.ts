export interface Project {
  id: string
  name: string
  tagline: string
  stack: string[]
  impacts: string[]
  repoUrl: string
  demoUrl?: string
  featured: boolean
  kind: 'code' | 'case-study'
}

export const projects: Project[] = [
  // {
  //   id: 'auralux',
  //   name: 'Auralux',
  //   tagline:
  //     'Sistema inteligente para gestão operacional de iluminação pública municipal.',
  //   stack: [
  //     'Django 5',
  //     'DRF',
  //     'PostgreSQL + PostGIS',
  //     'HTMX',
  //     'Leaflet',
  //     'Redis',
  //     'Tailwind',
  //   ],
  //   impacts: [
  //     'Mapa operacional com clusterização e tiles cacheados (Redis) — latência de ~15s para <2s com queries otimizadas, índices compostos e cache-aside.',
  //     'API REST versionada (/api/v1) + JWT, inventário georreferenciado e dashboard de KPIs/SLA.',
  //     'Arquitetura híbrida HTMX + DRF, seed de 10k postes, testes pytest e classificação LGPD.',
  //   ],
  //   repoUrl: 'https://github.com/KauanCarolino',
  //   featured: true,
  //   kind: 'code',
  // },
  {
    id: 'legislative',
    name: 'Sistema Legislativo',
    tagline:
      'Case study de sistema governamental em produção — arquitetura e desafios, sem código proprietário.',
    stack: ['Django', 'PostgreSQL', 'APIs REST', 'Deploy Linux', 'Performance'],
    impacts: [
      'Modelagem de fluxos legislativos e transparência de dados públicos.',
      'Troubleshooting e deploy em ambiente real (Linux / Apache / WSGI).',
      'Evolução contínua sob restrições de segurança e compliance.',
    ],
    repoUrl:
      'https://github.com/KauanCarolino/legislative-system-case-study',
    featured: true,
    kind: 'case-study',
  },
  {
    id: 'acolher',
    name: 'Sistema Acolher',
    tagline:
      'Case study de plataforma com autenticação, notificações assíncronas e dashboards de operação.',
    stack: ['Django', 'Celery', 'Redis', 'Cache', 'Filas', 'Dashboard'],
    impacts: [
      'Filas Celery + Redis para notificações e jobs pesados fora do request HTTP.',
      'Cache e otimização de consultas em telas de alto tráfego.',
      'Autenticação e painéis operacionais para equipes internas.',
    ],
    repoUrl: 'https://github.com/KauanCarolino/acolher-system-case-study',
    featured: true,
    kind: 'case-study',
  },
  {
    id: 'exodo-id',
    name: 'Êxodo ID',
    tagline:
      'Extensão Chrome (Manifest V3) para exportar seguidores/seguindo do Instagram em CSV — 100% local.',
    stack: [
      'JavaScript',
      'Manifest V3',
      'Chrome APIs',
      'CSV',
      'Ed25519',
    ],
    impacts: [
      'Exportação local com rate limiting e backoff em desafios de segurança.',
      'Licenciamento freemium offline (assinatura Ed25519) sem servidor obrigatório.',
      'Privacidade: nenhum dado passa por servidores externos.',
    ],
    repoUrl: 'https://github.com/KauanCarolino',
    featured: true,
    kind: 'code',
  },
  {
    id: 'book-api',
    name: 'Book API',
    tagline:
      'API pública de referência: boas práticas DRF, Swagger, JWT, Docker, testes e CI.',
    stack: ['Django', 'DRF', 'JWT', 'Swagger', 'Docker', 'pytest', 'CI'],
    impacts: [
      'Contrato OpenAPI documentado e autenticação JWT.',
      'Containerização e pipeline de testes automatizados.',
      'Showcase de padrões prontos para produção.',
    ],
    repoUrl: 'https://github.com/KauanCarolino/book-api',
    featured: true,
    kind: 'code',
  },
]

export const otherProjects: { name: string; url: string; note: string }[] = [
  {
    name: 'calculadora-react',
    url: 'https://github.com/KauanCarolino/calculadora-react',
    note: 'React',
  },
  {
    name: 'TableAutomation',
    url: 'https://github.com/KauanCarolino/TableAutomation',
    note: 'Python',
  },
  {
    name: 'instituto-robotica-sustentavel',
    url: 'https://github.com/KauanCarolino/instituto-robotica-sustentavel',
    note: 'Front',
  },
  {
    name: 'django-projeto1',
    url: 'https://github.com/KauanCarolino/django-projeto1',
    note: 'Django',
  },
  {
    name: 'Pokedex-DIO',
    url: 'https://github.com/KauanCarolino/Pokedex-DIO',
    note: 'CSS',
  },
  {
    name: 'APS-MAP',
    url: 'https://github.com/KauanCarolino/APS-MAP',
    note: 'C#',
  },
]
