import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Interactive colorful WebGL 3D stage powered by Three.js.
 * Renders multi-hued 3D geometric sculptures, orbiting rings, and colorful particles
 * that respond smoothly to pointer parallax.
 */
export default function CinemaStage3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(54, width / height, 0.1, 100);
    camera.position.z = 11.5;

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

    // Rich colorful studio lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.85));

    const crimsonLight = new THREE.PointLight(0xff3b5c, 48, 34);
    crimsonLight.position.set(5, 5, 6);
    scene.add(crimsonLight);

    const goldLight = new THREE.PointLight(0xfbbf24, 42, 34);
    goldLight.position.set(-6, -2, 6);
    scene.add(goldLight);

    const emeraldLight = new THREE.PointLight(0x10b981, 36, 32);
    emeraldLight.position.set(1, -5, 5);
    scene.add(emeraldLight);

    const magentaLight = new THREE.PointLight(0xe879f9, 30, 30);
    magentaLight.position.set(-4, 5, 4);
    scene.add(magentaLight);

    // Vibrant 3D sculptural objects distributed around the stage
    const torusKnotGeo = new THREE.TorusKnotGeometry(1.55, 0.38, 130, 22);
    const torusKnotMat = new THREE.MeshStandardMaterial({
      color: 0xff4d6d,
      emissive: 0x590d22,
      roughness: 0.22,
      metalness: 0.72
    });
    const torusKnot = new THREE.Mesh(torusKnotGeo, torusKnotMat);
    torusKnot.position.set(4.5, 1.4, -1.8);
    group.add(torusKnot);

    const wireCageGeo = new THREE.IcosahedronGeometry(2.6, 1);
    const wireCageMat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      wireframe: true,
      transparent: true,
      opacity: 0.32
    });
    const wireCage = new THREE.Mesh(wireCageGeo, wireCageMat);
    wireCage.position.set(4.5, 1.4, -1.8);
    group.add(wireCage);

    const crystalGeo = new THREE.OctahedronGeometry(0.95, 0);
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x064e3b,
      roughness: 0.18,
      metalness: 0.8
    });
    const crystal = new THREE.Mesh(crystalGeo, crystalMat);
    crystal.position.set(-5.2, 2.5, -2.0);
    group.add(crystal);

    const ringGeo = new THREE.TorusGeometry(1.15, 0.16, 18, 54);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0x78350f,
      roughness: 0.25,
      metalness: 0.72
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.set(-3.4, -3.1, -1.4);
    group.add(ringMesh);

    const gemGeo = new THREE.DodecahedronGeometry(0.85, 0);
    const gemMat = new THREE.MeshStandardMaterial({
      color: 0xd946ef,
      emissive: 0x581c87,
      roughness: 0.2,
      metalness: 0.75
    });
    const gemMesh = new THREE.Mesh(gemGeo, gemMat);
    gemMesh.position.set(0.6, 3.4, -2.6);
    group.add(gemMesh);

    // Colorful 3D floating particle galaxy
    const particleCount = 260;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0xff3b5c),
      new THREE.Color(0xfbbf24),
      new THREE.Color(0x10b981),
      new THREE.Color(0xff6b35),
      new THREE.Color(0xe879f9),
      new THREE.Color(0x2dd4bf)
    ];

    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 15;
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
      size: 0.105,
      vertexColors: true,
      transparent: true,
      opacity: 0.9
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

      torusKnot.rotation.x = t * 0.25;
      torusKnot.rotation.y = t * 0.36;
      wireCage.rotation.x = -t * 0.15;
      wireCage.rotation.y = -t * 0.22;

      crystal.rotation.y = t * 0.65;
      crystal.position.y = 2.5 + Math.sin(t * 1.4) * 0.38;

      ringMesh.rotation.x = t * 0.5;
      ringMesh.rotation.z = t * 0.32;

      gemMesh.rotation.x = t * 0.4;
      gemMesh.rotation.y = -t * 0.5;
      gemMesh.position.y = 3.4 + Math.cos(t * 1.1) * 0.3;

      particles.rotation.y = t * 0.035;

      group.rotation.y += (pointer.x * 0.22 - group.rotation.y) * 0.045;
      group.rotation.x += (pointer.y * 0.14 - group.rotation.x) * 0.045;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      torusKnotGeo.dispose();
      torusKnotMat.dispose();
      wireCageGeo.dispose();
      wireCageMat.dispose();
      crystalGeo.dispose();
      crystalMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      gemGeo.dispose();
      gemMat.dispose();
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
