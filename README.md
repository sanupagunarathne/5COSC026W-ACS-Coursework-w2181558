# Focus - Personal Task Manager

## Project Overview

Focus is a Personal Task Manager developed for the 5COSC026W Advanced Client-Side Development coursework.

The application allows users to create, view, update, delete and organise their personal tasks.

## Features

- View tasks and individual task details.
- Create, edit and delete tasks.
- Delete confirmation.
- Reusable task forms with input validation.
- Simulated login and logout.
- Protected routes for task creation and editing.
- Search tasks by title and description.
- Filter tasks by status, priority and category.
- Combine multiple filters.
- Clear search and filter selections.
- Display matching task counts.
- Loading, error and empty states.
- Global state management using Zustand.
- Automatic overdue task identification.
- Overdue indicators on task cards and task details.
- Dashboard overdue task statistics.
- Consistent monochrome visual design using custom CSS.
- Styled task status, priority and overdue indicators.
- Styled dashboard, forms, navigation and notifications.
- Visible keyboard focus indicators.
- Success notifications for task creation, editing and deletion.
- Login and logout notifications.
- Dismissible notification messages.
- Responsive mobile, tablet and desktop layouts.
- Adaptive dashboard statistics and task card grids.
- Mobile-friendly navigation, filters and forms.
- Accessible navigation and visible keyboard focus.
- Skip navigation control for keyboard users.
- Associated form labels and required field indicators.
- Accessible validation messages and operation feedback.

## Technologies

- React
- TypeScript
- Vite
- React Router
- Zustand
- HTML
- CSS
- Git and GitHub
- Vitest
- React Testing Library
- Happy DOM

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

Zustand is used to manage shared task data across the application. The global task store contains the task array, loading status, error messages and actions.

The initial task data is retrieved from a static JSON file through a dedicated service layer. Zustand allows multiple pages to access the same data without unnecessary HTTP requests.

A separate Zustand store manages authentication state.

Local component state is managed using `useState` for form inputs, search values, filter selections and other component-specific interactions.

Search and filtering operations calculate matching tasks without modifying the original task collection.

A separate Zustand notification store manages shared
success messages across application pages. This allows
operation feedback to remain visible after navigation.

## JSON Data Structure

The application uses a local JSON file located at `public/data/tasks.json`. The dataset contains 15 sample task records.

Each task includes:

- Unique ID
- Title
- Description
- Category
- Priority
- Status
- Due date
- Creation date

TypeScript interfaces and union types are used to maintain a consistent task structure throughout the application.

## Data Persistence

The initial task records are retrieved from a static JSON file.

Task creation, editing and deletion operations are performed using Zustand state during the current application session.

Changes are temporary and will be lost when the browser page is refreshed. The original JSON file is not modified.

## Authentication

Focus uses a simulated client-side authentication system.

A demonstration account is provided for testing. Authentication state is managed using a separate Zustand store.

### Demo Account

| Field | Value |
|---|---|
| Email | demo@focus.example |
| Password | demo123 |

### Token Storage and Security

The simulated token is stored in memory and is lost when the browser is refreshed.

This is not a real JWT authentication system. There is no backend to verify credentials or enforce authorisation.

In-memory storage avoids persistent token storage, but malicious JavaScript could still compromise application state through cross-site scripting (XSS).

Real credentials should not be entered into the application.

### Protected Routes and Logout

The application uses a ProtectedRoute component to restrict access to task creation and editing pages.

Unauthenticated users are redirected to the login page.

Edit and delete controls are only available to authenticated users.

The logout action clears the email and simulated token from the Zustand authentication store and redirects the user to the login page.

These restrictions demonstrate client-side authorisation but do not provide real security. A production application would require backend authentication, token validation and server-side access control.

## Visual Design

Focus uses a minimal monochrome visual design with a black, white and grey colour palette.

CSS variables maintain consistent colours, borders and component styling throughout the application.

Flexbox is used for navigation and filter controls, while CSS Grid is used for dashboard statistics and task card layouts.

Styles are separated into global, layout, component and page-specific stylesheets to improve maintainability.

Task statuses and priorities use text labels that identify them independently of colour.

### Responsive Design

The application uses CSS media queries, Flexbox
and CSS Grid to adapt to different screen sizes.

The responsive layout uses two breakpoints:

- Below 576px: Mobile layout.
- 576px to 991px: Tablet layout.
- 992px and above: Desktop layout.

Dashboard statistics, task cards, navigation, forms
and filter controls adapt to the available screen width.

Responsive styles are maintained separately in
`src/styles/responsive.css`.

## Accessibility

Focus uses semantic HTML elements, associated form
labels and ARIA attributes where appropriate.

Accessibility features include:

- Semantic header, navigation and main content elements.
- Keyboard-accessible links, buttons and form controls.
- Visible keyboard focus indicators.
- A skip navigation control.
- Descriptive accessible names for task details links.
- Required field indicators.
- Associated form validation messages.
- Accessible loading, error and success announcements.
- Text-based task status and priority indicators.

Accessibility styles are maintained in
`src/styles/accessibility.css`.

## Testing

The application uses Vitest and React Testing Library
for automated unit and component testing.

Happy DOM provides a simulated browser environment,
while Jest DOM provides additional assertions for
checking rendered HTML elements.

### Run Tests

Run all tests once:

    npm test

Run tests in watch mode:

    npm run test:watch

Test files are maintained in the `src/tests/` folder.

## Development Status

The project is currently under development.

Core task management, routing, state management, simulated authentication, search and filtering have been implemented.

Further functionality, responsive layouts, accessibility improvements, automated testing and deployment are planned.

## AI Usage Declaration

| AI Tool | Purpose | Contribution |
|---|---|---|
| ChatGPT | Coursework specification analysis and project planning | Provided guidance on coursework requirements, development workflow and initial project setup. |
| ChatGPT | Project architecture planning | Discussed the project folder structure, the responsibilities of each folder, and how components, pages, services, types and state management connect and work together. |
| ChatGPT | Routing and shared layout | Discussed how HashRouter, Routes, Link, Outlet and useParams work. |
| ChatGPT | Zustand state management | Discussed the differences between local and global state, Zustand store architecture, typed state, actions and selectors using the Week 08 lecture materials. Provided example code for the task store and explained how to connect the existing pages to shared state and prevent unnecessary data fetching. |

This declaration will be updated throughout development.
