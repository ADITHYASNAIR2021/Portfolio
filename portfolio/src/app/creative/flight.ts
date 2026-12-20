import * as T from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

// The core is rendered in camera space. Two warped bands pass above and
// below a dark sphere, with thin, turbulent filaments in the accretion disk.
const smooth = T.MathUtils.smoothstep;
function singularity() {
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      time: { value: 0 },
      intensity: { value: 0 },
      aspect: { value: 1 },
      radius: { value: 1 },
      passage: { value: 0 },
      phase: { value: 0 },
    },
    vertexShader: `varying vec2 loc;
    void main(){loc=uv;gl_Position=vec4(position.xy*2.,0.,1.);}`,
    fragmentShader: `varying vec2 loc;
    uniform float time,intensity,aspect,radius,passage,phase;
    // Radial streaks travel out from the vanishing point in logarithmic depth.
    vec3 tunnel(vec2 q) {
      float d=max(.001,length(q));
      float theta=atan(q.y,q.x);
      float z=log(d);
      float a=theta+.28*z+.65*phase;
      float arc=sin(3.*a+sin(6.*a+z*2.)*.7+sin(z*4.-phase*8.)*.2);
      float ripple=sin(22.*z-94.*phase+arc*3.);
      vec3 tint=mix(vec3(.18,.48,1.),vec3(1.,.43,.14),smoothstep(-.2,.7,sin(a*2.+.8)));
      float lane=fract((theta+.17*phase)/6.283185)*402.;
      float seed=fract(sin(floor(lane)*17.45)*954.3);
      float streak=pow(max(0.,1.-abs(fract(lane)-.5)*2.),6.);
      float pulse=fract(z*.38-phase*(2.+seed)+seed*14.);
      float rays=streak*seed*seed*smoothstep(.55,.97,pulse)*(1.-smoothstep(.97,1.,pulse));
      float veil=exp(-abs(arc)*3.)*(.26+.11*ripple)+.05;
      float glint=exp(-abs(arc)*24.)*pow(max(ripple,0.),3.);
      float exitLight=exp(-abs(phase-.672)*26.);
      return tint*(veil+glint+1.7*rays)*smoothstep(.04,.7,d)
        +vec3(.52,.75,1.)*exitLight*(2.8*exp(-3.5*d)+.6*exp(-abs(q.y)*75.));
    }
    void main(){
     vec2 q=(loc-.5)*2.*vec2(max(aspect,1.),max(1./aspect,1.));
     vec2 p=q/radius;
     if (passage==0. && length(p)>1.) discard;
     p=mat2(.98,-.2,.2,.98)*p;
     float r=length(p);
     float a=atan(p.y,p.x);
     float core=.287;
     float ring=abs(r-core);
     float falloff=exp(-ring*13.);
     float bend=.32*exp(-p.x*p.x*10.);
     float h=p.y-bend;
     float outer=length(vec2(p.x,h*4.1));
     float strands=.8+.12*sin(99.*outer+sin(17.*outer+time*.3)*3.+time)+.08*sin(210.*outer-time);
     float disk=exp(-abs(h)*18.)*(1.-smoothstep(.22,1.,outer))*strands;
     float underside=exp(-abs(p.y+.29*exp(-p.x*p.x*9.))*64.)*(1.-smoothstep(.1,.84,r));
     float flux=(.8+.2*sin(a*5.+time*.35)+.08*sin(a*17.-time))*falloff;
     vec3 light=vec3(.11,.34,.88)*(flux+.4*exp(-3.*r));
     light+=vec3(.45,.78,1.)*(exp(-ring*108.)*1.4+.65*underside);
     light+=vec3(1.,.52,.21)*(disk*2.6+falloff*.48);
     light+=vec3(1.,.88,.73)*exp(-abs(h)*75.)*(1.-smoothstep(.25,.9,r));
     light*=smoothstep(core-.015,core+.005,r);
     float opacity=(1.-smoothstep(.62,1.,r))*intensity;
     if(passage>0.){
       light=light*opacity+tunnel(q)*passage;
       opacity=max(opacity,passage);
     }
     gl_FragColor=vec4(light,opacity);
    }`,
  });
  const mesh = new T.Mesh(new T.PlaneGeometry(1, 1), material);
  return mesh;
}

