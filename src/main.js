import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// Get container element
const container = document.getElementById('scene-container');

// Create scene
const scene = new THREE.Scene();

// Set background color
scene.background = new THREE.Color(0x8fbcd4);

// Create camera
const fov = 45;
const aspect = container.clientWidth / container.clientHeight;
const near = 0.1;
const far = 100;
const camera = new THREE.PerspectiveCamera(fov, aspect, near, far);

// every object is initially created at ( 0, 0, 0 )
// move the camera back so we can view the scene
camera.position.set(0, 1.2, 3.2);
camera.lookAt(0, 0, 0);

// add lights
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(2, 3, 4);
scene.add(ambientLight, directionalLight);

// load a glb model
const loader = new GLTFLoader();
const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath('/draco/');
loader.setDRACOLoader(dracoLoader);
loader.load('./assets/head.glb', (gltf) => {

    const root = gltf.scene;
    scene.add(root);

});

// add orbit controls
const controls = new OrbitControls(camera, container);
controls.target.set(0, 1, 0);
controls.update();

// create the renderer
const renderer = new THREE.WebGLRenderer();

// next, set the renderer to the same size as our container element
renderer.setSize(container.clientWidth, container.clientHeight);

// finally, set the pixel ratio so that our scene will look good on HiDPI displays
renderer.setPixelRatio(window.devicePixelRatio);

// create an animation loop
renderer.setAnimationLoop(animate);

// add the automatically created <canvas> element to the page
container.append(renderer.domElement);

// render, or 'create a still image', of the scene
renderer.render(scene, camera);

// animation

function animate(time) {

    renderer.render(scene, camera);

}