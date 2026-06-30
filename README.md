# Online Quiz Frontend

This is a React + Vite frontend for an Online Quiz Application.

Tech: React, React Router v6, Axios, Tailwind CSS, React Toastify.

## Setup

1. Install dependencies

```bash
npm install
```

2. Start dev server

```bash
npm run dev
```

## Deployment to GitHub Pages

1. Push this repository to GitHub.
2. In the repository settings, enable GitHub Pages and choose the GitHub Actions source.
3. The workflow in [.github/workflows/deploy.yml](.github/workflows/deploy.yml) will build and publish the app automatically on every push to the main branch.

## Notes

- API base URL defaults to `http://localhost:8080/api`, but you can override it in production with the `VITE_API_BASE_URL` environment variable (see `src/services/api.js`).
- JWT is stored in `localStorage` under `token` and user info under `user`.
- Protected routes redirect to `/login` if unauthenticated.
