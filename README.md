# Incident Resolution Assist

A frontend prototype for an incident-response tool that gets a responder from "I know the app name" to "I'm reading the relevant playbook" in under 15 seconds — instead of the ~8 minutes it currently takes to find the right record in ServiceNow and download a PDF.

This is a **frontend/UX demo**: all application data (Payments Gateway, UPI Switch, Customer Portal, Internal Reporting Service) is mock data defined in `src/data/playbooks/`. There is no backend and no real ServiceNow integration — "Fetch from ServiceNow" and "Re-sync from ServiceNow" are simulated.

## What's in it

- **Search flow** — home screen with instant search-as-you-type, `Ctrl/Cmd+K` shortcut, recently-viewed list, and a "Create a playbook" call to action when nothing matches.
- **Playbook view** — sticky header + section navigation, incident classification matrix, a checkable first-15-minutes triage list, emergency/failover runbooks with one-click copy commands, diagnostic dashboard links, searchable SOP table, and collapsible architecture/ownership sections. Every field is tagged **Auto** (from ServiceNow) or **Manual** (entered by the app owner).
- **Create/Re-sync flow** — a guided, section-by-section form for app owners to create a new playbook or re-sync an existing one, with live progress tracking and validation for required fields.

## Tech stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) (build tool + dev server)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [react-router-dom v7](https://reactrouter.com/)
- No backend — state lives in React Context (`src/context/`) and is persisted to `sessionStorage` so a created/edited playbook survives a page refresh within the same browser session.

## Prerequisites

- [Node.js](https://nodejs.org/) 20 or later (includes `npm`). Check with:
  ```bash
  node -v
  npm -v
  ```

## Setup

```bash
# 1. Clone the repository
git clone https://github.com/utkarshgsuv/playbook.git
cd playbook

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

The app will be available at **http://localhost:5173**.

## Available scripts

| Command           | Description                                              |
|--------------------|-----------------------------------------------------------|
| `npm run dev`      | Start the local dev server with hot reload                |
| `npm run build`    | Type-check and build a production bundle into `dist/`     |
| `npm run preview`  | Serve the production build locally to sanity-check it     |
| `npm run lint`     | Run Oxlint over the codebase                               |

## Project structure

```
src/
  components/    Reusable UI components (badges, search, playbook sections, create-flow form)
  context/       React Context providers — playbook store, toasts, search focus
  data/          Mock playbook data (4 sample applications)
  lib/           Pure helper functions (search, validation, formatting, mock ServiceNow fetch/re-sync)
  pages/         Route-level pages — Home, Playbook view, Create/Edit playbook
  types/         Shared TypeScript types
```

## Notes for internal deployment

- No environment variables or API keys are required — everything runs client-side against mock data.
- To point this at a real ServiceNow backend, replace the functions in `src/lib/mockServiceNow.ts` and `src/lib/resync.ts` with real API calls, and swap the seed data in `src/data/playbooks/` for a fetch from your backend.
