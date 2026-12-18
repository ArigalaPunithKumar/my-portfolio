import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Interactive WebGL 3D cinema stage powered by Three.js.
 * Renders floating vibrant geometric artifacts and warm cinema embers
 * that smoothly respond to cursor parallax.
 */
export default function CinemaStage3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 100);
    camera.position.z = 11;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
      });
    } catch {
      return undefined;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Warm vibrant cinema lights (crimson, gold, emerald)
    const ambient = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambient);

    const crimsonLight = new THREE.PointLight(0xe50914, 38, 30);
    crimsonLight.position.set(5, 4, 6);
    scene.add(crimsonLight);

    const goldLight = new THREE.PointLight(0xf59e0b, 30, 30);
    goldLight.position.set(-6, -3, 5);
    scene.add(goldLight);

    const emeraldLight = new THREE.PointLight(0x10b981, 22, 28);
    emeraldLight.position.set(2, -5, 4);
    scene.add(emeraldLight);

    // Hero 3D sculptural artifacts on the right side of the stage
    const primaryGeo = new THREE.TorusKnotGeometry(1.75, 0.42, 140, 24);
    const primaryMat = new THREE.MeshStandardMaterial({
      color: 0xe50914,
      emissive: 0x45060b,
      roughness: 0.25,
      metalness: 0.72,
      wireframe: false
    });
    const primaryMesh = new THREE.Mesh(primaryGeo, primaryMat);
    primaryMesh.position.set(3.4, 0.3, -0.5);
    group.add(primaryMesh);

    const cageGeo = new THREE.IcosahedronGeometry(2.85, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      wireframe: true,
      transparent: true,
      opacity: 0.24
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    cageMesh.position.set(3.4, 0.3, -0.5);
    group.add(cageMesh);

    const orbGeo = new THREE.OctahedronGeometry(0.75, 0);
    const orbMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x063b29,
      roughness: 0.2,
      metalness: 0.8
    });
    const orbMesh = new THREE.Mesh(orbGeo, orbMat);
    orbMesh.position.set(-4.6, 2.3, -2.5);
    group.add(orbMesh);

    const coralRingGeo = new THREE.TorusGeometry(0.95, 0.14, 16, 48);
    const coralRingMat = new THREE.MeshStandardMaterial({
      color: 0xff5e3a,
      emissive: 0x4d1508,
      roughness: 0.3,
      metalness: 0.65
    });
    const coralRing = new THREE.Mesh(coralRingGeo, coralRingMat);
    coralRing.position.set(0.2, -2.8, -1.8);
    group.add(coralRing);

    // Colorful cinema dust/ember particle field
    const particleCount = 190;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0xe50914),
      new THREE.Color(0xf59e0b),
      new THREE.Color(0x10b981),
      new THREE.Color(0xff5e3a),
      new THREE.Color(0xf43f5e)
    ];

    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.85
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let frameId;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      primaryMesh.rotation.x = t * 0.22;
      primaryMesh.rotation.y = t * 0.34;
      cageMesh.rotation.x = -t * 0.14;
      cageMesh.rotation.y = -t * 0.2;

      orbMesh.rotation.y = t * 0.6;
      orbMesh.position.y = 2.3 + Math.sin(t * 1.3) * 0.35;

      coralRing.rotation.x = t * 0.45;
      coralRing.rotation.z = t * 0.3;

      particles.rotation.y = t * 0.03;

      // Smooth mouse parallax
      group.rotation.y += (pointer.x * 0.18 - group.rotation.y) * 0.04;
      group.rotation.x += (pointer.y * 0.12 - group.rotation.x) * 0.04;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      primaryGeo.dispose();
      primaryMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      orbGeo.dispose();
      orbMat.dispose();
      coralRingGeo.dispose();
      coralRingMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="cinema-stage-3d" aria-hidden="true" />;
}
