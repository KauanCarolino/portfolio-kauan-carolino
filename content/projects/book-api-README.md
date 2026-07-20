# Book API

![Swagger / OpenAPI placeholder](docs/screenshots/hero.gif)

## Descrição

API pública de referência para demonstrar **boas práticas** com Django REST
Framework: autenticação JWT, documentação OpenAPI (Swagger), Docker, testes e CI.

> Status: esqueleto de portfólio — implementação completa no roadmap.

## Tecnologias

- Django · DRF · SimpleJWT
- drf-spectacular (Swagger/OpenAPI)
- PostgreSQL
- Docker · Docker Compose
- pytest · GitHub Actions

## Funcionalidades (alvo)

- CRUD de livros (título, autor, ISBN, ano)
- Registro / login JWT (access + refresh)
- Paginação, filtros e busca `?q=`
- Schema OpenAPI em `/api/docs/`
- Healthcheck

## Arquitetura

```mermaid
flowchart TB
  Client[HTTP_Client]
  Nginx[Nginx_opcional]
  API[Django_DRF]
  DB[(PostgreSQL)]
  Client --> Nginx --> API --> DB
```

## Instalação (esqueleto)

```bash
# Quando o código existir:
docker compose up --build
# ou
cd backend && pip install -r requirements.txt && python manage.py runserver
```

## Screenshots / GIFs

1. Swagger UI  
2. Login JWT  
3. Listagem paginada  
4. Pipeline CI verde  

## API

| Método | Endpoint | Auth |
|--------|----------|------|
| POST | `/api/v1/auth/token/` | — |
| GET | `/api/v1/books/` | JWT |
| POST | `/api/v1/books/` | JWT |
| GET | `/api/docs/` | — |

## Deploy

Docker em VPS ou Render/Fly — CI faz build + pytest.

## Roadmap

- [x] README + estrutura de portfólio
- [ ] Scaffold Django + apps
- [ ] Testes e CI
- [ ] Deploy público

## Licença

MIT
