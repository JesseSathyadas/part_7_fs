# Full Stack Open Part 7

Course exercises are kept in the exact directory structure from the official
[fs-extension](https://github.com/fullstack-hy2020/fs-extension) repository.

- `routed-anecdotes/` and `routed-anecdotes-tests/`: custom hooks exercises
- `bloglist/`: combined React/Vite frontend and Express/MongoDB backend
- `bloglist-tests/`: official Part 7 Bloglist Playwright tests

## Bloglist development

From `bloglist/` run `npm install`, install dependencies in `client/` and
`server/`, then run `npm run dev`. Configure `bloglist/server/.env` using
`.env.example`.

For production run `npm run build && npm start` from `bloglist/`.