function space(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: false, powerPreference: "low-power" });
  if (!gl) return;
  const renderer = new T.WebGLRenderer({ canvas, context: gl, alpha: true });
  const world = new T.Scene();
  const camera = new T.PerspectiveCamera(56, 1, 0.1, 120);
  const positions = new Float32Array(3300 * 3);
  const colors = new Float32Array(positions.length);
  for (let i = 0; i < positions.length; i += 3) {
    positions[i] = (Math.random() - 0.5) * 108;
    positions[i + 1] = (Math.random() - 0.5) * 82;
    positions[i + 2] = -Math.random() * 79;
    const strength = Math.random() ** 3 * 0.83 + 0.14;
    colors[i] = strength * 0.65;
    colors[i + 1] = strength * 0.85;
    colors[i + 2] = strength;
  }
  const debug = gl.getExtension("WEBGL_debug_renderer_info");
  const software =
    debug && /swiftshader|llvmpipe|software/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL));
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new T.BufferAttribute(colors, 3));
  const stars = new T.Points(
    geometry,
    new T.PointsMaterial({ vertexColors: true, size: 0.042, transparent: true, depthWrite: false }),
  );
  const core = singularity();
  core.frustumCulled = false;
  core.renderOrder = 1;
  world.add(stars, core);
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(
      Math.min(devicePixelRatio, w < 760 ? 1.25 : 1.5, (software ? 910 : 1800) / Math.max(w, h)),
    );
    renderer.setSize(w, h, false);
  }
  resize();
  return {
    resize,
    render(t: number, progress: number, x: number, y: number, open: number) {
      const approach = smooth(progress, 0.04, 0.61);
      const crossing = smooth(progress, 0.38, 0.585) * (1 - smooth(progress, 0.68, 0.86));
      camera.position.z = 12 - approach * 44 - progress * 9;
      stars.position.x = x * 1.5;
      stars.position.y = y * 1.4;
      stars.rotation.z = t * 0.008 + approach * 0.48 + progress * 0.21;
      stars.material.opacity = 0.45 + 0.5 * approach - smooth(progress, 1, 2) * 0.54;
      const u = core.material.uniforms;
      u.aspect.value = camera.aspect;
      u.phase.value = progress;
      u.time.value = t + progress * 5;
      u.passage.value = crossing;
      // Move the event horizon beyond the corners, then reveal the far side.
      const span = Math.hypot(camera.aspect, 1) / Math.min(1, camera.aspect);
      u.radius.value =
        progress < 0.64
          ? 0.16 +
            0.82 * smooth(progress, 0.1, 0.39) +
            span * 3.65 * Math.pow(T.MathUtils.clamp((progress - 0.29) / 0.315, 0, 1), 2.5)
          : 0.14 + (0.58 + 0.025 * Math.sin(t * 0.52)) * smooth(progress, 0.65, 0.96);
      u.intensity.value =
        progress < 0.64 ? smooth(progress, 0.09, 0.24) * (1 - smooth(progress, 0.57, 0.64)) : open;
      core.visible = u.intensity.value + crossing > 0.001;
      renderer.render(world, camera);
    },
    dispose() {
      geometry.dispose();
      stars.material.dispose();
      core.geometry.dispose();
      core.material.dispose();
      renderer.dispose();
    },
  };
}

