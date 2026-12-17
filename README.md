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

## State Management

Zustand is used to manage shared task data across the
application. The global store contains the task array,
loading status, error messages and actions.

The initial task data is retrieved from a static JSON file
through a dedicated service layer. Zustand allows multiple
pages to access the same data without unnecessary HTTP
requests.

Local component state will be managed using useState for
form inputs and other component-specific interactions.

## Development Status

The project is currently under development.

## JSON Data Structure

The application uses a local JSON file located at `public/data/tasks.json`. The dataset contains 15 sample task records.

Each task includes a unique ID, title, description, category, priority, status, due date and creation date.

TypeScript interfaces and union types are used to maintain a consistent task structure throughout the application.

## Data Persistence

The initial task records are retrieved from a static JSON
file. Newly created tasks are stored in Zustand state
during the current application session.

Changes are temporary and will be lost when the browser
page is refreshed.

## Authentication

Focus uses a simulated client-side authentication system.

A demonstration account is provided for testing.
Authentication state is managed using a separate Zustand
store.

The simulated token is stored in memory and is lost
when the browser is refreshed.

This is not a real JWT authentication system. There is
no backend to verify credentials or enforce authorisation.

In-memory storage avoids persistent token storage, but
malicious JavaScript could still compromise application
state through cross-site scripting (XSS).

Real credentials should not be entered into the application.

## AI Usage Declaration

| AI Tool | Purpose | Contribution |
|---|---|---|
| ChatGPT | Coursework specification analysis and project planning | Provided guidance on coursework requirements, development workflow and initial project setup. |
| ChatGPT | Project architecture planning | Discussed the project folder structure, the responsibilities of each folder, and how components, pages, services, types and state management connect and work together. |
| ChatGPT | Routing and shared layout | Discussed how HashRouter, Routes, Link, Outlet and useParams work. |
| ChatGPT | Zustand state management | Discussed the differences between local and global state, Zustand store architecture, typed state, actions and selectors using the Week 08 lecture materials. Provided example code for the task store and explained how to connect the existing pages to shared state and prevent unnecessary data fetching. |

This declaration will be updated throughout development.

### Protected Routes and Logout

The application uses a ProtectedRoute component to
restrict access to task creation and editing pages.

Unauthenticated users are redirected to the login page.
Edit and delete controls are only available to
authenticated users.

The logout action clears the email and simulated token
from the Zustand authentication store and redirects
the user to the login page.

These restrictions demonstrate client-side authorisation
but do not provide real security. A production application
would require backend authentication, token validation
and server-side access control.