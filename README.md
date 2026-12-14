# MuiStream · Movie rental and discovery

[Backend repository](https://github.com/Melanie-Goodluck/muistream-backend) · [Open MuiStream](https://movie-stream-frontend.vercel.app) · [Explore the pages](src/pages) · [View the state stores](src/store)

MuiStream helps viewers find movies and TV shows, revisit past searches and manage movie rentals. The React app brings the catalogue, account settings and payment screens together, with a separate interface for administrators.

## Try the app

1. Open [MuiStream](https://movie-stream-frontend.vercel.app) and sign up or log in. Complete email verification if prompted.
2. Search for a movie or TV show by title and open a result.
3. Go to your search history to revisit the title. You can explore discovery and account features without completing a payment.

## How requests reach the API

The browser makes requests under `/api`. In development, [Vite](vite.config.js) forwards them to the local API configured in `VITE_BACKEND_URL`. In production, [Vercel](vercel.json) routes the same paths to the Express service on Render. This lets the client use the same relative URLs in both environments.

Profile and admin screens share a [Cloudinary upload helper](src/utils/cloudinary.js). It uses a cloud name and upload preset. The frontend does not need a Cloudinary API secret.

## Code guide

| Area | Where to start |
| --- | --- |
| Sign-up, login and email verification | [Sign-up](src/pages/SignUpPage.jsx), [login](src/pages/LoginPage.jsx), [verification](src/pages/EmailVerificationPage.jsx) |
| Discovery and viewing | [Search](src/pages/SearchPage.jsx), [search history](src/pages/SearchHistoryPage.jsx), [watch page](src/pages/WatchPage.jsx) |
| Customer and admin workflows | [Profile](src/pages/profile), [payments](src/pages/payment), [admin](src/pages/admin/AdminPage.jsx) |
| Shared interface and state | [Components](src/components), [hooks](src/hooks), [Zustand stores](src/store) |

The UI uses React 18, React Router, Tailwind CSS and Radix UI. Axios handles HTTP requests, and Vite builds the production assets.

## Run locally

Use Node.js 20 or newer, npm and a running MuiStream backend. From the frontend repository root, run in PowerShell:

```powershell
npm ci
Copy-Item .env.example .env
```

For a new local setup, edit `.env`:

| Variable | Value |
| --- | --- |
| `VITE_BACKEND_URL` | Backend origin, e.g. `http://localhost:4000` if the API runs on port 4000. Omit the trailing `/api`. |
| `VITE_CLOUDINARY_CLOUD_NAME` | Cloud name for image uploads |
| `VITE_CLOUDINARY_UPLOAD_PRESET` | Upload preset configured for browser uploads |

Use only browser-visible configuration in this file. Start the app with `npm run dev` and open the URL Vite prints. Set the backend's `FRONTEND_URL` to that same origin.

## Build and check

- `npm run lint` checks the source with ESLint.
- `npm run build` writes production files to `build/`.
- `npm run preview` serves the generated frontend locally. Test API integration with the development server or the deployed site.

The generated build is excluded from Git. The source assets live in [public](public) and [src/assets](src/assets).
