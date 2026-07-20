# Auralux — Sistema Inteligente de Gestão de Iluminação Pública

![GIF placeholder: login → mapa → dashboard](docs/screenshots/hero.gif)

## Descrição

Plataforma Django para gestão operacional, técnica e estratégica do parque de
iluminação pública municipal. Stack híbrida **HTMX + DRF** para web interna e API
pronta para app mobile de campo.

## Tecnologias

- Python 3.12+ · Django 5 · Django REST Framework · SimpleJWT
- PostgreSQL 14+ · PostGIS · GeoDjango
- HTMX · Tailwind CSS · Leaflet.js
- Redis (cache de tiles do mapa) · Celery (roadmap)
- pytest · factory_boy · Ruff

## Funcionalidades

- Mapa operacional com clusterização e filtros por município
- Cadastro de postes, luminárias e relés (inventário georreferenciado)
- Ordens de serviço com SLA e chamados (call center)
- Dashboard de KPIs (SLA, alertas críticos, consumo energético)
- Autenticação e papéis: ADMIN, GESTOR, AGENTE, ATENDENTE
- API REST versionada em `/api/v1/`

## Arquitetura

```mermaid
flowchart TB
  Browser[HTMX_Leaflet_Tailwind]
  Django[Django_WSGI]
  DRF[DRF_api_v1]
  Redis[(Redis_cache)]
  DB[(PostgreSQL_PostGIS)]
  Browser --> Django
  Browser --> DRF
  Django --> DB
  DRF --> DB
  DRF --> Redis
```

## Problema resolvido (destaque)

> Reduzi a latência do endpoint do mapa de ~15s para **menos de 2s** com
> otimização de consultas, índices compostos e cache Redis (cache-aside +
> invalidação por signals).

## Instalação

Ver documentação completa do projeto (`docs/development/setup.md`). Resumo:

```bash
cd backend
python3.12 - m venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# PostGIS + migrate + seed_data
python manage.py runserver
```

## Screenshots / GIFs

1. Login  
2. Dashboard  
3. Inventário de postes  
4. Mapa operacional  
5. Chamado / OS  

## API

| Prefixo | Domínio |
|---------|---------|
| `/api/v1/ativos/light-poles/` | Postes |
| `/api/v1/work-orders/` | Ordens de serviço |
| `/api/v1/tickets/` | Chamados |
| `/api/v1/auth/` | JWT |

## Deploy

Nginx + WSGI em produção; Docker previsto em fase posterior do roadmap do produto.

## Roadmap

- [ ] App mobile de campo (React + TS consumindo DRF)
- [ ] Celery Beat para limpeza LGPD
- [ ] GIFs de demo no README

## Licença

Proprietária / a definir — ajuste conforme o repositório público.
