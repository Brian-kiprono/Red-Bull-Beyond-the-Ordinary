# Red Bull — Beyond the Ordinary

An interactive 3D digital brand showcase, product showroom, motorsports engineering visualizer, and global sports universe built with React, TypeScript, Three.js, GSAP, and Tailwind CSS.

## Concept & Scope

This independent creative portfolio concept reimagines Red Bull's digital presence as a spatial, interactive storytelling platform covering:

- **Hero 3D Experience & Scroll Choreography**: Composite 8-part procedural 250ml aluminum can rendered in Three.js with PBR brushed metal, instanced condensation droplets, studio `RoomEnvironment` reflections, and GSAP scroll-driven camera lighting.
- **Product Universe & Comparison Matrix**: Interactive 3D showroom covering Red Bull Energy Drink, Sugarfree, Zero, and Red Bull Editions with verified 250ml nutrition and ingredient comparison.
- **Sports World & Athlete Profiles**: Multi-environment 3D dioramas across Motorsports, Air Sports, Water Sports, Winter Sports, and Action Sports, paired with verifiable athlete profiles.
- **Red Bull Racing Experience**: Composite 12-part procedural open-wheel Grand Prix car with selectable tire compounds, camera angle presets, and documented team championship history.
- **Events, Music, Gaming & Red Bull TV**: Curated event archive, cultural initiatives (BC One, Batalla, Kumite), documentary previews, documented brand history timeline (1984–present), and an interactive 3D Global Globe.
- **Full-Site Search & Legal Transparency**: Instant client-side search across all entities and an explicit independent concept disclaimer.

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4
- **3D Engine**: Three.js (`MeshPhysicalMaterial`, `RoomEnvironment`, `PMREMGenerator`, `InstancedMesh`, `OrbitControls`, Raycasting)
- **Motion**: GSAP (`ScrollTrigger`) & Motion (`motion/react`)
- **Icons**: Lucide React
- **Build Tooling**: Vite 8

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Type Check

```bash
npm run lint
npm run build
```

## Independent Concept Disclaimer

This application is an independent design and engineering concept created for creative showcase purposes. It is not affiliated with, commissioned by, endorsed by, or officially connected to Red Bull GmbH. All trademarks remain the property of their respective owners.
