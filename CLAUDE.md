# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- **Development server**: `npm run dev` (starts Vite dev server at `http://localhost:5173`)
- **Build**: `npm run build` (bundles the React application for production)
- **Linting**: `npm run lint` (runs ESLint across the codebase)
- **Preview build**: `npm run preview` (locally previews the production build)

## Architecture & Big Picture

- **Stack**: React 19, Vite, ES Modules, CSS.
- **Structure**: A single-page finance/expense tracker application housed primarily in `src/App.jsx`.
- **State Management**: Local React `useState` hooks managing transactions list, input fields, and filtering states (`filterType`, `filterCategory`).
