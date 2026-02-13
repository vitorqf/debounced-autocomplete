# Abortable GitHub Autocomplete Challenge

Autocomplete search challenge built with React, TypeScript, TanStack Query, and Axios.

## Premise

- Autocomplete search: fetch/filter listings by prefix.
- Keyboard navigation support for results.
- Handle loading and empty states.
- Prevent race conditions when multiple requests are in flight.
- Cancel outdated requests so only the latest input wins.

## Project Goal

Build a responsive user search experience against the GitHub Search API where fast typing does not produce stale UI results.

## Current Implementation

- Debounced input (`300ms`) to reduce request spam.
- User search endpoint: `GET /search/users`.
- Loading state in the dropdown.
- Empty state when no users are returned.
- Request cancellation using `AbortSignal` passed by TanStack Query into Axios.

Implementation references:

- `src/App.tsx`
- `src/services/users/get-users.ts`

## How outdated requests are canceled

`useQuery` provides a `signal` for each request lifecycle.  
The query function forwards this signal to Axios:

```ts
queryFn: ({ signal }) =>
  api.get<ListUsers>(`/search/users?per_page=5&page=1&q=${search}`, {
    signal,
  });
```

When input changes and a new query supersedes the previous one, React Query aborts the old request through that signal. This prevents older responses from overwriting fresher results.

## Manual test for abort behavior

1. Start the app: `npm run dev`.
2. Open browser DevTools -> `Network`.
3. Enable `Preserve log` and set throttling to `Slow 3G`.
4. Type quickly in sequence (for example: `a`, `ab`, `abc`) with short pauses over `300ms`.
5. Confirm earlier `/search/users` requests become `canceled` and only the latest one completes.

Optional debug snippet for `src/services/users/get-users.ts`:

```ts
queryFn: ({ signal }) => {
  signal.addEventListener("abort", () => {
    console.log("Request aborted:", search);
  });

  return api.get<ListUsers>(`/search/users?per_page=5&page=1&q=${search}`, {
    signal,
  });
};
```

## Run locally

```bash
npm install
npm run dev
```

## Challenge discussion prompts

- How should keyboard navigation work (`ArrowUp`, `ArrowDown`, `Enter`, `Escape`)?
- Should results be cached per prefix and for how long?
- How should API errors be shown in the dropdown?
