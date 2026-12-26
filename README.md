# NexusAI Dashboard

A responsive AI-assisted campaign analytics workspace built with Next.js App Router, React, TypeScript and Tailwind CSS. The dataset is synthetic and in memory; totals are computed from campaign records. This is a demonstration, not a multi-tenant production service.

## Run locally
Install Node.js 22 and npm. In this folder run `npm install`. Copy `.env.example` to `.env.local` and set:
- `DEMO_PASSWORD`: a strong shared demo login password (not a personal password).
- `SESSION_SECRET`: a random secret of at least 32 characters (generate with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`).
- `GROQ_API_KEY`: your Groq API key for the assistant. Without it the assistant displays a configuration error.

Run `npm run dev` and open http://localhost:3000. Sign in with the configured demo password. Do not commit `.env.local`.

## Features and architecture
- Overview: computed revenue, orders, active campaigns and channel bars.
- Reports: client-side search, status filtering, sorting and pagination.
- AI assistant: server-side Groq chat completion streaming with input validation; demo campaign context is supplied to the model. AI answers may be inaccurate; verify against reports. No chat history is stored.
- `app/(workspace)` contains protected pages and shared layout; `app/api` contains login, logout and chat endpoints. `components` holds reusable UI; `lib` holds data and session helpers. The chat endpoint independently checks the session.
- Shared password and signed, expiring HTTP-only session cookie are for a controlled demo only. No individual accounts, registration, persistent database, rate limiting or tenant isolation. Add a managed identity provider, abuse controls and tenant authorization before real use. The assistant requires network access and a valid provider key; provider limits apply.

## Checks
`npm test` runs Vitest unit and React Testing Library component tests. `npx playwright install chromium` then `npm run e2e` runs the login and navigation workflow using test-only credentials. Stop any existing dev server on port 3000 first. `npm run build` verifies the production build. CI runs these checks on pushes and pull requests. Record actual results after running; no test results are claimed in this package.

## Deployment
Push to GitHub (exclude `.env.local`), import the repository into Vercel as Next.js, and set the three environment variables in the project settings for Production. Deploy and test login, reports and AI chat on the HTTPS URL. Use a dedicated demo password and share it privately with the evaluator. The demo uses a shared password, not individual accounts. For a public deployment, add rate limiting and a managed authentication provider first. Redeploy after changing environment variables.

## Design system
Indigo primary (#5146d9), navy navigation (#17243b), light canvas (#f4f6fb), white panels, 16px panel radius, 8px control radius, system sans-serif typography, visible keyboard focus. Desktop sidebar collapses to a menu below 700px; tables scroll horizontally. Dark mode is a session-only UI preference. Pages: login, overview, analytics, reports and assistant. Use this section as equivalent design documentation; capture screenshots after running.

## AI-assisted development record
Initial scaffold and implementation were AI-assisted. Example prompt: “Build a responsive Next.js analytics dashboard with a streaming AI assistant and testable campaign filters.” Review the code yourself before submission; verify the data calculations, error paths, authentication and API behavior. Add your own actual prompts, changes, review notes and test evidence here. Do not claim checks you have not run.

## Demonstration checklist
Show login, KPI totals, channel bars, search/status/sort/pagination, AI response and sign-out. Explain synthetic data, shared demo authentication, provider dependency and limitations. Record a walkthrough and add its link before submitting.
