# AGENTS.md

## Project

EcoPrato is a Next.js web application focused on helping food establishments publish discounted daily surplus and register donations to local NGOs.

## Stack

- Next.js App Router
- Next.js Route Handlers for simple backend APIs
- TypeScript
- CSS Modules
- ESLint
- npm

## Scaffold Commands Used

- `npx create-next-app@latest ecoprato-next-temp --typescript --eslint --app --src-dir --no-tailwind --import-alias "@/*" --use-npm`
- The generated files were moved into the repository root while preserving this `AGENTS.md` file.

## Development Commands

- Install dependencies: `npm install`
- Start development server: `npm run dev`
- Run lint: `npm run lint`
- Build production version: `npm run build`

## Backend

- Simple API routes live under `src/app/api/`.
- Local development data is stored in `data/ecoprato-db.json`.
- The JSON file is used for prototype persistence only and is not a production database.
- Available APIs include auth, surplus items, reservations, donations, and history.

## Notes For Future Agents

- Keep the interface simple and direct for the establishment persona Francisco.
- Prioritize fast product registration, clear status feedback, quantity control, withdrawal deadlines, conservation details, and donation flow.
- Avoid adding backend or persistence unless explicitly requested.
