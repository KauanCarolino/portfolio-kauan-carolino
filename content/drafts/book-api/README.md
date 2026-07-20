# Book API — esqueleto

Pasta de rascunho para o repo `book-api`. Copiar para um repositório GitHub dedicado.

```
book-api/
├── README.md                 ← usar content/projects/book-api-README.md
├── .github/workflows/ci.yml  ← stub abaixo
├── docker-compose.yml        ← TODO
└── backend/                  ← TODO Django project
```

## CI stub (`.github/workflows/ci.yml`)

```yaml
name: CI
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - name: Placeholder
        run: echo "Add pytest when backend exists"
```

Implementação completa da API **não bloqueia** o portfólio — ver roadmap do site.
