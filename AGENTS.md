# Project architecture rules

- Keep homepage-specific composition under `.homepage-redesign` and apply shared internal-page styling through a global semantic theme layer so all routes share the approved identity without changing business logic.
- Use one shared expandable service navigation for homepage and internal headers so nested routes behave consistently with pointer, touch, and keyboard input.
- Store uploaded homepage case imagery as Lovable Asset pointers so large media stays outside the source repository.