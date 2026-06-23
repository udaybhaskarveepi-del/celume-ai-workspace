# Celume AI Workspace — Build Documentation

This document explains how the project was designed and built, for use in the final walkthrough/demo. It maps each part of the implementation back to the original project brief.

## 1. Project Understanding

The brief asked for a **productivity-focused AI workspace**, explicitly *not* a basic chatbot clone. The differentiator is the productivity layer wrapped around the chat: categorized prompt templates, a favorites system, and an analytics dashboard — on top of a standard sidebar/chat UI.

Two requirements in the brief were not literally applicable and were substituted deliberately:

| Brief asked for | Why it doesn't apply directly | What was built instead |
|---|---|---|
| Database schema & relationships | Project is explicitly **frontend only**, no backend | A `localStorage` data model (documented below) plays the same role |
| API design / endpoints | No backend, AI responses are "simulated" per the brief | A service layer (`src/services/`) that mimics async API calls (`Promise` + delay), so a real backend could be swapped in later without touching components |

There's also no authentication/authorization system — the brief never asks for multi-user support, and there's no backend to authenticate against. "Profile" is a local, single-user identity stored in `localStorage`.

## 2. Architecture Decisions

- **React + Vite**, JavaScript (not TS) — matches the brief's "using react vite" instruction.
- **Tailwind CSS v4** for styling — listed as preferred in the brief. v4 uses CSS-first config (`@theme` in `index.css`) instead of `tailwind.config.js`.
- **State management: React Context + `useReducer`**, not a third-party store. The brief explicitly lists "React fundamentals" and "State management" under *Must Demonstrate*, so each domain (chat, prompts, theme, settings) gets its own context built on built-in hooks rather than reaching for Redux/Zustand.
- **React Router v6** for routing — also explicitly required. Routes mix static pages and one dynamic param (`/chat/:chatId`).
- **Framer Motion** for animation, **Recharts** for charts, **lucide-react** for icons — all from the brief's preferred/implied stack.
- **Service layer indirection** (`chatService`, `analyticsService`, `exportService`): components never touch `localStorage` or "AI" logic directly — they call a service function. This is the seam where a real backend would plug in later.

## 3. Module Breakdown

```
src/
  components/
    common/      Button, IconButton, Badge, Avatar, Modal, Input/Textarea, EmptyState
    layout/      AppLayout (responsive shell), Sidebar, MobileTopbar
    chat/        ChatWindow, MessageBubble, MessageContent, TypingIndicator,
                 MessageInput, ChatHeader, StarterPrompts, WelcomeScreen
    sidebar/     NavRail, NewChatButton, SearchBar, CategoryFilter, ChatList,
                 ChatListItem, SidebarFooter
    prompts/     PromptCard, FavoritesStrip, PromptFormModal
    dashboard/   StatCard, WeeklyActivityChart, CategoryUsageChart, PromptFrequencyChart
    settings/    NotificationBell
  context/       ChatContext, PromptContext, SettingsContext, ThemeContext
  data/          categories.js, predefinedResponses.js (hardcoded Q&A bank),
                 promptTemplates.js (seed templates), seedChats.js (seed history)
  services/      chatService.js, analyticsService.js, exportService.js
  hooks/         useLocalStorage, useDebounce
  pages/         ChatPage, PromptsPage, DashboardPage, SettingsPage, ProfilePage
  router/        AppRouter.jsx
  utils/         id.js, formatDate.js
```

Each context owns one slice of state and exposes a `useX()` hook (`useChat`, `usePrompts`, `useSettings`, `useTheme`). Pages and components only ever talk to contexts/services — never to `localStorage` directly.

## 4. Data Model (replaces a DB schema)

Persisted in `localStorage` under namespaced keys (`celume.chats`, `celume.prompts`, `celume.settings`, `celume.profile`, `celume.theme`):

```
Chat      { id, title, category, pinned, createdAt, updatedAt, messages: Message[] }
Message   { id, role: 'user' | 'ai', content, timestamp }
Prompt    { id, title, category, content, isFavorite, usageCount }
Category  { id, name, icon, color }                      // static, not persisted
Settings  { notificationsEnabled, fontSize }
Profile   { name, email, avatarColor }
```

