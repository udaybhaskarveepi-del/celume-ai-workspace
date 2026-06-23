# Celume AI Workspace

A productivity-focused AI workspace interface — chat, prompt library, and usage analytics in one frontend-only React app. Built for the Celume AI React Intern project brief.

This is **not** a ChatGPT clone: AI responses are simulated/predefined (no backend, no real LLM calls), and the focus is on the productivity layer around the chat — categorized prompt templates, favorites, and an analytics dashboard.

## Tech stack

- React 19 + Vite
- React Router v6 (routing)
- Tailwind CSS v4 (styling, dark/light theme via class strategy)
- Framer Motion (animation)
- Recharts (analytics charts)
- lucide-react (icons)
- Browser `localStorage` (persistence — no backend)

## Getting started

```bash
npm install
npm run dev       # start dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build
npm run lint      # eslint
```

## Features

- **Chat** — sidebar with recent chats, search, category filters, pin/delete/export/rename; main chat window with simulated typing delay, predefined Q&A per category, timestamps, scrollable history, and conversation switching.
- **Prompt Library** — categorized prompt templates (Marketing/Sales/HR/Coding/Business/General), favorites, create/edit/delete custom templates, "Use prompt" launches straight into a new chat.
- **Analytics Dashboard** — total chats/messages, saved prompts, favorites, weekly activity chart, category usage breakdown, most-used prompts — all computed live from the user's own data.
- **Settings** — theme (light/dark), notification toggle, danger-zone bulk chat clear.
- **Profile** — editable name/email/avatar color, persisted locally.
- **Notifications** — in-app notification center for actions like exports and profile updates.
- **Export** — download any chat as `.txt` or `.json`.
- Fully responsive (mobile drawer navigation), dark/light mode, animated transitions throughout.

See [`BUILD_NOTES.md`](BUILD_NOTES.md) for the architecture writeup and how the project was put together.
