# Three.js TypeScript Boilerplate

A modern, educational boilerplate for learning and building interactive 3D web experiences with **Three.js** and **TypeScript**. This project serves as a learning resource covering everything from basic scene setup to advanced animations, physics, and interactive features.

## Features

- **Three.js** - Powerful WebGL library for 3D graphics
- **TypeScript** - Full type safety and modern JavaScript support
- **Vite** - Lightning-fast build tool and development server
- **ES2022 Target** - Modern JavaScript with latest features
- **Strict Type Checking** - Enforced TypeScript strict mode for code quality
- **Responsive Design** - Automatic camera/renderer resizing on window changes
- **Interactive 3D Objects** - Raycasting-based mouse interaction with hover/click states
- **Smooth Animations** - Linear interpolation (lerp) for smooth object transformations
- **OrbitControls** - Interactive 3D camera control with damping
- **Shadow Mapping** - Variance Shadow Map (VSM) with blur sampling
- **Performance Monitoring** - Built-in FPS and performance stats display
- **GUI Controls** - Tweakpane and lil-gui for parameter debugging

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| **Vite** | 7.2.2 | Build tool & dev server |
| **TypeScript** | 5.9.3 | Type-safe JavaScript |
| **Three.js** | 0.181.1 | 3D graphics library |
| **Tweakpane** | 4.0.5 | Debug UI & parameter tweaking |
| **lil-gui** | 0.21.0 | Lightweight GUI controls |
| **@tweakpane/core** | 2.0.5 | Core Tweakpane components |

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

## Current Implementation

The boilerplate demonstrates an interactive 3D scene with:

- **Scene Setup** - Properly initialized Three.js scene with SpotLight
- **Camera** - Perspective camera (75° FOV) with responsive aspect ratio
- **Renderer** - WebGL renderer with VSM (Variance Shadow Map) support
- **Interactive Objects** - Three pickable shapes (cylinder, cube, tetrahedron) with:
  - **Raycasting** - Mouse picking to detect object intersection
  - **Hover States** - Color transitions on mouse hover
  - **Click States** - Objects respond to clicks with scale and position changes
  - **Smooth Animations** - Linear interpolation for smooth position, scale, and color transitions
- **Shadow System** - SpotLight with blur sampling casting shadows on a plane floor
- **Controls** - OrbitControls with damping enabled, constrained to ~100° polar angle
- **Performance Monitor** - Stats panel showing FPS and frame metrics
- **Responsive Handling** - Automatic camera and renderer resize on window changes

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

## Learning Path

The git history shows a progressive learning journey:

1. **Fundamentals** - Frame rate independence, Object3D transformations
2. **Geometry & Materials** - Building shapes, material properties and variations
3. **Lighting** - Directional lights, spot lights, light properties
4. **Shadows** - Shadow mapping, shadow optimization with radius and blur samples
5. **UI Controls** - lil-gui and Tweakpane integration for parameter debugging
6. **Animations** - Smooth animations using lerp (linear interpolation)
7. **Assets** - GLTF model loading with multi-part models
8. **Physics** - Physics engine integration (Cannon.js and Rapier exploration)

## Common Tasks

### Creating Interactive Objects with Raycasting

```typescript
class Pickable extends Mesh {
  hovered = false
  clicked = false

  constructor(geometry: BufferGeometry, material: MeshStandardMaterial) {
    super(geometry, material)
    this.castShadow = true
  }

  update(delta: number) {
    // Update object state based on interaction
    if (this.hovered) {
      this.material.color.lerp(hoverColor, delta * 10)
    }
  }
}

// Setup raycaster for mouse picking
const raycaster = new Raycaster()
const mouse = new Vector2()

document.addEventListener('mousemove', (e) => {
  mouse.set(
    (e.clientX / window.innerWidth) * 2 - 1,
    -(e.clientY / window.innerHeight) * 2 + 1
  )
  raycaster.setFromCamera(mouse, camera)
  const intersects = raycaster.intersectObjects(pickables)
})
```

### Adding SpotLight with Shadows

```typescript
const spotLight = new SpotLight(0xffffff, 500)
spotLight.position.set(5, 5, 5)
spotLight.angle = 0.3
spotLight.penumbra = 0.5
spotLight.castShadow = true
spotLight.shadow.radius = 20      // Blur radius for soft shadows
spotLight.shadow.blurSamples = 20 // Quality of blur
spotLight.shadow.camera.far = 20
scene.add(spotLight)

// Enable shadow rendering
renderer.shadowMap.enabled = true
renderer.shadowMap.type = VSMShadowMap
```

