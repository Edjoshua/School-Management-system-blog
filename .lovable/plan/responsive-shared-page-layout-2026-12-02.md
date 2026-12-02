# Responsive shared page layout

## Build
- Add a shared dashboard shell for routed pages so the sidebar, top bar, and main content align consistently.
- Keep the existing desktop presentation and use Tailwind breakpoints to adapt the navigation, header, hero, content grids, and footer to small screens.
- Add an accessible mobile navigation drawer and ensure route changes close it.

## Technical details
- Compose the shell with React Router's nested routes and `Outlet`.
- Use existing Tailwind utilities and semantic design tokens; do not introduce a new visual system.
- Verify the dashboard and an unknown route at desktop and mobile sizes, then check the preview build signal.
