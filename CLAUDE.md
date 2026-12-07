# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- **Development server**: `npm run dev` (starts Vite dev server at `http://localhost:5173`)
- **Build**: `npm run build` (bundles the React application for production)
- **Linting**: `npm run lint` (runs ESLint across the codebase)
- **Preview build**: `npm run preview` (locally previews the production build)

## Architecture & Big Picture

- **Stack**: React 19, Vite, ES Modules, CSS.
- **Component Structure**:
  - `App.jsx`: Main container holding application state (`transactions`, inputs, filters).
  - `Summary.jsx`: Component computing and displaying income, expenses, and balance summaries from transactions.
  - `TransactionForm.jsx`: Form component for creating new transactions (amounts stored as numbers).
  - `TransactionList.jsx`: Table and filter controls for viewing transactions.
- **State Management**: Local React `useState` hooks with transaction amounts stored as numbers.
