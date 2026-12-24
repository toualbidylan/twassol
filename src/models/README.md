# El Twassol — 3D Models Folder (`src/models/`)

Place any `.glb` or `.gltf` 3D business card model files in this folder.

The application exclusively scans `src/models/` via `src/models/loader.js` (`import.meta.glob`).
- When `.glb` / `.gltf` files are present here, they automatically appear in the **3D Showcase** (`/showcase`) and can replace the default procedural 3D card.
- When this folder has no `.glb` / `.gltf` files, the app renders the built-in interactive 85×55mm procedural 3D business card with live text and paper finishes.
