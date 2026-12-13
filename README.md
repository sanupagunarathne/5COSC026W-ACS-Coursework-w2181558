# Focus - Personal Task Manager

## Project Overview

A responsive Personal Task Manager developed for the 5COSC026W Advanced Client-Side Development coursework.

The application aims to allow users to create, view, update, delete and organize their personal tasks.

## Technologies

- React
- TypeScript
- Vite
- HTML
- CSS
- Git and GitHub

## Getting Started

Install the project dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the application:

```bash
npm run build
```

Run lint checks:

```bash
npm run lint
```

## Development Status

The project is currently under development.

## AI Usage Declaration

| AI Tool | Purpose | Contribution |
|---|---|---|
| ChatGPT | Coursework specification analysis and project planning | Provided guidance on coursework requirements, development workflow and initial project setup. |
| ChatGPT | Project architecture planning | Discussed the project folder structure, the responsibilities of each folder, and how components, pages, services, types and state management connect and work together. |
| ChatGPT | Routing and shared layout | Discussed how HashRouter, Routes, Link, Outlet and useParams work. |

This declaration will be updated throughout development.

## JSON Data Structure

The application uses a local JSON file located at `public/data/tasks.json`. The dataset contains 15 sample task records.

Each task includes a unique ID, title, description, category, priority, status, due date and creation date.

TypeScript interfaces and union types are used to maintain a consistent task structure throughout the application.