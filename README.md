# Yash Chaudhari Portfolio

A responsive personal portfolio for Yash Chaudhari, a Frontend Web Developer based in Ahmedabad, Gujarat.

## Technologies Used

- React
- Vite
- Tailwind CSS
- JavaScript

## Features

- Responsive navbar and mobile hamburger menu
- Dark and light themes with localStorage persistence
- Hero, about, skills, projects, contact and footer sections
- Dynamic project cards rendered from a reusable data array
- Smooth navigation and theme transitions
- Component-based project structure

## Folder Structure

```text
src/
  components/
    Navbar.jsx
    Hero.jsx
    About.jsx
    Skills.jsx
    Projects.jsx
    ProjectCard.jsx
    Contact.jsx
    Footer.jsx
  data/
    projects.js
  App.jsx
  main.jsx
  index.css
```

## Installation

```bash
cd my-react-portfolio
npm install
```

## Run the Project

```bash
npm run dev
```

## Build for Production

```bash
npm run build
npm run preview
```

## GitHub Pages

The Vite configuration uses `base: './'`, so built assets are relative and suitable for project-page deployments.

1. Build the project with `npm run build`.
2. Push the repository to GitHub.
3. In GitHub repository settings, open **Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose the branch containing the generated `dist` directory and set its folder to `/ (root)`.
