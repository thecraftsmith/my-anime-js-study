# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
npm run dev       # Start Vite development server with hot module replacement
npm run build     # Build production bundle with Vite
npm run preview   # Preview production build locally
npm run lint      # Run ESLint for code quality checks
```

## Architecture

This is a React 19 application built with Vite and styled with Tailwind CSS v4.

### Technology Stack
- **React 19.1.1** - UI framework
- **Vite 7.1.0** - Build tool and dev server
- **Tailwind CSS 4.1.11** - Utility-first CSS framework with PostCSS
- **ESLint 9.32.0** - Linting with React hooks and refresh plugins

### Project Structure
- `src/App.jsx` - Main application component (CBI Data Platform UI)
- `src/components/` - React components (currently contains Navbar.jsx)
- `src/index.css` - Global styles and Tailwind directives
- `src/main.jsx` - Application entry point
- `vite.config.js` - Vite configuration with React plugin
- `tailwind.config.js` - Tailwind CSS configuration
- `postcss.config.js` - PostCSS configuration for Tailwind
- `eslint.config.js` - ESLint configuration

### Key Architectural Decisions
- Uses ESM modules (`"type": "module"` in package.json)
- React components use JSX extension
- No TypeScript configuration currently (plain JavaScript/JSX)
- No test framework configured yet