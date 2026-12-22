# NoteHub (advanced routing)

A notes manager built with Next.js (App Router) and TypeScript. This version
adds tag filtering with parallel routes, a note preview in a modal window with
intercepting routes, and a custom 404 page.

## Features

- `/notes/filter/all` and `/notes/filter/[tag]`: notes list with a sidebar to
  switch between tags (only the notes area changes), debounced search,
  pagination (12 per page), create and delete notes
- `/notes/[id]`: note details page
- Clicking "View details" in the list opens the note in a modal window
  (intercepting route `@modal/(.)notes/[id]`); opening the same URL directly or
  refreshing the page shows the full details page
- Custom 404 page
- Server-side prefetching with `HydrationBoundary` and client-side caching with
  TanStack Query

## Route structure

- `app/@modal/default.tsx` and `app/@modal/(.)notes/[id]/page.tsx`: modal slot
  and the intercepted note preview
- `app/notes/filter/layout.tsx`: renders the `sidebar` and `children` slots
- `app/notes/filter/@sidebar/default.tsx`: sidebar with the tag links
- `app/notes/filter/[...slug]/page.tsx`: notes list for a tag (`all` does not
  send a tag to the API)
- `app/notes/[id]/page.tsx`: full note details page
- `app/not-found.tsx`: 404 page

## Tech stack

Next.js, React, TypeScript, TanStack Query, Axios, Formik, Yup, react-paginate,
use-debounce, CSS Modules, Prettier.

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env.local` file based on `.env.example` and put your NoteHub token
   in it:

   ```bash
   NEXT_PUBLIC_NOTEHUB_TOKEN=your_token_here
   ```

3. Start the dev server:

   ```bash
   npm run dev
   ```

## Scripts

- `npm run dev` - start the development server
- `npm run build` - create a production build
- `npm run start` - run the production build
- `npm run lint` - run ESLint
- `npm run format` - format the code with Prettier
- `npm run format:check` - check formatting without changing files

## API

The app talks to `https://notehub-public.goit.study/api` and sends the token
from `NEXT_PUBLIC_NOTEHUB_TOKEN` in the `Authorization: Bearer` header. API
functions live in `lib/api/` and are exposed through `lib/api.ts`.
