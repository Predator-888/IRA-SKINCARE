# Phase 4 Persisting Issue: Sanity CMS & React Version Mismatch

## Context
We are trying to integrate Sanity CMS into our Next.js 14 project for Phase 4 (Blogging feature).
The project currently uses **Next.js 14.2.35** with **React 18** and **React DOM 18**.

## The Issue
When running `npm run build` or `npm run dev`, we are encountering a Webpack module resolution error related to `@portabletext/editor` and React's `compiler-runtime`.

### Error Output
```text
Failed to compile.

./node_modules/@portabletext/editor/lib/index.js
Module not found: Package path ./compiler-runtime is not exported from package C:\Users\Dell\Desktop\IRA-SKINCARE\node_modules\react (see exports field in C:\Users\Dell\Desktop\IRA-SKINCARE\node_modules\react\package.json)

https://nextjs.org/docs/messages/module-not-found

Import trace for requested module:
./node_modules/sanity/lib/index.js
./sanity.config.ts
./src/app/studio/[[...index]]/page.tsx

./node_modules/@portabletext/editor/lib/plugins/index.js
Module not found: Package path ./compiler-runtime is not exported from package C:\Users\Dell\Desktop\IRA-SKINCARE\node_modules\react (see exports field in C:\Users\Dell\Desktop\IRA-SKINCARE\node_modules\react\package.json)
```

## Root Cause
The latest versions of Sanity dependencies (like `@portabletext/react` and `sanity` v3.x/v4.x) seem to implicitly expect or rely on **React 19** features (specifically the new `compiler-runtime` export). Because Next.js 14 requires React 18, the build crashes when it tries to import `react/compiler-runtime`, which doesn't exist in React 18.

## Attempted Resolutions
We tried to downgrade the dependencies to versions that are compatible with React 18 using `--legacy-peer-deps`:
```json
"dependencies": {
  "next-sanity": "^9.12.3",
  "sanity": "^3.99.0",
  "styled-components": "^6.4.1",
  "@sanity/image-url": "^1.2.0",
  "@portabletext/react": "^3.2.4"
}
```
However, the issue still persists, indicating that either `sanity@3.99.0` or a deeply nested transitive dependency like `@portabletext/editor` is still fetching a version that requires React 19. 

## Goal
We need a set of known-compatible dependency versions (for `sanity`, `next-sanity`, `@portabletext/react`, etc.) or an override/resolution configuration in `package.json` that will allow Sanity Studio to embed successfully within a Next.js 14 (React 18) application without triggering the `compiler-runtime` module error.
