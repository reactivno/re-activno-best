# Project architecture rules

- Scope homepage-only visual experiments under `.home-kinetic` so shared section classes cannot alter service and industry pages.
- Keep `HeroScene` as the only active WebGL canvas on the homepage; use CSS layers for all additional atmosphere and texture.
- Build the homepage identity with locally hosted Bebas Neue headings and Barlow body copy; this preserves the chosen editorial character without remote font dependencies.