# Turborepo Pipeline

## Features

- Turbo 1.x `pipeline.build.dependsOn: ["^build"]`.
- Cached task outputs under `dist/**`.
- Tokens package consumed via workspace link.

## Stack

- turbo 1.10.16

## Scripts

Run `npm install && npm run build` to exercise the pipeline.

## Project Structure

- `apps/` — workspace apps.
- `package.json` — dependencies and npm scripts.
- `packages/` — workspace packages.
- `turbo.json` — Turbo pipeline.