Analytics (total chats, category usage, prompt frequency, weekly activity) are **derived on the fly** from `Chat`/`Prompt` data in `analyticsService.js` — nothing extra is stored for them.

## 5. How Each Required Feature Was Implemented

**Main layout** — `AppLayout` renders a persistent `Sidebar` on desktop and a slide-in drawer (Framer Motion) on mobile, with `<Outlet />` for the active page.

**Chat system** — `ChatContext` holds chats in a reducer; `sendMessage()` appends the user message immediately, flips a `typingChatId` flag (drives the typing-dot animation), then calls `chatService.requestAiReply()`, which waits ~0.7–1.6s and returns a predefined answer from `data/predefinedResponses.js` (keyed by category, with a generic fallback for anything not in the bank). Messages carry real timestamps; the message list auto-scrolls; switching chats is just a route change (`/chat/:chatId`).

**Sidebar features** — `NewChatButton`, `SearchBar`, `CategoryFilter`, and `ChatList` all read/write through `ChatContext`. Pinning, deleting, and renaming are handled inline on each `ChatListItem`.

**Prompt categories / saved prompts** — `PromptContext` persists a list of templates seeded in `data/promptTemplates.js`. `PromptsPage` filters by category, shows a horizontal favorites strip, and "Use prompt" creates a new chat in that category and sends the prompt content as the first message.

**Analytics dashboard** — `DashboardPage` pulls from `analyticsService.js` (`getTotalChats`, `getTotalMessages`, `getCategoryUsage`, `getPromptFrequency`, `getWeeklyActivity`) and renders them via `StatCard`s and three Recharts components (area, pie, bar).

**Settings / theme / notifications** — `ThemeContext` toggles a `dark` class on `<html>` (Tailwind's class-based dark mode) and persists the choice. `SettingsContext` also holds an in-memory notification queue (`pushNotification`), surfaced through `NotificationBell` in the sidebar header; notification toggling, theme, and a "danger zone" bulk chat-clear all live on `SettingsPage`.

**Profile** — `ProfilePage` edits name/email/avatar color, persisted via `SettingsContext`.

**Export chats** — `exportService.js` builds a `Blob` and triggers a download as `.txt` or `.json` from the chat header.

## 6. Notable Implementation Detail: the "use prompt" race condition

Early on, clicking **Use prompt** created a new chat and immediately tried to send the first message — but the message silently never appeared. The cause: `sendMessage()` looked up the chat's category from `state.chats` inside the `ChatProvider` closure, and that closure was still the *previous* render's state — the just-created chat wasn't in it yet (classic stale-closure issue with `useReducer`, since the create and the send happen synchronously in the same event handler, before React re-renders). Fix: `sendMessage(chatId, text, categoryOverride)` now accepts an explicit category for create-then-send flows, instead of always re-deriving it from the (possibly stale) state.

## 7. Responsiveness, Theming, Animation

Verified at desktop (1440px) and mobile (390px) breakpoints for every page. Dark mode is a single class toggle on `<html>` consumed via Tailwind's `dark:` variants everywhere, including inside Recharts components (grid/text colors are computed from the active theme). Animation is used purposefully, not decoratively: message entrance, typing dots, modal open/close, mobile drawer slide, and prompt-card layout transitions.

## 8. Build Quality

- `npm run lint` — zero errors/warnings.
- `npm run build` — production build succeeds; `Dashboard` (and its Recharts dependency) is route-split via `React.lazy` so the initial bundle doesn't pay for charts until the user visits `/dashboard`.
- Manually driven in a real (headless) browser for every page, both themes, and both breakpoints during development — not just type-checked.

## 9. Known Limitations / Explicit Scope Boundaries

- No backend — "AI" replies are simulated/predefined, as the brief specifies.
- No real authentication — single local profile, no roles/permissions.
- Data lives in one browser's `localStorage`; clearing site data resets the workspace.

## 10. Possible Next Steps

- Swap `chatService`/`analyticsService` for real API calls (the service-layer seam was built for this).
- Add a real test suite (Vitest + React Testing Library) — not in the brief's preferred stack, so skipped here.
- Persist notifications across reloads (currently in-memory per session).
