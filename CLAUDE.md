# FocusBreak — Claude Context

## Projeto
Aplicação Pomodoro SPA minimalista. Sem histórico, sem tarefas — foco puro no timer.
Referências visuais: Dribbble pomodoro liquid glass / clean timer.

## Stack
- React 18 + Vite + TypeScript
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- Zustand (2 stores: `timerStore` + `settingsStore`)
- Google Fonts: Nunito

## Estrutura de pastas

```
src/
  types/index.ts          # Phase, Theme, TimerState, Settings, ThemeConfig
  styles/
    globals.css           # @import tailwindcss + CSS vars padrão + body base
    themes.css            # html.theme-dark/light/neon/amber — CSS custom properties
  store/
    timerStore.ts         # timeLeft, isRunning, isPaused, phase, cycleCount, phaseDuration
    settingsStore.ts      # durações, ciclos, tema, som — persiste em localStorage
  hooks/
    useTimer.ts           # único setInterval do app — gerencia transições de fase
    useSound.ts           # HTML5 Audio API wrapper
    useTheme.ts           # aplica classe theme-X no document.documentElement
  utils/
    formatTime.ts         # (seconds: number) => "MM:SS"
    phaseUtils.ts         # getNextPhase, getDurationForPhase, getPhaseLabel
    soundFiles.ts         # lista estática de filenames esperados em /public/sounds/
  components/
    Layout.tsx            # wrapper full-viewport com bg-bg transition
    TimerClock.tsx        # clock face clicável — click inicia ou pausa/retoma
    ProgressRing.tsx      # SVG arc animado via stroke-dashoffset
    TimerDisplay.tsx      # dígitos MM:SS em Nunito
    PausedOverlay.tsx     # "PAUSED" com glow do accent, condicional
    PhaseIndicator.tsx    # fase atual + dots de ciclo
    StopButton.tsx        # visível só durante sessão — reset com confirmação
    ConfirmDialog.tsx     # modal fixed com backdrop blur
    GearButton.tsx        # fixed top-right, abre o drawer
    SettingsDrawer.tsx    # slide da direita — contém SettingsForm, ThemeSelector, SoundSelector
    SettingsForm.tsx      # inputs +/- para focusDuration, shortBreak, longBreak, cycles
    ThemeSelector.tsx     # 4 swatches de cor
    SoundSelector.tsx     # dropdown de arquivos + toggle on/off
```

## Temas (CSS custom properties em html.theme-*)
| ID | bg | accent |
|---|---|---|
| dark | #0f0f0f | #6C63FF |
| light | #f5f5f5 | #FF6B6B |
| neon | #0d001a | #B026FF |
| amber | #1a0f00 | #FF8C00 |

Troca de tema = uma classe no `<html>` — zero re-renders React.  
Tokens Tailwind disponíveis: `bg-bg`, `bg-surface`, `text-accent`, `border-accent`, etc.

## Lógica do timer
- `useTimer` (montado em `App.tsx`) é o único dono do `setInterval`
- Fluxo: FOCUS → SHORT_BREAK → FOCUS → ... → (a cada N ciclos) LONG_BREAK → repete
- `cycleCount` incrementa quando uma fase FOCUS é concluída
- Long break quando `cycleCount % cyclesBeforeLong === 0 && cycleCount > 0`
- Transição de fase: toca som → delay 800ms (para mostrar 00:00) → `advancePhase()`
- Settings alteradas mid-session só aplicam no próximo `advancePhase()` ou após `reset()`

## Som
- Arquivos `.mp4` colocados em `public/sounds/` pelo usuário
- Lista de nomes esperados em `src/utils/soundFiles.ts` — adicionar entradas lá ao criar novos sons
- `useSound` preloada o áudio quando `selectedSound` muda no store

## Comandos
```bash
npm run dev      # dev server em http://localhost:5173
npm run build    # build de produção
npm run lint     # lint
npx tsc --noEmit # typecheck
```
