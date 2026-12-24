// Exclusively scans src/models/ for custom .glb / .gltf 3D card models.
// Drop any .glb or .gltf file into src/models/ and it will be discovered automatically.
const rawModels = import.meta.glob('/src/models/*.{glb,gltf}', {
  eager: true,
  query: '?url',
  import: 'default',
});

export const CUSTOM_3D_MODELS = Object.entries(rawModels).map(([path, url]) => {
  const filename = path.split('/').pop() || 'card.glb';
  const label = filename.replace(/\.(glb|gltf)$/i, '').replace(/[-_]/g, ' ');
  return {
    id: `custom-${filename}`,
    name: label,
    filename,
    url,
  };
});
