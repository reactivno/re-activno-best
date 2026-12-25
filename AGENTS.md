# Project architecture rules

- Keep homepage-specific composition under `.homepage-redesign` and apply shared internal-page styling through a global semantic theme layer so all routes share the approved identity without changing business logic.
- Use one shared expandable service navigation for homepage and internal headers so nested routes behave consistently with pointer, touch, and keyboard input.
- Store homepage case imagery as original files under `public/images/cases/` and reference them with local `/images/cases/` paths so the site remains portable.
- Keep site-owned analytics and advertising tags behind the shared consent module, with separate purposes and a reload on withdrawal to stop vendor listeners.
