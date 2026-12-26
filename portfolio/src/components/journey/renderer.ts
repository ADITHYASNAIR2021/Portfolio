import * as T from "three";
import { buildModels } from "./models";

const pause = () => new Promise<void>((resolve) => setTimeout(resolve));

// Run a builder in short slices so scrolling and taps stay responsive meanwhile.
async function inSlices<R>(steps: Generator<void, R>) {
  let mark = performance.now();
  for (;;) {
    const step = steps.next();
    if (step.done) return step.value;
    if (performance.now() - mark > 6) {
      await pause();
      mark = performance.now();
    }
  }
}

function lowPower() {
  const { hardwareConcurrency = 8, deviceMemory = 8 } =
    navigator as Navigator & { deviceMemory?: number };
  return (
    matchMedia("(pointer: coarse)").matches ||
    hardwareConcurrency <= 4 ||
    deviceMemory <= 4
  );
}

export async function createRenderer(
  canvas: HTMLCanvasElement,
  gl: WebGL2RenderingContext,
) {
  const low = lowPower();
  const renderer = new T.WebGLRenderer({
    canvas,
    context: gl,
    antialias: true,
    alpha: true,
  });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-3.7, 3.7, 3.2, -3.2, 0.1, 40);
  camera.position.set(0, 6.9, 13);
  camera.lookAt(0, 1, 0);
  const key = new T.DirectionalLight(0xffefd9, 2.1);
  key.position.set(-4, 8, 4);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(low ? 512 : 1024);
  Object.assign(key.shadow.camera, {
    left: -4,
    right: 4,
    top: 4,
    bottom: -4,
    near: 0.1,
    far: 18,
  });
  key.shadow.normalBias = 0.02;
  key.shadow.bias = -0.0004;
  const fill = new T.DirectionalLight(0xffe3ad, 1.55);
  fill.position.set(4, 5, -4);
  scene.add(new T.HemisphereLight(0xfff9ee, 0xc9e4ff, 1.7), key, fill);
  const world = new T.Group();
  scene.add(world);
  const angles = [-0.27, -0.57, 0.38];
  const scenes: { group: T.Group; base: T.Mesh; detail: T.Mesh }[] = [];
  for (const build of buildModels) {
    const { base, detail } = await inSlices(build());
    const group = new T.Group();
    group.add(base, detail);
    world.add(group);
    scenes.push({ group, base, detail });
    await pause();
  }
  // Compile while the still image is showing, so the first drawn frame is quick.
  await renderer.compileAsync(scene, camera);

  let ready = false;
  let start = 0;
  let dirty = false;
  let visible = false;
  let current = 0,
    turn = 0,
    tilt = 0;
  let targetTurn = 0,
    targetTilt = 0;
  let quality = low ? 1.5 : 1.9;
  let last = 0,
    slow = 0;

  // Lower the resolution if consecutive frames keep missing their slot.
  function govern(time: number) {
    const gap = time - last;
    last = time;
    if (gap > 120) return;
    slow = Math.max(0, slow + (gap > 24 ? 1 : -1));
    if (slow > 24 && quality > 1) {
      slow = 0;
      quality = Math.max(1, quality - 0.4);
      size();
    }
  }
  function render(time: number) {
    if (!dirty || !visible || gl.isContextLost()) return;
    dirty = false;
    govern(time);
    if (!start) start = time;
    const t = Math.min((time - start) / 4500, 1);
    const ripple = Math.sin(t * Math.PI * 6) * Math.sin(t * Math.PI);
    turn += (targetTurn - turn) * 0.14;
    tilt += (targetTilt - tilt) * 0.14;
    const moving =
      Math.abs(targetTurn - turn) + Math.abs(targetTilt - tilt) > 0.001;
    // The two neighbouring islands orbit past each other between chapters.
    scenes.forEach(({ group }, i) => {
      const d = current - i;
      const distance = Math.abs(d);
      const phase = T.MathUtils.smoothstep(distance, 0.11, 0.89);
      // Reaches zero early, so the last of a leaving island does not linger as a speck.
      const scale = Math.max(0, 1 - phase * 1.25);
      group.visible = scale > 0;
      if (!group.visible) return;
      group.scale.setScalar(scale);
      group.position.set(-Math.sign(d) * 3.42 * phase, phase * 0.8, 0);
      group.rotation.set(tilt, angles[i] + turn + d * 1.25, 0);
    });
    scenes[0].detail.position.set(
      Math.min(current, 0.5) * 0.75,
      0.012 + ripple * 0.022,
      1.02,
    );
    scenes[0].detail.rotation.set(
      0.015 * ripple,
      0.08 + current * 0.23,
      0.012 * ripple,
    );
    scenes[1].detail.position.z = -0.14 + Math.sin((current - 1) * 6) * 0.28;
    scenes[2].detail.rotation.y = -1.24 + (current - 2);
    renderer.shadowMap.needsUpdate = true;
    renderer.render(scene, camera);
    if (!ready) {
      canvas.dataset.ready = "true";
      ready = true;
    }
    if (moving || (t < 1 && current < 0.4)) request();
  }
  function request() {
    dirty = true;
  }
  function size() {
    if (!canvas.clientWidth) return;
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    renderer.setPixelRatio(
      Math.min(Math.max(1.4, devicePixelRatio), quality, 1200 / w),
    );
    renderer.setSize(w, h, false);
    camera.top = (3.7 * h) / w;
    camera.bottom = -camera.top;
    camera.updateProjectionMatrix();
    request();
  }
  const resize = new ResizeObserver(size);
  resize.observe(canvas);
  const view = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      request();
    },
    { rootMargin: "160px" },
  );
  view.observe(canvas);
  const reset = () => {
    targetTurn = 0;
    targetTilt = 0;
    request();
  };
  function point(e: PointerEvent) {
    if (e.pointerType === "touch" && !e.isPrimary) return;
    const bounds = canvas.getBoundingClientRect();
    targetTurn = ((e.clientX - bounds.left) / bounds.width - 0.5) * 1.75;
    targetTilt = ((e.clientY - bounds.top) / bounds.height - 0.5) * 0.32;
    request();
  }
  function lost() {
    ready = false;
    delete canvas.dataset.ready;
  }
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", request);
  canvas.addEventListener("pointermove", point);
  canvas.addEventListener("pointerleave", reset);
  canvas.addEventListener("pointercancel", reset);
  return {
    draw(value: number) {
      // Rest on each miniature and swap quickly between them, so a reader never
      // stops on a tiny leftover of the neighbour.
      const from = Math.floor(value);
      current = from + T.MathUtils.smootherstep(value - from, 0.24, 0.76);
      request();
    },
    /** Called once per GSAP tick, after the scroll position has been applied. */
    tick: render,
    dispose() {
      view.disconnect();
      resize.disconnect();
      canvas.removeEventListener("pointermove", point);
      canvas.removeEventListener("pointerleave", reset);
      canvas.removeEventListener("pointercancel", reset);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", request);
      delete canvas.dataset.ready;
      scenes.forEach(({ base, detail }) => {
        for (const mesh of [base, detail]) {
          mesh.geometry.dispose();
          (mesh.material as T.Material).dispose();
        }
      });
      key.shadow.dispose();
      renderer.dispose();
    },
  };
}
