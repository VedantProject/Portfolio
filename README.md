# Vedant Kasat Portfolio

A personal portfolio website built with React and Vite. It showcases the developer profile, about section, projects, CP achievements, and contact information with a light/dark mode toggle.

## Features
- Responsive portfolio layout with a modern warm theme
- React Router navigation between pages
- Theme toggle persisted in browser storage
- Project cards and detail pages
- Competitive programming section with external profile links
- Contact page with form structure

## Project Structure

```text
src/
├── App.jsx
├── main.jsx
├── components/
│   ├── CPCard.jsx
│   ├── ContactForm.jsx
│   ├── Footer.jsx
│   ├── Navbar.jsx
│   ├── ProjectCard.jsx
│   └── Skills.jsx
├── data/
│   └── projects.js
├── pages/
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── CP.jsx
│   ├── Home.jsx
│   ├── NotFound.jsx
│   ├── ProjectDetail.jsx
│   └── Projects.jsx
└── assets/
```

## Component Tree and State-Lifting Decisions

The app follows a simple top-down React structure:

- `App` is the root component and owns the shared theme state.
- `Navbar` receives the current theme and toggle function from `App` so the same theme state drives the UI and the button label.
- Route-based pages render inside `App` using `Routes` and `Route` from `react-router-dom`.
- Each page is responsible for its own content and local rendering logic, while shared concerns such as theme state remain centralized in `App`.

This state-lifting decision is important because:
- only one source of truth is needed for the theme mode,
- the theme switch is available globally from the navbar,
- the DOM theme is synchronized with the selected mode using the same state value,
- keeping state high in the tree avoids duplicated theme logic in multiple components.

For page content, such as the project list and detail route data, the app keeps route-driven rendering simple instead of lifting everything into global state. This reduces unnecessary complexity since the data is static and tied to navigation.

## Setup and Run Instructions

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

This starts Vite in development mode. Open the local URL shown in the terminal, typically:

```text
http://localhost:5173
```

### 3. Build for production

```bash
npm run build
```

### 4. Preview the production build locally

```bash
npm run preview
```

## useEffect Hooks Implemented and Why They Were Necessary

### 1. Theme synchronization in `App.jsx`

```jsx
useEffect(() => {
  document.body.dataset.theme = theme;
  localStorage.setItem('theme', theme);
}, [theme]);
```

Why it was necessary:
- updates the page theme on the root `body` so the CSS variables reflect the selected mode,
- persists the theme in `localStorage` so the user preference remains on reload,
- ensures the UI state and actual DOM styling stay in sync.

### 2. Loading animation in `Home.jsx`

```jsx
useEffect(() => {
  const timer = setTimeout(() => {
    setLoading(false);
  }, 1000);

  return () => clearTimeout(timer);
}, []);
```

Why it was necessary:
- shows a short loading screen before the homepage content appears,
- creates a smoother first impression and a deliberate transition effect,
- cleans up the timer to avoid memory leaks when the component unmounts.

## Notes

This project is built using React Router for navigation and a modular component structure to keep the app maintainable and easy to extend. The design is intentionally simple and scalable for future additions such as blog posts, certifications, or a CMS-driven content layer.
