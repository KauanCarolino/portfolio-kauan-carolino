# Êxodo ID — Exportador de Listas do Instagram

![GIF placeholder: popup → export → CSV](docs/screenshots/hero.gif)

## Descrição

Extensão de navegador (Chrome / Edge / Brave) para exportar **seguidores** e
**seguindo** do Instagram para CSV (Excel). Todo o processamento ocorre
**localmente** — nenhum dado passa por servidores externos.

## Tecnologias

- JavaScript
- Chrome Extension Manifest V3
- Chrome APIs (tabs, storage, scripting)
- CSV UTF-8 com BOM
- Licenciamento Ed25519 (offline)
- Rate limiting configurável

## Funcionalidades

- Exportar lista de seguidores ou seguindo
- Extrair e-mail e telefone quando públicos (perfil comercial / bio)
- Rate limiting e backoff em desafios de segurança
- Modelo freemium com limites via `.env` / runtime-config
- Painel admin local para gerar links de ativação/renovação

## Arquitetura

```mermaid
flowchart LR
  IG[instagram.com_tab]
  Content[content.js]
  BG[background.js]
  Popup[popup]
  CSV[CSV_download]
  Popup --> BG --> Content --> IG
  Content --> CSV
```

## Instalação

1. `chrome://extensions` → Modo do desenvolvedor  
2. Carregar sem compactação → pasta da extensão  
3. Copie `.env.example` → `.env` e rode `node scripts/generate-runtime-config.mjs`

## Screenshots / GIFs

1. Ícone da extensão / popup  
2. Exportação em andamento  
3. CSV no Excel  
4. Opções de rate limit / licença  

## API

Não há backend próprio. Usa a sessão logada do Instagram no browser.

## Deploy

Chrome Web Store (produção) ou load unpacked (dev).

## Roadmap

- [ ] GIF completo do fluxo
- [ ] Página de onboarding polida
- [ ] README bilingue (PT/EN)

## Privacidade

Dados obtidos via API interna do Instagram no contexto da sessão do usuário;
processados só no navegador.

## Aviso legal

Ferramenta de terceiros, não afiliada ao Instagram, Inc. Use conforme os Termos de Uso.

## Licença

A definir no repositório do produto.
