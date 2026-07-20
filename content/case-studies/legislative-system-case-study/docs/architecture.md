# Arquitetura — Sistema Legislativo (Case Study)

Visão de alto nível, sem detalhes proprietários.

## Camadas

| Camada | Responsabilidade |
|--------|------------------|
| Apresentação | Interface web administrativa |
| Aplicação | Django — regras de negócio e auth |
| Integração | Endpoints REST para sistemas externos |
| Dados | PostgreSQL |
| Infra | Linux + Apache (WSGI) |

## Fluxo de request

```mermaid
sequenceDiagram
  participant U as Usuario
  participant A as Apache
  participant D as Django
  participant DB as PostgreSQL
  U->>A: HTTPS
  A->>D: WSGI
  D->>DB: ORM_SQL
  DB-->>D: rows
  D-->>U: HTML_ou_JSON
```

## Decisões relevantes

1. **Monólito Django modular** — apps por domínio, evolução incremental.
2. **Deploy clássico (WSGI)** — alinhado à infraestrutura existente do órgão.
3. **API REST** — desacoplar consumidores internos/externos da UI.

## O que não documentamos aqui

Credenciais, IPs, dumps de banco, código-fonte e dados de cidadãos/processos reais.
