import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import Stats from 'three/addons/libs/stats.module.js'
import { Pane, type BindingParams } from 'tweakpane'
import './style.css'

const POS_CONFIG = {
  min: -5,
  max: 5,
  step: 0.1
} as BindingParams

const scene = new THREE.Scene()
scene.add(new THREE.AxesHelper(5))

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
camera.position.set(1, 2, 3)

const renderer = new THREE.WebGLRenderer({ antialias: true })
renderer.setSize(window.innerWidth, window.innerHeight)
document.body.appendChild(renderer.domElement)

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
})

new OrbitControls(camera, renderer.domElement)

const geometry = new THREE.BoxGeometry()
const material = new THREE.MeshNormalMaterial({ wireframe: true })

const cube = new THREE.Mesh(geometry, material)
scene.add(cube)

const stats = new Stats()
document.body.appendChild(stats.dom)

const pane = new Pane()

const cubeFolder = pane.addFolder({ title: 'Cube'})
cubeFolder.addBinding(cube, 'visible')

const positionFolder = cubeFolder.addFolder({ title: 'Position'})
positionFolder.addBinding(cube.position, 'x', POS_CONFIG)
positionFolder.addBinding(cube.position, 'y', POS_CONFIG)
positionFolder.addBinding(cube.position, 'z', POS_CONFIG)

// const rotationFolder = cubeFolder.addFolder('Rotation')
// rotationFolder.add(cube.rotation, 'x', 0, Math.PI * 2)
// rotationFolder.add(cube.rotation, 'y', 0, Math.PI * 2)
// rotationFolder.add(cube.rotation, 'z', 0, Math.PI * 2)
// rotationFolder.open()

// const scaleFolder = cubeFolder.addFolder('Scale')
// scaleFolder.add(cube.scale, 'x', -5, 5)
// scaleFolder.add(cube.scale, 'y', -5, 5)
// scaleFolder.add(cube.scale, 'z', -5, 5)
// scaleFolder.open()

function animate() {
  requestAnimationFrame(animate)

  renderer.render(scene, camera)

  stats.update()
}

animate()