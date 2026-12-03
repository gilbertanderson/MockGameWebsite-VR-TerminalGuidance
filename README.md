# Terminal Guidance

A website for a VR flight simulator game that follows a pilot's career from carrier launches and Test Pilot School to the Astronaut Corps and lunar orbit. It was inspired by Victor Glover, the pilot of Artemis II, and uses a dark aerospace theme with blue and orange accents.

**Live:** [gilbertanderson.com/terminalguidance](https://gilbertanderson.com/terminalguidance/) · [Figma Sites version](https://terminalguidance.figma.site) · [Figma design file](https://www.figma.com/design/ULJgZf91IIbnLrSZC6aXo2/Terminal-Guidance-VR-Flight-Simulator-Game-Website)

## Pages

Home, Features, Gallery, Roadmap, Requirements, Demo, Community, Pricing, FAQ and Contact. See [SITEMAP.md](SITEMAP.md) and [WIREFRAME.md](WIREFRAME.md) for the information architecture.

## Stack

React 18, React Router, MUI and Radix UI components, Tailwind CSS 4 and Vite, exported from Figma Make.

## Run it

```bash
npm install
npm run dev
```

To build it for a sub-path, as the portfolio does:

```bash
npx vite build --base /terminalguidance/
```

The router reads its base from Vite, and the build writes a copy of `index.html` into a folder for each route so pages load directly on static hosts such as GitHub Pages.

Asset credits are in [ATTRIBUTIONS.md](ATTRIBUTIONS.md).
