import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { furnish } from "./roomFurniture";
import "./room3d.css";

// The product photo cropped to the rug's shape, turned when the rug lies landscape.
function rugCanvas(img, width, depth) {
  const k = 1024 / Math.max(width, depth);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(width * k);
  canvas.height = Math.round(depth * k);
  const g = canvas.getContext("2d");
  const turn = width > depth !== img.width > img.height;
  const [w, h] = turn ? [canvas.height, canvas.width] : [canvas.width, canvas.height];
  const fit = Math.max(w / img.width, h / img.height);
  g.translate(canvas.width / 2, canvas.height / 2);
  if (turn) g.rotate(Math.PI / 2);
  g.drawImage(img, (-img.width * fit) / 2, (-img.height * fit) / 2, img.width * fit, img.height * fit);
  return canvas;
}

export default function Room3D({ room, index, rugWidth, rugDepth, photo, label }) {
  const stage = useRef(null);
  const api = useRef(null);
  const [error, setError] = useState("");

  // Renderer, camera and controls are created once.
  useEffect(() => {
    const host = stage.current;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true }); }
    catch { setError("3D view is not supported in this browser."); return undefined; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#ece5da");
    scene.add(new THREE.HemisphereLight("#ffffff", "#b9a68c", 2));
    const sun = new THREE.DirectionalLight("#fff4e2", 1.4);
    sun.position.set(220, 520, 300);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -450, right: 450, top: 450, bottom: -450, far: 1400 });
    scene.add(sun);

    const floor = new THREE.Mesh(new THREE.CircleGeometry(900, 64), new THREE.MeshStandardMaterial({ color: "#d6c1a0" }));
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const camera = new THREE.PerspectiveCamera(38, 1.5, 10, 4000);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableZoom = false; // the mouse wheel keeps scrolling the page
    controls.maxPolarAngle = Math.PI * 0.46; // never below the floor
    controls.minPolarAngle = 0.15;
    renderer.domElement.style.touchAction = "pan-y"; // vertical swipe still scrolls on phones

    const draw = () => renderer.render(scene, camera);
    controls.addEventListener("change", draw);
    const watch = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      api.current?.frame();
    });
    api.current = { scene, camera, controls, draw, frame: () => draw() };
    watch.observe(host);
    return () => {
      watch.disconnect();
      controls.dispose();
      floor.geometry.dispose();
      floor.material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
      api.current = null;
    };
  }, []);

  // Rug and furniture are rebuilt when the room or size changes.
  useEffect(() => {
    const view = api.current;
    if (!view) return undefined;
    const group = new THREE.Group();
    const add = (geometry, material, x, y, z) => {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(x, y, z);
      mesh.castShadow = mesh.receiveShadow = true;
      group.add(mesh);
      return mesh;
    };
    const parts = furnish(room, index, rugWidth, rugDepth);
    for (const p of parts) add(new RoundedBoxGeometry(p.w, p.h, p.d, 3, Math.min(5, p.w / 4, p.h / 4, p.d / 4)), new THREE.MeshStandardMaterial({ color: p.c, roughness: 0.85 }), p.x, p.y + p.h / 2, p.z);

    const rugMaterial = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 1 });
    const rug = add(new THREE.PlaneGeometry(rugWidth, rugDepth), rugMaterial, 0, 1, 0);
    rug.rotation.x = -Math.PI / 2;
    rug.castShadow = false;
    view.scene.add(group);

    let alive = true;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (!alive) return;
      rugMaterial.map = new THREE.CanvasTexture(rugCanvas(img, rugWidth, rugDepth));
      rugMaterial.map.colorSpace = THREE.SRGBColorSpace;
      rugMaterial.map.anisotropy = 8;
      rugMaterial.needsUpdate = true;
      setError("");
      view.draw();
    };
    img.onerror = () => alive && setError("The rug photo could not be loaded. Please refresh the page.");
    // A separate URL stops the browser reusing the copy it cached without CORS for the <img> tag.
    img.src = photo.startsWith("http") ? photo + (photo.includes("?") ? "&" : "?") + "view=3d" : photo;

    // Fit everything on screen from any angle.
    const bounds = new THREE.Box3().setFromObject(group);
    const centre = bounds.getCenter(new THREE.Vector3());
    // Height counts too, so a tall counter or door is not cut off.
    const radius = bounds.getSize(new THREE.Vector3()).length() / 2;
    view.frame = () => {
      const half = THREE.MathUtils.degToRad(view.camera.fov / 2);
      const narrow = Math.atan(Math.tan(half) * view.camera.aspect);
      const distance = (radius * 0.92) / Math.sin(Math.min(half, narrow));
      const direction = view.camera.position.clone().sub(view.controls.target);
      if (!direction.lengthSq()) direction.set(0.35, 0.65, 1);
      view.controls.target.copy(centre);
      view.camera.position.copy(view.controls.target).add(direction.setLength(distance));
      view.controls.update();
      view.draw();
    };
    view.frame();

    return () => {
      alive = false;
      view.scene.remove(group);
      group.traverse((o) => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose(); });
    };
  }, [room, index, rugWidth, rugDepth, photo]);

  const turn = (angle) => {
    const view = api.current;
    if (!view) return;
    view.camera.position.sub(view.controls.target).applyAxisAngle(new THREE.Vector3(0, 1, 0), angle).add(view.controls.target);
    view.controls.update();
  };
  const zoom = (factor) => {
    const view = api.current;
    if (!view) return;
    view.camera.zoom = Math.min(2.2, Math.max(0.7, view.camera.zoom * factor));
    view.camera.updateProjectionMatrix();
    view.draw();
  };

  return (
    <div className="r3d">
      <div ref={stage} className="r3d-stage" role="img" aria-label={label}>{error && <p className="r3d-error">{error}</p>}</div>
      <div className="r3d-bar">
        <span>Drag to see it from all sides (360°)</span>
        <button type="button" aria-label="Turn left" onClick={() => turn(-Math.PI / 4)}>⟲</button>
        <button type="button" aria-label="Turn right" onClick={() => turn(Math.PI / 4)}>⟳</button>
        <button type="button" aria-label="Zoom out" onClick={() => zoom(1 / 1.2)}>−</button>
        <button type="button" aria-label="Zoom in" onClick={() => zoom(1.2)}>+</button>
      </div>
    </div>
  );
}