### Smooth Animations with Lerp

```typescript
// Manual lerp implementation
function lerp(from: number, to: number, speed: number) {
  const amount = (1 - speed) * from + speed * to
  return Math.abs(from - to) < 0.001 ? to : amount
}

// Or use Three.js built-in
const position = MathUtils.lerp(current, target, delta * speed)
const color = color.lerp(targetColor, delta * 10)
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
6. **Shadow Optimization** - Use appropriate shadow map resolution, radius, and blur samples
7. **Monitor Performance** - Use the built-in stats panel to identify bottlenecks
8. **Limit Raycasting** - Only raycast when necessary; debounce mouse events if needed

## Debugging

The boilerplate includes the Stats panel showing:
- FPS (Frames Per Second)
- Frame time
- Memory usage
- GPU information

Use **Tweakpane** or **lil-gui** to add interactive debug controls for camera, lights, materials, and more.

## Key Concepts Covered

### Raycasting for Interaction
The project demonstrates raycasting for 3D mouse picking - converting 2D screen coordinates to 3D rays and detecting intersections with objects. This is essential for interactive 3D UIs and games.

### Animation with Delta Time
All animations use delta time (`clock.getDelta()`) rather than frame counting, ensuring smooth animation regardless of frame rate. This is crucial for consistent behavior across different devices.

### Linear Interpolation (Lerp)
Smooth transitions between values using lerp create natural motion. The implementation includes both a custom lerp function and Three.js's built-in `MathUtils.lerp()` and `Color.lerp()`.

### Shadow Mapping
Variance Shadow Maps (VSM) provide softer, higher-quality shadows compared to basic shadow maps. The blur sampling and radius settings directly affect shadow quality and performance.

## Resources

- [Three.js Documentation](https://threejs.org/docs/)
- [Three.js Examples](https://threejs.org/examples/)
- [Vite Documentation](https://vitejs.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tweakpane Documentation](https://cocopon.github.io/tweakpane/)
- [lil-gui Documentation](https://lil-gui.georgealways.com/)
- [WebGL Specs](https://www.khronos.org/webgl/)

## License

This boilerplate is provided as-is for development purposes.

## Development History

This project evolved through progressive learning stages, with each commit introducing new Three.js concepts:

- **v0.0.0** - Initial project setup with basic scene, camera, and renderer
- **Frame Rate Independence** - Implemented delta-time based updates for consistent animation across devices
- **Object3D Fundamentals** - Explored position, rotation, and scale transformations
- **Shapes & Geometry** - Created various primitive geometries (Box, Cylinder, Tetrahedron)
- **Materials** - Implemented MeshStandardMaterial and MeshPhongMaterial with different properties
- **Global vs Local Positioning** - Understanding coordinate systems and transformations
- **Lights** - Added directional and spot lighting with proper intensity and positioning
- **Shadows** - Implemented Variance Shadow Maps with blur sampling for soft shadows
- **GUI Controls** - Integrated lil-gui and Tweakpane for interactive parameter debugging
- **Animations** - Applied lerp-based smooth transitions for positions, scales, and colors
- **GLTF Loading** - Added support for loading 3D models from GLTF/GLB files
- **Physics Integration** - Explored physics engines (Cannon.js and Rapier)

## Next Steps for Learning

When extending this boilerplate, consider:

1. **Textures & Normal Maps** - Add textures and normal maps for realistic surfaces
2. **Post-Processing** - Implement effects like bloom, depth of field, or color grading
3. **Particle Systems** - Create dynamic particle effects for visual feedback
4. **Skeletal Animation** - Load and play animations from GLTF models
5. **Audio Integration** - Add spatial audio that responds to object positions
6. **Advanced Physics** - Implement constraints, joints, and complex interactions
7. **Custom Shaders** - Create custom vertex and fragment shaders for unique effects
8. **Performance Optimization** - Profile and optimize for target devices

## Contributing

Feel free to fork, modify, and improve this boilerplate for your projects. The educational aspect of this project means contributions that clarify concepts or add well-documented examples are especially valuable.

---

**Happy coding!** 🚀
