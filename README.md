# Reflect

A real-time 3D chrome orb that reflects its environment. Built with React, TypeScript, and Three.js.

Toggle your webcam to see yourself in the reflection — the orb dynamically maps your camera feed onto an environment sphere, creating a live mirror effect.

## Features

- Reflective chrome orb with physically-based materials (metalness, clearcoat, roughness)
- Real-time cube camera environment mapping
- Webcam integration — camera feed becomes the reflected environment
- Orbit controls (horizontal rotation with damping)
- Procedural star field and textured rock floor
- Smooth fade transitions between static and webcam environments
- Camera never records or stores anything

## Stack

- **React 19** — UI and state
- **Three.js** — 3D rendering, PBR materials, cube camera reflections
- **TypeScript** — type safety
- **Vite** — build tooling

## Running locally

```bash
npm install
npm run dev
```

Opens at `localhost:5173`.

## Textures

Place rock texture maps in `public/textures/rock/`:

- `color.jpg`
- `normal.jpg`
- `roughness.jpg`
- `ao.jpg`
- `displacement.jpg`

## Deploy

Hosted on Netlify. Push to `main` triggers auto-deploy.

## Author

[luisrrv](https://github.com/luisrrv) · [rodluis.com](https://rodluis.com)