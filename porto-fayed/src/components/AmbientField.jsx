import { useEffect, useRef } from 'react';

const POINT_COUNT = 160;

function createField(canvas, THREE) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: 'low-power',
    });
  } catch {
    return () => {};
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
  camera.position.set(0, 0, 7);

  const positions = new Float32Array(POINT_COUNT * 3);
  for (let index = 0; index < POINT_COUNT; index += 1) {
    positions[index * 3] = (Math.random() - 0.5) * 14;
    positions[index * 3 + 1] = (Math.random() - 0.5) * 10;
    positions[index * 3 + 2] = (Math.random() - 0.5) * 4;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: 0xb8ff2c,
    size: 0.032,
    transparent: true,
    opacity: 0.48,
    depthWrite: false,
    sizeAttenuation: true,
  });

  const points = new THREE.Points(geometry, material);
  scene.add(points);

  let frame = 0;
  let disposed = false;
  let currentScroll = 0;
  let pointerX = 0;
  let pointerY = 0;
  let targetPointerX = 0;
  let targetPointerY = 0;

  const resize = () => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    if (reduceMotion) renderer.render(scene, camera);
  };

  const renderFrame = () => {
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const targetScroll = Math.min(window.scrollY / maxScroll, 1);
    currentScroll += (targetScroll - currentScroll) * 0.06;
    pointerX += (targetPointerX - pointerX) * 0.04;
    pointerY += (targetPointerY - pointerY) * 0.04;

    points.rotation.z = currentScroll * 0.45;
    points.rotation.y = pointerX * 0.16;
    points.rotation.x = pointerY * 0.1;
    points.position.y = currentScroll * 0.7;

    const values = geometry.attributes.position.array;
    for (let index = 1; index < values.length; index += 3) {
      values[index] += 0.0014;
      if (values[index] > 5) values[index] = -5;
    }
    geometry.attributes.position.needsUpdate = true;

    renderer.render(scene, camera);
  };

  const loop = () => {
    if (disposed) return;
    if (!document.hidden) renderFrame();
    frame = window.requestAnimationFrame(loop);
  };

  const handlePointerMove = (event) => {
    targetPointerX = (event.clientX / window.innerWidth - 0.5) * 2;
    targetPointerY = (event.clientY / window.innerHeight - 0.5) * 2;
  };

  resize();
  window.addEventListener('resize', resize);

  if (reduceMotion) {
    renderer.render(scene, camera);
  } else {
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    frame = window.requestAnimationFrame(loop);
  }

  return () => {
    disposed = true;
    if (frame) window.cancelAnimationFrame(frame);
    window.removeEventListener('resize', resize);
    window.removeEventListener('pointermove', handlePointerMove);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  };
}

export default function AmbientField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let cancelled = false;
    let disposeField = () => {};

    import('three')
      .then((THREE) => {
        if (cancelled) return;
        disposeField = createField(canvas, THREE);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      disposeField();
    };
  }, []);

  return <canvas ref={canvasRef} className="ambient-field" aria-hidden="true" />;
}
