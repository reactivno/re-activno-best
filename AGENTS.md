# Project architecture rules

- Scope homepage-only visual experiments under `.home-kinetic` so shared section classes cannot alter service and industry pages.
- Keep `HeroScene` as the only active WebGL canvas on the homepage; use CSS layers for all additional atmosphere and texture.
- Build the homepage identity with locally hosted fonts: Space Grotesk (Latin/digits) + Onest (Cyrillic) for display, DM Sans + Onest for body; no remote font dependencies.