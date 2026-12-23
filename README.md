# ORBITAL WORLDS — Browser Game Platform Prototype

A static, GitHub Pages-compatible game hub containing five original browser games. No server or build step is required.

## Included games

1. **ORBITAL SANDBOX** — stage-based arena roguelite with 2D/3D view switching, enemy archetypes, elite and final boss encounters, and augment choices.
2. **VELOCITY CIRCUIT** — 3D arcade highway racing prototype with traffic, steering, nitro, drift handling, and saved best distance.
3. **ABYSSAL BLOOM** — ecosystem growth game: gather plankton, eat smaller creatures, avoid larger fish, and evolve.
4. **LAST LIGHT** — top-down forest exploration: collect six light cells, avoid roaming shadows, and restore the beacon before dawn.
5. **NEON RELAY** — speedrun platformer with jumping, air routes, checkpoints, and a finish line.

## Run locally

Open `index.html` in a modern browser, or serve this folder with any static file server. A local server is recommended for browser module loading.

## Publish on GitHub Pages

1. Extract the ZIP.
2. Upload **all files and folders inside** `orbital-worlds/` to the root of your repository. Do not upload only the ZIP.
3. Commit to the `main` branch.
4. In GitHub: Settings → Pages → Deploy from a branch → `main` → `/(root)` → Save.
5. Open `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`.

Keep the folder layout unchanged. `index.html` must stay at the repository root.

## Controls

- Orbital: WASD / arrows move; mouse click fires; Shift dashes; P pauses; 2D/3D mode button switches rendering. Mobile has a move stick, auto-fire, and dash.
- Velocity: A/D or arrows steer; Shift nitro; Space drift. Mobile buttons are provided.
- Abyss: WASD / arrows swim; Shift / BURST accelerates. On touch devices, drag to steer.
- Last Light: WASD / arrows move; P toggles pause; mobile has a ping action.
- Neon Relay: A/D or arrows move; Space jumps; Shift dashes; mobile has Jump/Dash buttons.

## 2D / 3D rendering notes

ORBITAL SANDBOX includes a 2D Canvas renderer and an optional real-time 3D renderer. VELOCITY CIRCUIT uses Three.js for its primary 3D scene and a 2D canvas fallback. The 3D modes load Three.js from jsDelivr at runtime, so an internet connection is required for those 3D modes. If the CDN or WebGL is unavailable, the relevant game falls back to its 2D renderer where implemented.

The visual target is a polished stylized browser prototype, not a claim of AAA asset parity. The scenes use procedural geometry, materials, lighting, particles, fog, and UI effects. Production-level character models, motion capture, bespoke environments, audio production, and optimization for console-level fidelity require a dedicated art and engineering pipeline.

## Platform scope

This is a **single-player game portal prototype**, not a full Roblox/Steam-scale platform. It currently has:
- Static game catalog and navigation
- Search and genre filters
- Local favorites and recent-play counters (browser localStorage)
- Independent game folders that can be separated or extended

It does not yet include accounts, multiplayer networking, creator uploads, moderation, cloud saves, payments, matchmaking, or a game engine/editor. Those features require a backend, authentication, hosting, and security design.

## Adding a new game

1. Create `games/your-game/index.html`.
2. Add its game code and assets inside that folder.
3. Add a `.game-card` entry in the `#gameGrid` section of root `index.html`.
4. Use relative paths back to `../../index.html` for the home link.
5. Keep games self-contained so they can later be extracted to separate repositories.

## Technical checks

The package is static HTML/CSS/JavaScript. JavaScript smoke-test hooks are exposed on game pages as `window.__ORBITAL_TEST__`, `window.__VELOCITY_TEST__`, `window.__ABYSS_TEST__`, `window.__LASTLIGHT_TEST__`, and `window.__NEONRELAY_TEST__` where applicable.
