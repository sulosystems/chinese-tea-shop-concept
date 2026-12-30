// The 3D gaiwan. Scrolling moves through 5 moments: dry leaf, tumble, water, steep, pour.
(async () => {
const root = document.documentElement;
try {
  const THREE = await import("three");
  const canvas = document.getElementById("scene");
  const story = document.getElementById("story");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x3f6652, 1.7));
  const sun = new THREE.DirectionalLight(0xfff4e0, 2.1);
  sun.position.set(4, 7, 5); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03;
  scene.add(sun);
  const world = new THREE.Group(); scene.add(world);

  const porcelain = new THREE.MeshPhysicalMaterial({ color: 0xf4f7f2, roughness: 0.18, clearcoat: 1, side: THREE.DoubleSide });
  const cobalt = new THREE.MeshStandardMaterial({ color: 0x1f4e79, roughness: 0.3 });
  const lathe = (pts) => {
    const m = new THREE.Mesh(new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(...p)), 72), porcelain);
    m.castShadow = m.receiveShadow = true; return m;
  };
  const ring = (r, y, t = 0.025) => {
    const m = new THREE.Mesh(new THREE.TorusGeometry(r, t, 8, 72), cobalt);
    m.rotation.x = Math.PI / 2; m.position.y = y; return m;
  };

  // gaiwan: saucer, bowl, lid
  const gaiwan = new THREE.Group(); world.add(gaiwan);
  const saucer = lathe([[0, -0.12], [0.9, -0.12], [1.5, 0.08], [1.72, 0.2], [1.66, 0.22], [1.4, 0.12], [0.85, -0.02], [0, -0.02]]);
  saucer.position.y = -0.95; world.add(saucer);
  const bowl = new THREE.Group(); gaiwan.add(bowl);
  bowl.add(lathe([[0, -0.9], [0.62, -0.9], [0.66, -0.78], [0.98, -0.45], [1.18, 0.05], [1.34, 0.55], [1.28, 0.58], [1.1, 0.05], [0.9, -0.42], [0.55, -0.7], [0, -0.74]]));
  bowl.add(ring(1.325, 0.55), ring(1.205, 0.1, 0.016), ring(0.665, -0.78, 0.016));
  const lid = new THREE.Group();
  lid.add(lathe([[1.16, 0], [1.05, 0.16], [0.75, 0.33], [0.36, 0.42], [0.3, 0.55], [0.36, 0.6], [0, 0.6]]), ring(1.12, 0.05, 0.018), ring(0.33, 0.57, 0.018));
  gaiwan.add(lid);

  // liquor inside the bowl
  const tea = new THREE.MeshPhysicalMaterial({ color: 0xc9b23c, transparent: true, opacity: 0.82, roughness: 0.05 });
  const surface = new THREE.Mesh(new THREE.CircleGeometry(1, 64), tea);
  surface.rotation.x = -Math.PI / 2; bowl.add(surface);

  // water stream
  const water = new THREE.MeshPhysicalMaterial({ color: 0xcfeaf2, transparent: true, opacity: 0.55, roughness: 0.02 });
  const stream = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.7, 3.3, 0), new THREE.Vector3(-0.8, 2.7, 0), new THREE.Vector3(-0.35, 1.5, 0), new THREE.Vector3(-0.25, -0.2, 0),
  ]), 48, 0.075, 12), water);
  world.add(stream);

  // tasting cup and the pour into it
  const cup = new THREE.Group();
  cup.add(lathe([[0, 0], [0.36, 0], [0.4, 0.08], [0.55, 0.5], [0.6, 0.72], [0.55, 0.73], [0.48, 0.45], [0.33, 0.14], [0, 0.12]]), ring(0.575, 0.72, 0.018));
  const cupTea = new THREE.Mesh(new THREE.CircleGeometry(0.5, 48), tea);
  cupTea.rotation.x = -Math.PI / 2; cup.add(cupTea); world.add(cup);
  const pour = new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(0.84, 0.56, 0), new THREE.Vector3(1.38, 0.48, 0), new THREE.Vector3(1.42, -0.55, 0)), 32, 0.055, 10), tea);
  world.add(pour);

  // leaves
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.2); shape.quadraticCurveTo(0.13, -0.02, 0, 0.22); shape.quadraticCurveTo(-0.11, 0, 0, -0.2);
  const N = 170;
  const leaves = new THREE.InstancedMesh(new THREE.ShapeGeometry(shape, 6),
    new THREE.MeshStandardMaterial({ roughness: 0.75, side: THREE.DoubleSide }), N);
  leaves.frustumCulled = false; world.add(leaves);
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const L = Array.from({ length: N }, () => ({ a: rnd() * 6.283, r: Math.sqrt(rnd()), h: rnd(), s: 0.7 + rnd() * 0.7, spin: rnd() * 6.283 }));
  L.forEach((_, i) => leaves.setColorAt(i, new THREE.Color().setHSL(0.24 + rnd() * 0.09, 0.45 + rnd() * 0.2, 0.16 + rnd() * 0.18)));

  // steam
  const dot = document.createElement("canvas"); dot.width = dot.height = 64;
  const g = dot.getContext("2d"), grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,255,255,.8)"); grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad; g.fillRect(0, 0, 64, 64);
  const steamMap = new THREE.CanvasTexture(dot);
  const steam = Array.from({ length: 26 }, () => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: steamMap, transparent: true, depthWrite: false }));
    world.add(s); return { s, o: rnd(), x: rnd() - 0.5, z: rnd() - 0.5 };
  });

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: 0.18 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -1.08; ground.receiveShadow = true; world.add(ground);

  // drag to turn
  let yaw = 0, pitch = 0, drag = null;
  canvas.addEventListener("pointerdown", (e) => { drag = [e.clientX, e.clientY]; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointermove", (e) => {
    if (!drag) return;
    yaw += (e.clientX - drag[0]) * 0.008;
    pitch = THREE.MathUtils.clamp(pitch + (e.clientY - drag[1]) * 0.004, -0.25, 0.6);
    drag = [e.clientX, e.clientY];
  });
  canvas.addEventListener("pointerup", () => (drag = null));
  canvas.addEventListener("pointercancel", () => (drag = null));
  document.getElementById("resetView").onclick = () => { yaw = pitch = 0; };

  let narrow = false;
  function size() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    narrow = w <= 820;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // shift the object right on desktop, up on phones, so text has room
    camera.setViewOffset(w, h, narrow ? 0 : -w * 0.23, narrow ? h * 0.2 : 0, w, h);
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(size).observe(canvas); size();

  const ease = (a, b, v) => THREE.MathUtils.smoothstep(v, a, b);
  const mix = THREE.MathUtils.lerp;
  const dummy = new THREE.Object3D();
  const leafColor = new THREE.Color();
  let p = 0, visible = true;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(story);

  renderer.setAnimationLoop((ms) => {
    if (!visible) return;
    const time = calm ? 0 : ms / 1000;
    const r = story.getBoundingClientRect();
    const target = THREE.MathUtils.clamp(-r.top / (r.height - innerHeight), 0, 1) * 4; // 0..4
    p = calm ? target : mix(p, target, 0.09);

    const tumble = ease(0.15, 1, p) * (1 - ease(1.45, 2.05, p));
    const fill = ease(1.55, 2.4, p) * (1 - 0.6 * ease(3.35, 4, p));
    const closed = ease(2.45, 2.95, p) * (1 - ease(3.15, 3.45, p));
    const pouring = ease(3.35, 3.65, p);

    // lid: off to the side, over the bowl, then tipped back to pour
    lid.position.set(mix(1.1, 0, closed), mix(-0.8, 0.58, closed) + Math.sin(closed * Math.PI) * 1.2, mix(-1.7, 0, closed));
    if (pouring > 0) lid.position.lerp(new THREE.Vector3(-0.22, 0.62, 0), pouring);
    lid.rotation.z = -0.06 * pouring;
    gaiwan.rotation.z = -0.55 * pouring;
    gaiwan.position.set(-0.55 * pouring, 0.75 * pouring, 0);

    const level = mix(-0.66, 0.32, fill);
    const radius = THREE.MathUtils.clamp(0.62 + (level + 0.65) * 0.55, 0.3, 1.18);
    surface.position.y = level; surface.scale.setScalar(radius); surface.visible = fill > 0.02;
    tea.color.set(0xc9b23c).lerp(leafColor.set(0x9c7a14), ease(2.4, 3.2, p) * 0.6);

    const flow = ease(1.55, 1.75, p) * (1 - ease(2.25, 2.45, p));
    stream.visible = flow > 0.01; stream.scale.z = flow; water.opacity = 0.55 * flow;

    cup.position.set(mix(4.2, 1.4, ease(2.9, 3.4, p)), -1.06, 0);
    cup.visible = p > 2.9;
    cupTea.position.y = mix(0.14, 0.62, ease(3.5, 4, p));
    cupTea.scale.setScalar(mix(0.65, 1.03, ease(3.5, 4, p)));
    cupTea.visible = p > 3.5;
    pour.visible = p > 3.55;

    L.forEach((l, i) => {
      // resting heap (dry) or floating on the liquor (wet)
      const rr = l.r * mix(0.74, radius * 0.74, fill);
      const a = l.a + (fill > 0 ? time * 0.25 * fill : 0);
      let x = Math.cos(a) * rr, z = Math.sin(a) * rr;
      let y = mix(-0.42 + (1 - l.r * l.r) * (0.35 + l.h * 0.75), level + 0.02 - (i % 3 ? l.h * 0.25 : 0), fill);
      const ta = l.a + time * 0.6 + l.h * 7, tr = 0.3 + l.r * 1.1;
      x = mix(x, Math.cos(ta) * tr, tumble);
      z = mix(z, Math.sin(ta) * tr, tumble);
      y = mix(y, 0.3 + ((l.h * 3 - time * 0.22 + 30) % 3), tumble);
      if (i % 3 === 0 && closed > 0.5) y = level - 0.05;
      dummy.position.set(x, y, z).applyEuler(gaiwan.rotation).add(gaiwan.position);
      dummy.rotation.set(mix(-1.45 + l.h * 0.5, l.spin + time, tumble), l.spin * tumble, l.spin);
      dummy.scale.setScalar(l.s);
      dummy.updateMatrix(); leaves.setMatrixAt(i, dummy.matrix);
    });
    leaves.instanceMatrix.needsUpdate = true;

    const heat = ease(1.7, 2.2, p);
    steam.forEach((s) => {
      const t = (s.o + time * 0.13) % 1;
      s.s.position.set(s.x * 1.3 + Math.sin(t * 5 + s.o * 9) * 0.18, 0.6 + t * 2.1, s.z);
      s.s.scale.setScalar(0.25 + t * 0.8);
      s.s.material.opacity = heat * (1 - pouring) * Math.sin(t * Math.PI) * 0.3;
    });

    world.rotation.y = yaw + (calm ? 0 : Math.sin(time * 0.25) * 0.12);
    const dist = (narrow ? 13.5 : 11) + tumble * 1.6;
    const elev = 0.42 + pitch + ease(0.2, 1, p) * 0.06;
    camera.position.set(0, Math.sin(elev) * dist, Math.cos(elev) * dist);
    camera.lookAt(narrow ? 0.2 * pouring : -0.15 * pouring, 0.15 + tumble * 0.7, 0);
    renderer.render(scene, camera);
  });
} catch (err) {
  console.warn("3D scene unavailable:", err);
  root.classList.add("no3d");
}
})();
