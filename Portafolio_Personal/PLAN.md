# Portfolio App Plan

## Goals
- Build a React-based personal portfolio with authentication (register/login) flows stored locally.
- Showcase personal projects with mixed media (images, videos, code links) and supporting data visualizations.
- Include interactive UI elements: charts, tabbed content, accordion, carousel/slider, responsive navbar, and footer.

## Architecture
- Initialize the project with Vite (React + TypeScript) under `Portafolio_Personal`.
- Use React Router for navigation between public (Home/Login/Register) and private (Dashboard/Projects) sections.
- Manage authentication state with Context + `localStorage` for persistence; mock user database stored client-side.
- Store portfolio data in `src/data/projects.ts` (projects info, media, stats) and `src/data/skills.ts` (skills for charts/tabs/accordion).
- Global styling via CSS modules + utility classes in `src/styles`.

## Key Components
1. **Navbar/Footer**: responsive layout, login status indicator, CTA buttons.
2. **Auth Pages**: shared form component handling login/register with validation.
3. **Dashboard**: hero section, metrics summary cards, chart area (Recharts), tabbed skills, accordion for experience, quick stats.
4. **Projects Gallery**: filterable project grid, carousel modal per project for multiple images/videos.
5. **Carousel/Slider**: implement via `swiper` or a custom hook for lightweight slider.
6. **Charts**: leverage `recharts` (BarChart + Radar or Pie) to visualize skill proficiency and project types.

## Data & Features
- Each project: `{ id, title, description, tech, spotlightMedia, gallery, repoUrl, liveUrl, metrics }`.
- Provide at least 6 sample projects referencing existing assets under `imagen_proyectos` and remote placeholders.
- Include video embeds via hosted MP4 links (e.g., sample CDN) or use `<video>` with controls.
- Charts show: tech stack distribution, project completion timeline.
- Tabs: categories such as Frontend, Backend, Tools. Accordion: certifications/experience per year.

## Pages & Routes
- `/` Landing with intro + CTA to login/register.
- `/login` and `/register` forms.
- `/dashboard` protected route (requires auth) showing summary + components.
- `/projects` protected route listing all projects with carousel/accordion.

## Dependencies
- `react-router-dom` for routing.
- `recharts` for charts.
- `swiper` for carousel (with CSS bundle) or `keen-slider` if size critical.
- `clsx` for conditional classes (optional).

## Implementation Steps
1. Scaffold Vite React TS app inside `Portafolio_Personal`.
2. Install dependencies (`react-router-dom`, `recharts`, `swiper`, `clsx`).
3. Set up base layout, global styles, and assets import pipeline.
4. Implement AuthContext and helpers for local persistence.
5. Create reusable UI components (Navbar, Footer, Button, Card, Tabs, Accordion, Carousel, Chart wrappers).
6. Implement pages (Landing, Login/Register, Dashboard, Projects) hooking components and data.
7. Populate data files and ensure media renders (images from `imagen_proyectos`, fallback placeholders).
8. Add responsive design tweaks + accessibility (aria labels for tabs/accordion/carousel).
9. Smoke-test flows (register -> login -> view dashboard/projects) and adjust.
