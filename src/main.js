import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { PointerLockControls } from 'three/examples/jsm/controls/PointerLockControls.js';

let moveForward = false;
let moveBackward = false;
let moveLeft = false;
let moveRight = false;
const velocity = new THREE.Vector3();
const direction = new THREE.Vector3();
const clock = new THREE.Clock(); 

async function init() {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.body.appendChild(renderer.domElement);

  const controls = new PointerLockControls(camera, renderer.domElement);
  const blocker = document.getElementById('blocker');
  const instructions = document.getElementById('instructions');

  instructions.addEventListener('click', function () {
    controls.lock();
  });

  controls.addEventListener('lock', function () {
    blocker.style.display = 'none';
  });

  controls.addEventListener('unlock', function () {
    blocker.style.display = 'block';
  });

  camera.position.set(0, 5, 10);

  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);
  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
  directionalLight.position.set(5, 5, 5);
  scene.add(directionalLight);

  const loader = new GLTFLoader();
  const gltf = await loader.loadAsync('Orange_problem_ishani_with_grills1.glb');
  scene.add(gltf.scene);

  document.addEventListener('keydown', (event) => {
    switch (event.code) {
        case 'KeyS':
            moveForward = true;
            break;
        case 'KeyD':
            moveLeft = true;
            break;
        case 'KeyW':
            moveBackward = true;
            break;
        case 'KeyA':
            moveRight = true;
            break;
    }
});

document.addEventListener('keyup', (event) => {
    switch (event.code) {
        case 'KeyS':
            moveForward = false;
            break;
        case 'KeyD':
            moveLeft = false;
            break;
        case 'KeyW':
            moveBackward = false;
            break;
        case 'KeyA':
            moveRight = false;
            break;
    }
});

function animate() {
    requestAnimationFrame(animate);
    const delta = clock.getDelta();

    if (controls.isLocked) {
      const moveSpeed = 400.0;
      velocity.x -= velocity.x * 10.0 * delta;
      velocity.z -= velocity.z * 10.0 * delta;
      
      direction.z = Number(moveForward) - Number(moveBackward);
      direction.x = Number(moveRight) - Number(moveLeft);
      direction.normalize();

      if (moveForward || moveBackward) velocity.z -= direction.z * moveSpeed * delta;
      if (moveLeft || moveRight) velocity.x -= direction.x * moveSpeed * delta;

      controls.moveRight(velocity.x * delta);
      controls.moveForward(velocity.z * delta);
    }
    renderer.render(scene, camera);
}

animate();
}

init().catch(err => console.error(err));

