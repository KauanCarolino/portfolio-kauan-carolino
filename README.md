# Portfólio — Kauan Carolino

Site estático (Vite + React + TypeScript + Tailwind) publicado via **GitHub Pages**.

**URL:** https://kauancarolino.github.io/portfolio-kauan-carolino/

## Desenvolvimento

### Windows (PowerShell) — ExecutionPolicy

Se `npm run dev` falhar com `npm.ps1` não assinado:

```powershell
npm.cmd run dev
# ou
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

```bash
npm install
npm run dev
npm run build
```

## Conteúdo reutilizável

| Pasta | Uso |
|-------|-----|
| `src/content/` | Dados do site (projetos, experiência) |
| `content/github-profile-README.md` | Colar no repo `KauanCarolino/KauanCarolino` |
| `content/readme-template.md` | Padrão de README dos projetos |
| `content/case-studies/` | Drafts para criar repos case study |
| `content/projects/` | Drafts de README (Auralux, Êxodo ID, Book API) |
| `content/GITHUB-HYGIENE.md` | Checklist de pins/arquivar |

## Deploy

Push em `main`/`master` dispara [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml).

No GitHub: **Settings → Pages → Source = GitHub Actions**.

## Licença

MIT