export function fly(root: HTMLElement, arrive: (i: number) => void) {
  const cards = Array.from(root.querySelectorAll<HTMLElement>(".memory"));
  const cloud = root.querySelector<HTMLElement>(".cloud")!;
  const stage = root.querySelector<HTMLElement>(".universe")!;
  let field: ReturnType<typeof space>;
  try {
    field = space(root.querySelector("canvas")!);
  } catch {
    field = undefined;
  }
  // Equal spacing around a tilted great circle keeps every target available
  // even on the narrowest screens. Depth controls card scale and lighting.
  const locations = cards.map((_, i) => {
    const a = (i * Math.PI * 2) / cards.length;
    return new T.Vector3(Math.sin(a), Math.cos(a), 0);
  });
  const projected = new T.Vector3(),
    rotation = new T.Euler();
  let w = 0,
    h = 0,
    rx = 0,
    ry = 0,
    rate = 0,
    latitude = 0,
    pitch = 0;
  let x = 0,
    y = 0,
    targetX = 0,
    targetY = 0,
    frame = 0,
    last = 0,
    t = 0;
  function resize() {
    w = stage.clientWidth;
    h = stage.clientHeight;
    rx = Math.min(w * (w < 900 ? 0.318 : 0.327), h * 0.57);
    ry = Math.min(h * 0.26, w * 0.59);
    field?.resize();
  }
  const size = new ResizeObserver(resize);
  size.observe(stage);
  resize();
  // A single scroll notch and a touch fling should both get the full crossing.
  const trip = root.querySelector<HTMLElement>(".trip")!;
  const lastStop = trip.children.length - 1;
  let dest = T.MathUtils.clamp(Math.round(scrollY / stage.clientHeight), 0, lastStop);
  const value = { position: dest };
  let tween: gsap.core.Tween | undefined;
  const controller = ScrollTrigger.create({
    trigger: trip,
    start: "top top",
    end: "bottom bottom",
    onUpdate(self) {
      const next = Math.round(self.progress * lastStop);
      if (next === dest) return;
      dest = next;
      tween?.kill();
      const distance = Math.abs(dest - value.position);
      const throughCore = Math.min(dest, value.position) < 1 && field;
      if (distance > 1.1 || distance < 0.01) {
        value.position = dest;
        delete root.dataset.transit;
        arrive(dest);
        return;
      }
      root.dataset.transit = String(dest);
      tween = gsap.to(value, {
        position: dest,
        duration: Math.max(0.25, distance * (throughCore ? 2.82 : 0.9)),
        ease: throughCore ? (p: number) => p + 0.3 * p * (1 - p) * (2 * p - 1) : "sine.inOut",
        onComplete() {
          delete root.dataset.transit;
          arrive(dest);
        },
      });
    },
  });
  function point(event: PointerEvent) {
    targetX = event.clientX / w - 0.5;
    targetY = event.clientY / h - 0.5;
  }
  function reset() {
    targetX = 0;
    targetY = 0;
  }
  function rotate(dt: number, travel: number) {
    if (!cloud.querySelector(":hover, :focus-visible")) rate += dt * 0.098;
    pitch += (latitude - pitch) * Math.min(1, dt * 8);
    rotation.set(0.48 + Math.sin(pitch) * 0.22 - y * 0.29, -0.28 + x * 0.34, -rate - travel * 3.1, "YXZ");
    cards.forEach((card, i) => {
      const p = projected.copy(locations[i]).applyEuler(rotation);
      const emerge = smooth(travel, (field ? -0.31 : -0.6) + (i % 3) * 0.035, -0.06 + (i % 3) * 0.03);
      const scale = (emerge * (1 + smooth(travel, 0, 0.65) * 0.6)) / (1 - p.z * (w < 900 ? 0.16 : 0.23));
      const factor = (p.z + 1) / 2;
      const span = Math.hypot(p.x, p.y);
      const radius = emerge * (1 + 0.58 * smooth(travel, 0, 0.65));
      const cx = (radius * rx * p.x) / span,
        cy = (-radius * ry * p.y) / span;
      card.style.transform =
        "translate(-50%,-50%) translate3d(" +
        cx +
        "px," +
        cy +
        "px,0) perspective(850px) rotateY(" +
        -p.x * 32 +
        "deg) rotateX(" +
        -p.y * 20 +
        "deg) scale(" +
        scale +
        ")";
      card.style.zIndex = String(Math.round(factor * 100));
      card.style.setProperty("--shade", String(0.5 + factor * 0.5));
    });
  }
  function paint(now: number) {
    frame = 0;
    if (document.hidden) return;
    if (
      now - last <
      (root.dataset.transit !== undefined || (value.position === 1 && root.dataset.grid === "false")
        ? 15
        : 30)
    ) {
      frame = requestAnimationFrame(paint);
      return;
    }
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (root.dataset.reading === "true") return;
    t += dt;
    x += (targetX - x) * dt * 6;
    y += (targetY - y) * dt * 6;
    const position = value.position;
    const travel = position - 1;
    const open = smooth(position, field ? 0.705 : 0.4, 0.94) * (1 - smooth(position, 1.06, 1.65));
    const profile = smooth(position, 1.29, 1.94) * (1 - smooth(position, 2.04, 2.64));
    const far = smooth(position, 2.29, 3);
    root.style.setProperty("--near", String(1 - smooth(position, 0, field ? 0.24 : 0.55)));
    root.style.setProperty("--ground", String(1 - smooth(position, 0.03, 0.35) + far));
    root.style.setProperty("--far", String(far));
    root.style.setProperty("--profile", String(profile));
    root.style.setProperty("--orbit", String(open));
    root.style.setProperty("--travel", String(position / lastStop));
    root.style.setProperty("--fly", String(Math.min(position, 2)));
    root.style.setProperty("--mx", String(x));
    root.style.setProperty("--my", String(y));
    if (open > 0.01 && root.dataset.grid === "false") rotate(dt, travel);
    field?.render(t, position, x, y, root.dataset.grid === "false" ? open : 0);
    frame = requestAnimationFrame(paint);
  }
  const reader = new MutationObserver(wake);
  reader.observe(root, { attributes: true, attributeFilter: ["data-reading"] });
  function wake() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  root.dataset.flight = field ? "webgl" : "css";
  window.addEventListener("pointermove", point, { passive: true });
  document.addEventListener("pointerleave", reset);
  document.addEventListener("visibilitychange", wake);
  wake();
  return {
    drag(dx: number, dy: number) {
      rate += (dx / Math.max(1, rx)) * 1.7;
      latitude += (dy / Math.max(1, ry)) * 1.45;
    },
    spin(sign: number) {
      rate += sign * 0.52;
    },
    dispose() {
      cancelAnimationFrame(frame);
      size.disconnect();
      reader.disconnect();
      window.removeEventListener("pointermove", point);
      document.removeEventListener("pointerleave", reset);
      document.removeEventListener("visibilitychange", wake);
      controller.kill();
      tween?.kill();
      delete root.dataset.transit;
      field?.dispose();
      delete root.dataset.flight;
      for (const name of ["--profile", "--ground", "--fly", "--mx", "--my", "--orbit", "--near", "--far"])
        root.style.removeProperty(name);
    },
  };
}
