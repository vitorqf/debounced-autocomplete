# Debounced Autocomplete

A React autocomplete component that searches GitHub users, debouncing user input and canceling stale in-flight requests so only the latest keystroke's response ever reaches the UI.

## Tech Stack

- React 19 + TypeScript
- Vite
- TanStack Query (React Query)
- Axios
- Tailwind CSS 4
- ESLint

## Features

- Debounced input (300ms) to reduce request spam against the GitHub Search API (`GET /search/users`).
- Loading and empty states in the results dropdown.
- Request cancellation via `AbortSignal`, forwarded from TanStack Query's `queryFn` into Axios, so outdated requests are aborted when a newer one supersedes it.

## Getting Started

```bash
npm install
npm run dev      # start Vite dev server
npm run build     # type-check and build for production
npm run lint      # run ESLint
npm run preview   # preview the production build
```

## Notes

Race-condition handling relies on TanStack Query's per-request `signal`, forwarded to Axios in `src/services/users/get-users.ts`:

```ts
queryFn: ({ signal }) =>
  api.get<ListUsers>(`/search/users?per_page=5&page=1&q=${search}`, {
    signal,
  });
```

When the input changes and a new query supersedes the previous one, React Query aborts the old request through this signal, so an older, slower response can never overwrite a fresher one.

To verify manually: open DevTools → Network, enable "Preserve log", throttle to Slow 3G, and type quickly (e.g. `a`, `ab`, `abc`). Earlier `/search/users` requests should show as `canceled`.
