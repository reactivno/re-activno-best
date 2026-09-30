# Project architecture rules

- Scope homepage-only visual experiments under `.home-kinetic` so shared section classes cannot alter service and industry pages.
- Keep `HeroScene` as the only active WebGL canvas on the homepage; use CSS layers for all additional atmosphere and texture.