# FocusBreak

Aplicação Pomodoro SPA minimalista e moderna, construída com React + Vite + TypeScript + Tailwind CSS.

## Features

- **Timer configurável** — duração de foco, pausas curtas e longas, número de ciclos
- **Breaks opcionais** — desative os intervalos e vá direto de foco em foco
- **Clique no relógio** para iniciar, pausar e retomar
- **5 temas** — Dark, Light, Neon, Amber, Green
- **Sistema de som** — escolha o arquivo de áudio para notificação de fim de ciclo, com preview inline
- **Title da aba** atualiza em tempo real (`Foco: 24:59` / `Pausa: 04:59`)
- **100% responsivo** — drawer lateral no desktop, bottom sheet no mobile
- **Persistência** — configurações salvas automaticamente no localStorage

## Stack

| | |
|---|---|
| Framework | React 18 + Vite |
| Linguagem | TypeScript |
| Estilo | Tailwind CSS v4 |
| Estado | Zustand |
| Fonte | Nunito (Google Fonts) |

## Estrutura

```
src/
  assets/sounds/   # Arquivos .mp3 de notificação
  components/      # Componentes UI
  hooks/           # useTimer, useSound, useTheme
  store/           # timerStore, settingsStore (Zustand)
  styles/          # globals.css + themes.css (CSS custom properties)
  types/           # Interfaces TypeScript
  utils/           # formatTime, phaseUtils, soundFiles
```

## Comandos

```bash
npm install       # Instalar dependências
npm run dev       # Dev server em http://localhost:5173
npm run build     # Build de produção
npm run lint      # Lint
npx tsc --noEmit  # Typecheck
```

## Adicionando sons

Coloque arquivos `.mp3` em `src/assets/sounds/` e rode `npm run build`. Eles aparecem automaticamente no seletor de áudio nas configurações.

## Temas

| Tema | Background | Accent |
|---|---|---|
| Dark | `#0f0f0f` | `#6C63FF` |
| Light | `#f5f5f5` | `#FF6B6B` |
| Neon | `#0d001a` | `#B026FF` |
| Amber | `#1a0f00` | `#FF8C00` |
| Green | `#011a0e` | `#00e676` |
