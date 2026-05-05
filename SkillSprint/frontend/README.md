# SkillSprint Frontend

React + Vite client for SkillSprint. This app provides authentication, dashboard flows, mock tests/interviews, coding progress views, and admin diagnostics.

## Tech Stack
- React 19
- React Router 7
- Vite 7
- Tailwind CSS 4
- Axios
- Vitest + Testing Library
- Playwright

## Prerequisites
- Node.js `>=18.18.0`
- npm
- Backend API running (default `http://localhost:5000`)

## Local Setup
1. Install dependencies:
```bash
npm install
```
2. Create a local env file at `frontend/.env.local`:
```bash
VITE_API_URL=http://localhost:5000
```
3. Start development server:
```bash
npm run dev
```

## Available Scripts
- `npm run dev`: start Vite dev server
- `npm run build`: production build
- `npm run preview`: preview production build
- `npm run lint`: run ESLint
- `npm test`: run unit tests
- `npm run test:coverage`: run unit tests with coverage output
- `npm run e2e:seed-user`: seed backend e2e account
- `npm run e2e`: seed user, then run Playwright tests

## Test and Coverage
Run unit tests:
```bash
npm test
```

Run unit tests with coverage:
```bash
npm run test:coverage
```

Coverage artifacts are written to `frontend/coverage/` (text, HTML, and lcov reporters).

## E2E Configuration
Playwright tests use these environment variables:
- `E2E_FRONTEND_URL` (default `http://localhost:5173`)
- `E2E_BACKEND_URL` (default `http://localhost:5000`)
- `E2E_EMAIL`
- `E2E_PASSWORD`

You can define them in a local e2e env file consumed by your test setup.

## Notes
- API base URL is read from `VITE_API_URL` in `src/api/axios.js`.
- Keep large static datasets under `src/data/` out of test coverage to keep coverage signal focused on app logic.
