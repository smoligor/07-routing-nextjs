# NoteHub (Next.js)

A notes manager built with Next.js (App Router) and TypeScript. It is the
Next.js version of the NoteHub app: notes are loaded on the server, hydrated on
the client and managed with TanStack Query.

## Features

- Home page with a short description of the app
- `/notes`: paginated list (12 per page), debounced search, create a note in a
  modal window, delete a note
- `/notes/[id]`: note details page, prefetched on the server
- Server-side prefetching with `HydrationBoundary` and client-side caching
  with TanStack Query
- Route level `loading.tsx` and `error.tsx` files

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
from `NEXT_PUBLIC_NOTEHUB_TOKEN` in the `Authorization: Bearer` header.
