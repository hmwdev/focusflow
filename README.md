# FocusFlow

A feel-good productivity web app: Pomodoro timer + tasks + streaks

## Quick Start

```bash
npm install
npm run dev

```
Build + preview (production-like)

```bash
npm run build
npm run preview

```
## Project Goals (MVP)

- Task list (add/complete/delete)
- Pomodoro timer (start/pause/reset)
- Simple streak/Progress indicator
- Persist to localStorage
- Clean responsive UI

## Architecture Boundaries (Important)

This project follows a layered mental model:
UI -> Use Cases -> Domain Rules -> Repository (Persistance)

Folder map:
* `src/ui/` - React components (render + capture input)
* `src/usecases/` - Workflows (ex:- addTask, startTimer)
* `src/domain/` - pure rules/validation/formatting (no React, no localStorage)
* `src/repo` - localStorage adapter (save/load, schema versioning)
* `src/styles/` - CSS

### Guardrails

* No `localStorage` calls inside `src/ui`
* No business rules inside components
* Use cases orchestrate workflows; domain provides rules.

## Dev Notes

* Node: recommended 18+
* package manager: npm

## Progress

* Module 0 complete: setup + boundaries + shell
