# Sistema Acolher — Case Study

![Placeholder GIF do fluxo](docs/screenshots/hero.gif)

## Descrição

Case study de plataforma web com **autenticação**, **notificações**, **dashboard**
e processamento **assíncrono** (Celery + Redis). Repositório apenas documental —
sem código proprietário.

## Problema

Operações internas geram picos de trabalho (e-mails, alertas, relatórios) que não
podem bloquear o request HTTP. Usuários precisam de feedback confiável e painéis
com métricas atualizadas.

## Solução

Backend Django com filas Celery, cache Redis, autenticação por sessão/token e
dashboards agregados — jobs pesados fora do ciclo de request/response.

## Tecnologias

- Django
- Celery
- Redis (broker + cache)
- PostgreSQL
- Dashboard / agregações
- Notificações assíncronas

## Funcionalidades (visão)

- Autenticação e controle de acesso
- Notificações e tarefas em background
- Cache de consultas quentes
- Dashboard operacional
- Filas monitoráveis

## Arquitetura

Detalhes em [docs/architecture.md](docs/architecture.md).

```mermaid
flowchart TB
  User[Browser]
  App[Django]
  Redis[(Redis)]
  Worker[Celery_Worker]
  DB[(PostgreSQL)]
  User --> App
  App --> DB
  App --> Redis
  App -->|enqueue| Redis
  Worker --> Redis
  Worker --> DB
```

## Desafios

- Garantir idempotência e retries em tasks de notificação.
- Cache sem servir dados pessoais indevidamente.
- Observabilidade de filas (falhas silenciosas vs. alertas).
- Performance do dashboard sob agregações grandes.

## Aprendizados

- Tudo que passa de ~200–300ms ou I/O externo deve sair do request.
- Redis bem particionado (cache vs. broker) evita surpresas.
- Dashboards precisam de queries agregadas no banco, não loops em Python.

## Screenshots / GIFs

1. Login
2. Dashboard
3. Disparo de notificação / status da fila
4. Tela operacional principal

Arquivos em `docs/screenshots/` (anonimizados).

## Roadmap (pessoal)

- [ ] GIF login → dashboard → ação assíncrona
- [ ] Métricas before/after de cache
- [ ] Diagrama de falha/retry de uma task crítica

## Licença

Documentação para portfólio — sem código da empresa.
