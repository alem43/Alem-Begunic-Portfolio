import { Camera, Geometry, Mesh, Program, Renderer } from "ogl";

const vertex = /* glsl */ `
  attribute vec3 position;
  attribute vec4 random;

  uniform mat4 modelMatrix;
  uniform mat4 viewMatrix;
  uniform mat4 projectionMatrix;
  uniform float uTime;
  uniform float uSpread;
  uniform float uBaseSize;

  varying vec4 vRandom;

  void main() {
    vRandom = random;
    vec3 pos = position * uSpread;
    pos.z *= 10.0;
    vec4 mPos = modelMatrix * vec4(pos, 1.0);
    float t = uTime;
    mPos.x += sin(t * random.z + 6.28 * random.w) * mix(0.1, 1.5, random.x);
    mPos.y += sin(t * random.y + 6.28 * random.x) * mix(0.1, 1.5, random.w);
    mPos.z += sin(t * random.w + 6.28 * random.y) * mix(0.1, 1.5, random.z);
    vec4 mvPos = viewMatrix * mPos;
    gl_PointSize = (uBaseSize * (1.0 + (random.x - 0.5))) / length(mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const fragment = /* glsl */ `
  precision highp float;
  uniform vec3 uColor;
  varying vec4 vRandom;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.35, d) * mix(0.35, 0.9, vRandom.y);
    gl_FragColor = vec4(uColor, alpha);
  }
`;

function readInk(): [number, number, number] {
  const probe = document.createElement("span");
  probe.style.color = "var(--ink)";
  document.body.append(probe);
  const [r = 255, g = 255, b = 255] = getComputedStyle(probe).color.match(/\d+/g)?.map(Number) ?? [];
  probe.remove();
  return [r / 255, g / 255, b / 255];
}

export function mountParticles(host: HTMLElement) {
  const small = innerWidth < 768;
  const count = small ? 70 : 150;
  const dpr = Math.min(devicePixelRatio, 1.5);

  const renderer = new Renderer({ dpr, alpha: true, depth: false, antialias: false });
  const gl = renderer.gl;
  gl.clearColor(0, 0, 0, 0);
  host.append(gl.canvas);

  const camera = new Camera(gl, { fov: 15 });
  camera.position.set(0, 0, 20);

  const positions = new Float32Array(count * 3);
  const randoms = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    let x: number, y: number, z: number, len: number;
    do {
      x = Math.random() * 2 - 1;
      y = Math.random() * 2 - 1;
      z = Math.random() * 2 - 1;
      len = x * x + y * y + z * z;
    } while (len > 1 || len === 0);
    const r = Math.cbrt(Math.random());
    positions.set([x * r, y * r, z * r], i * 3);
    randoms.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4);
  }

  const program = new Program(gl, {
    vertex,
    fragment,
    uniforms: {
      uTime: { value: 0 },
      uSpread: { value: 12 },
      uBaseSize: { value: (small ? 90 : 150) * dpr },
      uColor: { value: readInk() },
    },
    transparent: true,
    depthTest: false,
  });

  const mesh = new Mesh(gl, {
    mode: gl.POINTS,
    geometry: new Geometry(gl, {
      position: { size: 3, data: positions },
      random: { size: 4, data: randoms },
    }),
    program,
  });

  const resize = () => {
    renderer.setSize(host.clientWidth, host.clientHeight);
    camera.perspective({ aspect: gl.canvas.width / gl.canvas.height });
  };
  new ResizeObserver(resize).observe(host);
  resize();

  const pointer = { x: 0, y: 0 };
  window.addEventListener(
    "pointermove",
    (e) => {
      pointer.x = (e.clientX / innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / innerHeight) * 2 + 1;
    },
    { passive: true },
  );

  new MutationObserver(() => {
    program.uniforms["uColor"]!.value = readInk();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  let raf = 0;
  let last = performance.now();
  let elapsed = 0;

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    elapsed += (now - last) * 0.06;
    last = now;
    program.uniforms["uTime"]!.value = elapsed * 0.001;
    mesh.position.x += (-pointer.x * 0.6 - mesh.position.x) * 0.05;
    mesh.position.y += (-pointer.y * 0.6 - mesh.position.y) * 0.05;
    mesh.rotation.x = Math.sin(elapsed * 0.0002) * 0.1;
    mesh.rotation.y = Math.cos(elapsed * 0.0005) * 0.15;
    mesh.rotation.z += 0.0006;
    renderer.render({ scene: mesh, camera });
  };

  const play = () => {
    if (raf) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };
  const pause = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };

  let onScreen = true;
  new IntersectionObserver(([entry]) => {
    onScreen = Boolean(entry?.isIntersecting);
    if (onScreen && !document.hidden) play();
    else pause();
  }).observe(host);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pause();
    else if (onScreen) play();
  });

  play();
  host.classList.add("is-ready");
}
