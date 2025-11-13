# Three.js TypeScript Boilerplate

A modern, minimal boilerplate for building interactive 3D web experiences with **Three.js** and **TypeScript**.

## Features

- **Three.js** - Powerful WebGL library for 3D graphics
- **TypeScript** - Full type safety and modern JavaScript support
- **Vite** - Lightning-fast build tool and development server
- **ES2022 Target** - Modern JavaScript with latest features
- **Strict Type Checking** - Enforced TypeScript strict mode for code quality
- **Responsive Design** - Automatic camera/renderer resizing on window changes
- **OrbitControls** - Interactive 3D camera control
- **Performance Monitoring** - Built-in FPS and performance stats display

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| **Vite** | 7.2.2 | Build tool & dev server |
| **TypeScript** | 5.9.3 | Type-safe JavaScript |
| **Three.js** | 0.181.1 | 3D graphics library |
| **Tweakpane** | 4.0.5 | Debug UI & parameter tweaking |
| **dat.gui** | 0.7.9 | GUI controls (optional) |

## Quick Start

### Prerequisites
- Node.js 18+ (recommended)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd 3js-ts-boiler

# Install dependencies
npm install
```

### Development

```bash
# Start development server with hot reload
npm run dev
```

The dev server runs on `http://localhost:5173` by default.

### Production Build

```bash
# Build for production
npm run build

# Preview production build locally
npm run preview
```

Built files are output to the `dist` directory.

## Project Structure

```
3js-ts-boiler/
├── src/
│   ├── main.ts           # Application entry point
│   └── style.css         # Global styles & Tweakpane theming
├── index.html            # HTML entry point
├── tsconfig.json         # TypeScript configuration
├── package.json          # Dependencies & scripts
└── vite.config.ts        # Vite configuration (if present)
```

## Default Scene

The boilerplate includes a simple starter scene with:

- **Scene Setup** - Properly initialized Three.js scene
- **Camera** - Perspective camera with responsive aspect ratio
- **Renderer** - WebGL renderer with automatic resizing
- **Example Object** - Rotating cube with normal material
- **Controls** - OrbitControls for interactive camera movement
- **Performance Monitor** - Stats panel showing FPS and metrics
- **Responsive Handling** - Automatic updates on window resize

## Configuration

### TypeScript Configuration

The `tsconfig.json` is pre-configured with strict type checking:

- **Target**: ES2022 - Modern JavaScript features
- **Module System**: ESNext - ES modules
- **Strict Mode**: Enabled for type safety
- **Unused Detection**: Warns about unused variables and parameters
- **No Side Effects**: Enforces checked side effect imports

### Vite Configuration

Uses sensible defaults optimized for Three.js development. Customize in `vite.config.ts` as needed.

## Styling

The project includes CSS variables for **Tweakpane** theming, enabling a professional debug UI. Customize colors in `src/style.css` to match your design.

## Common Tasks

### Adding 3D Objects

```typescript
// Create geometry
const geometry = new THREE.BoxGeometry(1, 1, 1)
const material = new THREE.MeshStandardMaterial({ color: 0x00ff00 })
const mesh = new THREE.Mesh(geometry, material)

// Add to scene
scene.add(mesh)
```

### Adding Lights

```typescript
const light = new THREE.DirectionalLight(0xffffff, 1)
light.position.set(5, 5, 5)
scene.add(light)
```

### Handling User Input

```typescript
window.addEventListener('click', (event) => {
  // Handle click events
})

window.addEventListener('mousemove', (event) => {
  // Handle mouse movement
})
```

## Browser Support

- Chrome/Edge 95+
- Firefox 94+
- Safari 15.2+
- Any browser supporting WebGL 2.0

## Performance Tips

1. **Use Instancing** - For rendering many similar objects
2. **Optimize Geometries** - Use lower polygon counts where possible
3. **LOD (Level of Detail)** - Load different mesh complexities based on distance
4. **Texture Optimization** - Use compressed textures (KTX2, Basis)
5. **Frustum Culling** - Three.js handles this automatically
6. **Monitor Performance** - Use the built-in stats panel to identify bottlenecks

## Debugging

The boilerplate includes the Stats panel showing:
- FPS (Frames Per Second)
- Frame time
- Memory usage
- GPU information

Use **Tweakpane** or **dat.gui** to add interactive debug controls for camera, lights, materials, and more.

## Resources

- [Three.js Documentation](https://threejs.org/docs/)
- [Three.js Examples](https://threejs.org/examples/)
- [Vite Documentation](https://vitejs.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tweakpane Documentation](https://cocopon.github.io/tweakpane/)

## License

This boilerplate is provided as-is for development purposes.

## Contributing

Feel free to fork, modify, and improve this boilerplate for your projects.

---

**Happy coding!** 🚀
