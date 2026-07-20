# Sistema Legislativo — Case Study

![Placeholder GIF do fluxo](docs/screenshots/hero.gif)

## Descrição

Case study de um **sistema legislativo / governamental** utilizado em ambiente real.
Este repositório documenta problema, solução, arquitetura e aprendizados — **sem código proprietário**.

## Problema

Câmaras e órgãos públicos precisam de sistemas estáveis para tramitação, consulta e
transparência de informações. O desafio não é só “fazer CRUD”: é operar sob
requisitos de disponibilidade, auditoria, integrações e deploy em infraestrutura
controlada (Linux).

## Solução

Plataforma web com backend robusto, API para integrações e interface administrativa
para operadores internos — evoluída de forma incremental em produção, com foco em
confiabilidade e manutenibilidade.

## Tecnologias

- Python / Django
- PostgreSQL
- APIs REST
- Deploy Linux (Apache + mod_wsgi / WSGI)
- Práticas de performance e troubleshooting em servidor

## Funcionalidades (visão)

- Fluxos de tramitação e consulta operacional
- Controles de acesso por perfil
- Integrações via API
- Operação contínua em produção (não apenas demo)

## Arquitetura

Detalhes em [docs/architecture.md](docs/architecture.md).

```mermaid
flowchart TB
  Browser[Browser_Admin]
  Apache[Apache_mod_wsgi]
  Django[Django_App]
  DB[(PostgreSQL)]
  API[REST_Integrations]
  Browser --> Apache --> Django
  Django --> DB
  API --> Django
```

## Desafios

- Deploy e diagnóstico em servidor Linux (permissões, WSGI, static files, logs).
- Evolução de schema e features sem interromper operação.
- Equilíbrio entre transparência de dados públicos e restrições de segurança.
- Performance de listagens e consultas frequentes sob carga real.

## Aprendizados

- Sistemas governamentais valorizam estabilidade e rastreabilidade acima de “features novas”.
- Documentar arquitetura e runbooks reduz tempo de incidentes.
- Otimização de ORM/SQL e índices importa tanto quanto a UI.

## Screenshots / GIFs

Coloque capturas **anonimizadas** em `docs/screenshots/`:

1. Login → painel
2. Fluxo principal de tramitação
3. Consulta / relatório

## Roadmap (pessoal)

- [ ] GIF completo do fluxo (30s)
- [ ] Diagrama de sequência de um caso crítico
- [ ] Comparativo before/after de uma otimização mensurável

## Licença

Documentação neste repositório: uso livre para portfólio (sem código da empresa).
