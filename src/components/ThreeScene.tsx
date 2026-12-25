import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type * as THREE from 'three';

function seeded(index: number, salt = 1) {
  const value = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

export default function ThreeScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [supported, setSupported] = useState(() => window.matchMedia('(max-width: 767px)').matches === false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    // Defer WebGL setup until the main thread is idle so the Three.js scene
    // does not compete with first paint and the LCP element.
    const start = async () => {
      const isMobile = window.matchMedia('(max-width: 767px)').matches;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // The 3D hero scene is decorative and heavy; on small screens it dominates
      // main-thread work (TBT/LCP), so render the CSS fallback and skip three.js.
      if (isMobile) {
        if (!cancelled) setSupported(false);
        return;
      }

      // Destructured so the bundler can drop the parts of three.js we don't use.
      const {
        BoxGeometry,
        BufferAttribute,
        BufferGeometry,
        Float32BufferAttribute,
        Group,
        IcosahedronGeometry,
        LineBasicMaterial,
        LineSegments,
        Mesh,
        MeshBasicMaterial,
        PerspectiveCamera,
        Points,
        PointsMaterial,
        Scene,
        SphereGeometry,
        TorusGeometry,
        Vector2,
        Vector3,
        WebGLRenderer,
        SRGBColorSpace,
      } = await import('three');
      if (cancelled) return;

      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2', { alpha: true, antialias: true }) ?? canvas.getContext('webgl', { alpha: true, antialias: true });
      if (!gl) {
        if (!cancelled) setSupported(false);
        return;
      }

      const renderer = new WebGLRenderer({ canvas, context: gl, alpha: true, antialias: !isMobile });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 1.5));
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = SRGBColorSpace;
      mount.appendChild(renderer.domElement);

      const scene = new Scene();
    const camera = new PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0.1, 9.2);

    const root = new Group();
    root.rotation.set(-0.08, -0.25, 0.02);
    scene.add(root);

    const nodeGroup = new Group();
    root.add(nodeGroup);

    const nodeCount = isMobile ? 18 : 30;
    const nodePositions: THREE.Vector3[] = [];
    const nodeMeshes: THREE.Mesh[] = [];
    const nodeGeometry = new SphereGeometry(isMobile ? 0.045 : 0.055, 12, 12);
    const nodeMaterial = new MeshBasicMaterial({ color: 0x2563eb, transparent: true, opacity: 0.82 });
    const secondaryNodeMaterial = new MeshBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.52 });

    for (let i = 0; i < nodeCount; i += 1) {
      const radius = 1.7 + seeded(i, 2) * 1.2;
      const theta = seeded(i, 3) * Math.PI * 2;
      const phi = Math.acos(2 * seeded(i, 4) - 1);
      const position = new Vector3(
        radius * Math.sin(phi) * Math.cos(theta) * 1.18,
        radius * Math.cos(phi) * 0.78,
        radius * Math.sin(phi) * Math.sin(theta) * 0.65,
      );
      nodePositions.push(position);

      const mesh = new Mesh(nodeGeometry, i % 4 === 0 ? secondaryNodeMaterial : nodeMaterial);
      mesh.position.copy(position);
      mesh.scale.setScalar(i % 7 === 0 ? 1.7 : 1);
      mesh.userData.baseY = position.y;
      mesh.userData.phase = seeded(i, 5) * Math.PI * 2;
      nodeMeshes.push(mesh);
      nodeGroup.add(mesh);
    }

    const linePositions: number[] = [];
    for (let i = 0; i < nodePositions.length; i += 1) {
      for (let j = i + 1; j < nodePositions.length; j += 1) {
        const distance = nodePositions[i].distanceTo(nodePositions[j]);
        if (distance < (isMobile ? 1.55 : 1.45)) {
          linePositions.push(...nodePositions[i].toArray(), ...nodePositions[j].toArray());
        }
      }
    }

    const lineGeometry = new BufferGeometry();
    lineGeometry.setAttribute('position', new Float32BufferAttribute(linePositions, 3));
    const lineMaterial = new LineBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.26 });
    const lines = new LineSegments(lineGeometry, lineMaterial);
    nodeGroup.add(lines);

    const coreGeometry = new IcosahedronGeometry(1.15, 1);
    const coreMaterial = new MeshBasicMaterial({ color: 0x2563eb, wireframe: true, transparent: true, opacity: 0.17 });
    const core = new Mesh(coreGeometry, coreMaterial);
    core.position.set(0.25, 0, -0.2);
    root.add(core);

    const ringGeometry = new TorusGeometry(1.72, 0.012, 6, 110);
    const ringMaterial = new MeshBasicMaterial({ color: 0x64748b, wireframe: true, transparent: true, opacity: 0.24 });
    const ring = new Mesh(ringGeometry, ringMaterial);
    ring.rotation.set(1.15, 0.2, 0.4);
    ring.position.set(0.2, 0, -0.35);
    root.add(ring);

    const cubeGeometry = new BoxGeometry(0.82, 0.82, 0.82, 2, 2, 2);
    const cubeMaterial = new MeshBasicMaterial({ color: 0x2563eb, wireframe: true, transparent: true, opacity: 0.2 });
    const cube = new Mesh(cubeGeometry, cubeMaterial);
    cube.position.set(2.55, -1.55, 0.25);
    cube.rotation.set(0.55, 0.8, 0.2);
    root.add(cube);

    const particleCount = isMobile ? 65 : 120;
    const particleArray = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      particleArray[i * 3] = (seeded(i, 8) - 0.5) * 8;
      particleArray[i * 3 + 1] = (seeded(i, 9) - 0.5) * 5.8;
      particleArray[i * 3 + 2] = (seeded(i, 10) - 0.5) * 3.5;
    }
    const particleGeometry = new BufferGeometry();
    particleGeometry.setAttribute('position', new BufferAttribute(particleArray, 3));
    const particleMaterial = new PointsMaterial({ color: 0x2563eb, size: 0.022, transparent: true, opacity: 0.34, sizeAttenuation: true });
    const particles = new Points(particleGeometry, particleMaterial);
    root.add(particles);

    const pointer = new Vector2(0, 0);
    const pointerTarget = new Vector2(0, 0);
    const onPointerMove = (event: PointerEvent) => {
      if (isMobile) return;
      const rect = mount.getBoundingClientRect();
      pointerTarget.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerTarget.y = -((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const onPointerLeave = () => pointerTarget.set(0, 0);
    mount.addEventListener('pointermove', onPointerMove, { passive: true });
    mount.addEventListener('pointerleave', onPointerLeave, { passive: true });

    const resize = () => {
      const width = Math.max(1, mount.clientWidth);
      const height = Math.max(1, mount.clientHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      // Resizing clears the canvas, so repaint even when the loop is not running.
      renderer.render(scene, camera);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    resize();

    let frameId = 0;
    let time = 0;
    let lastFrame = 0;

    const render = (now: number) => {
      // Clamp the step so the scene resumes smoothly after being paused.
      time += Math.min((now - lastFrame) / 1000, 0.1);
      lastFrame = now;
      pointer.lerp(pointerTarget, 0.035);
      root.rotation.y = -0.25 + time * 0.018 + pointer.x * 0.025;
      root.rotation.x = -0.08 + pointer.y * 0.055;
      root.position.x = pointer.x * 0.13;
      root.position.y = pointer.y * 0.08;
      core.rotation.x = time * 0.08;
      core.rotation.y = time * 0.11;
      ring.rotation.z = 0.4 + time * 0.035;
      cube.rotation.x = 0.55 + time * 0.08;
      cube.rotation.y = 0.8 + time * 0.12;
      particles.rotation.y = -time * 0.008;

      nodeMeshes.forEach((mesh) => {
        mesh.position.y = mesh.userData.baseY + Math.sin(time * 0.55 + mesh.userData.phase) * 0.045;
      });

      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(render);
    };

      // Only animate while the hero is on screen. rAF already stops in hidden tabs.
      const visibilityObserver = new IntersectionObserver(([entry]) => {
        window.cancelAnimationFrame(frameId);
        if (entry.isIntersecting && !reducedMotion) frameId = window.requestAnimationFrame(render);
      });
      visibilityObserver.observe(mount);

      cleanup = () => {
        window.cancelAnimationFrame(frameId);
        resizeObserver.disconnect();
        visibilityObserver.disconnect();
        mount.removeEventListener('pointermove', onPointerMove);
        mount.removeEventListener('pointerleave', onPointerLeave);
        nodeGeometry.dispose();
        nodeMaterial.dispose();
        secondaryNodeMaterial.dispose();
        lineGeometry.dispose();
        lineMaterial.dispose();
        coreGeometry.dispose();
        coreMaterial.dispose();
        ringGeometry.dispose();
        ringMaterial.dispose();
        cubeGeometry.dispose();
        cubeMaterial.dispose();
        particleGeometry.dispose();
        particleMaterial.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    };

    const run = () => {
      start().catch(() => {
        if (!cancelled) setSupported(false);
      });
    };

    const requestIdle: typeof window.requestIdleCallback | undefined = window.requestIdleCallback?.bind(window);
    if (requestIdle) {
      const idleId = requestIdle(run, { timeout: 2000 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback?.(idleId);
        cleanup?.();
      };
    }
    const timerId = window.setTimeout(run, 0);
    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
      cleanup?.();
    };
  }, []);

  if (!supported) {
    return (
      <div className="scene-fallback" role="img" aria-label="Abstract connected technology network">
        <span className="fallback-orbit fallback-orbit-one" />
        <span className="fallback-orbit fallback-orbit-two" />
        {Array.from({ length: 11 }).map((_, index) => (
          <span key={index} className="fallback-node" style={{ '--i': index } as CSSProperties} />
        ))}
      </div>
    );
  }

  return <div ref={mountRef} className="three-scene" role="img" aria-label="Interactive abstract network representing artificial intelligence, connected devices, and digital creation" />;
}
