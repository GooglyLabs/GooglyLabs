import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface CrystalPart {
  mesh: THREE.Mesh;
  edges: THREE.LineSegments;
}

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl =
      probeCanvas.getContext('webgl2') ||
      (probeCanvas.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) return true;

    const debugExt = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererString = String(
      gl.getParameter(debugExt ? debugExt.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || '',
    );
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererString);
  } catch {
    return true;
  }
}

interface HeroCrystal3DProps {
  ariaLabel?: string;
}

export function HeroCrystal3D({
  ariaLabel = 'Interactive 3D obsidian and neon-green wireframe geometric crystal structure',
}: HeroCrystal3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.style.touchAction = 'pan-y';
    canvas.setAttribute('aria-label', ariaLabel);
    container.appendChild(canvas);

    const scene = new THREE.Scene();

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);
    renderer.setSize(width, height, false);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 6.2);
    camera.lookAt(0, 0, 0);

    // Procedural Studio Environment Map for crisp obsidian facet reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnvironment = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnvironment, 0.04);
    scene.environment = envTarget.texture;
    roomEnvironment.dispose();
    pmremGenerator.dispose();

    // 3-Point Studio + Emerald Rim Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x052e16, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf8fafc, 2.1);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimGreenLight = new THREE.PointLight(0x39ff14, 4.5, 16, 1.5);
    rimGreenLight.position.set(-3.2, -1.8, 2.8);
    scene.add(rimGreenLight);

    const topAccentLight = new THREE.PointLight(0x22c55e, 3.2, 14, 1.5);
    topAccentLight.position.set(2.8, 3.4, -2.5);
    scene.add(topAccentLight);

    // Track geometries & materials for clean disposal
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const coreObsidianMat = new THREE.MeshPhysicalMaterial({
      color: 0x070b0f,
      roughness: 0.24,
      metalness: 0.88,
      clearcoat: 0.9,
      clearcoatRoughness: 0.16,
      flatShading: true,
    });
    const matteObsidianMat = new THREE.MeshStandardMaterial({
      color: 0x0b1117,
      roughness: 0.54,
      metalness: 0.62,
      flatShading: true,
    });
    const neonEdgeMat = new THREE.LineBasicMaterial({
      color: 0x39ff14,
      transparent: true,
      opacity: 0.94,
    });
    const emeraldEdgeMat = new THREE.LineBasicMaterial({
      color: 0x22c55e,
      transparent: true,
      opacity: 0.78,
    });
    const outerFrameEdgeMat = new THREE.LineBasicMaterial({
      color: 0x39ff14,
      transparent: true,
      opacity: 0.36,
    });
    materials.push(
      coreObsidianMat,
      matteObsidianMat,
      neonEdgeMat,
      emeraldEdgeMat,
      outerFrameEdgeMat,
    );

    const createFacetedPart = (
      geometry: THREE.BufferGeometry,
      meshMat: THREE.Material,
      edgeMat: THREE.LineBasicMaterial,
    ): CrystalPart => {
      geometries.push(geometry);
      const mesh = new THREE.Mesh(geometry, meshMat);
      const edgeGeo = new THREE.EdgesGeometry(geometry, 1);
      geometries.push(edgeGeo);
      const edges = new THREE.LineSegments(edgeGeo, edgeMat);
      edges.scale.setScalar(1.003);
      mesh.add(edges);
      return { mesh, edges };
    };

    // Root crystal assembly group
    const crystalGroup = new THREE.Group();
    scene.add(crystalGroup);

    // 1. Primary Core: Dark Obsidian Octahedron
    const corePart = createFacetedPart(
      new THREE.OctahedronGeometry(1.18, 0),
      coreObsidianMat,
      neonEdgeMat,
    );
    crystalGroup.add(corePart.mesh);

    // 2 & 3. Interlocking Counter-Rotated Matte Pyramids (Tetrahedrons)
    const upperPyramid = createFacetedPart(
      new THREE.TetrahedronGeometry(1.22, 0),
      matteObsidianMat,
      emeraldEdgeMat,
    );
    upperPyramid.mesh.position.set(0, 0.18, 0);
    upperPyramid.mesh.rotation.set(Math.PI * 0.18, Math.PI * 0.25, Math.PI * 0.12);
    crystalGroup.add(upperPyramid.mesh);

    const lowerPyramid = createFacetedPart(
      new THREE.TetrahedronGeometry(1.22, 0),
      matteObsidianMat,
      neonEdgeMat,
    );
    lowerPyramid.mesh.position.set(0, -0.18, 0);
    lowerPyramid.mesh.rotation.set(-Math.PI * 0.82, -Math.PI * 0.25, Math.PI * 0.12);
    crystalGroup.add(lowerPyramid.mesh);

    // 4. Secondary Intersecting Horizontal Obsidian Prism
    const crossOctahedron = createFacetedPart(
      new THREE.OctahedronGeometry(0.95, 0),
      coreObsidianMat,
      emeraldEdgeMat,
    );
    crossOctahedron.mesh.scale.set(1.38, 0.72, 1.38);
    crossOctahedron.mesh.rotation.set(0.32, Math.PI / 4, -0.22);
    crystalGroup.add(crossOctahedron.mesh);

    // 5. Outer Geometric Wireframe Octahedron Cage
    const outerCageGeo = new THREE.OctahedronGeometry(1.78, 0);
    const outerCageEdgesGeo = new THREE.EdgesGeometry(outerCageGeo, 1);
    geometries.push(outerCageGeo, outerCageEdgesGeo);
    const outerCage = new THREE.LineSegments(outerCageEdgesGeo, outerFrameEdgeMat);
    outerCage.rotation.set(0.25, 0.4, 0.15);
    crystalGroup.add(outerCage);

    // 6-9. Four Orbiting Satellite Crystal Shards
    const shardPositions: Array<[number, number, number]> = [
      [1.75, 0.95, 0.45],
      [-1.7, -0.85, 0.55],
      [1.35, -1.15, -0.85],
      [-1.4, 1.1, -0.75],
    ];
    const satelliteGroup = new THREE.Group();
    crystalGroup.add(satelliteGroup);

    const shards: THREE.Mesh[] = shardPositions.map(([x, y, z], idx) => {
      const shardPart = createFacetedPart(
        new THREE.TetrahedronGeometry(0.26, 0),
        idx % 2 === 0 ? coreObsidianMat : matteObsidianMat,
        idx % 2 === 0 ? neonEdgeMat : emeraldEdgeMat,
      );
      shardPart.mesh.position.set(x, y, z);
      shardPart.mesh.rotation.set(idx * 0.8, idx * 1.1, idx * 0.5);
      satelliteGroup.add(shardPart.mesh);
      return shardPart.mesh;
    });

    // Subtle mouse-tilt state (desktop mouse pointer only)
    let targetTiltX = 0;
    let targetTiltY = 0;
    let currentTiltX = 0;
    let currentTiltY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || prefersReducedMotion) return;
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetTiltY = THREE.MathUtils.clamp(nx, -1, 1) * 0.34;
      targetTiltX = THREE.MathUtils.clamp(ny, -1, 1) * 0.24;
    };

    const handlePointerLeave = () => {
      targetTiltX = 0;
      targetTiltY = 0;
    };

    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerleave', handlePointerLeave);

    // Responsive ResizeObserver
    const handleResize = () => {
      if (!container) return;
      const nextW = Math.max(container.clientWidth, 1);
      const nextH = Math.max(container.clientHeight, 1);
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH, false);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Pre-compile shaders on hardware GPUs
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // WebGL Context Loss & Restore Safety
    let contextLost = false;
    let frameId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed || contextLost) return;
        const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const clock = new THREE.Clock();

    const tick = () => {
      if (disposed || contextLost) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        // Exponentially damped desktop mouse tilt
        currentTiltX = THREE.MathUtils.damp(currentTiltX, targetTiltX, 5, delta);
        currentTiltY = THREE.MathUtils.damp(currentTiltY, targetTiltY, 5, delta);

        // Smooth continuous rotation + gentle floating motion
        crystalGroup.rotation.y = elapsed * 0.28 + currentTiltY;
        crystalGroup.rotation.x = Math.sin(elapsed * 0.45) * 0.1 + currentTiltX;
        crystalGroup.position.y = Math.sin(elapsed * 1.1) * 0.11;

        // Subtle counter-rotation of outer wireframe cage and satellite shards
        outerCage.rotation.y = -elapsed * 0.18;
        outerCage.rotation.z = elapsed * 0.1;

        satelliteGroup.rotation.y = -elapsed * 0.22;
        for (let i = 0; i < shards.length; i++) {
          const shard = shards[i];
          shard.rotation.x += delta * (0.45 + i * 0.08);
          shard.rotation.y += delta * (0.35 + i * 0.06);
        }
      }

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      }
    };

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      contextLost = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
    };

    const handleContextRestored = () => {
      contextLost = false;
      clock.start();
      tick();
    };

    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    // Start render loop (or single static frame if reduced motion)
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);

      geometries.forEach((geo) => geo.dispose());
      materials.forEach((mat) => mat.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  if (webglUnavailable) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-2xl border border-white/10 bg-[#0B101B] p-8 text-center">
        <div className="space-y-3">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#39FF14]/40 bg-[#0A1410]">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <polygon
                points="16,3 28,16 16,29 4,16"
                stroke="#39FF14"
                strokeWidth="1.5"
                fill="#0B101B"
              />
              <polygon points="16,8 23,16 16,24 9,16" stroke="#22C55E" strokeWidth="1.2" />
            </svg>
          </div>
          <p className="text-xs font-medium tracking-wider text-slate-400">
            GooglyLabs Digital Architecture
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="h-full w-full touch-pan-y select-none"
      aria-label={ariaLabel}
    />
  );
}
