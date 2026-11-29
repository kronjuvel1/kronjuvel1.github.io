// Hero background: lanes of traffic that pinch through three pipeline gates.
// Raw WebGL, one full-screen triangle, no dependencies.

export const GATES = [0.56, 0.72, 0.88]; // normalized x of each gate; HTML labels use the same values

const vert = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

const frag = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;      // normalized 0..1, y up
uniform float uMouseOn;   // eases 0..1
uniform vec3 uGates;
uniform vec3 uBg;      // palette background
uniform vec3 uLane;    // lane lines
uniform vec3 uA;       // packets before the first gate
uniform vec3 uB;       // packets after the scan gate
uniform vec3 uC;       // packets at the deploy gate
uniform vec3 uPost;    // gate posts

const float LANES = 18.0;

float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }

float pinch(float x) {
  float g = 0.0;
  g += exp(-pow((x - uGates.x) / 0.035, 2.0));
  g += exp(-pow((x - uGates.y) / 0.035, 2.0));
  g += exp(-pow((x - uGates.z) / 0.035, 2.0));
  return 1.0 - 0.55 * g;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;

  // Cursor pushes lanes away vertically
  vec2 d = vec2((uv.x - uMouse.x) * aspect, uv.y - uMouse.y);
  float push = exp(-dot(d, d) / 0.018) * 0.07 * uMouseOn;
  float y = uv.y - sign(d.y + 1e-4) * push;

  // Lanes live in the band 0.12..0.88 and pinch toward the middle at each gate
  float band = 0.76;
  float pc = pinch(uv.x);
  float t = ((y - 0.5) / (band * pc)) + 0.5;     // 0..1 across the bundle
  float inside = step(0.0, t) * step(t, 1.0);
  float lane = floor(t * LANES);
  float f = fract(t * LANES) - 0.5;
  float px = band * pc / LANES * uRes.y;          // lane spacing in pixels
  float dist = abs(f) * px;                       // pixel distance to lane centre

  float line = smoothstep(1.2, 0.0, dist) * 0.10;

  // Packets: dashes with a soft tail, each lane its own speed and phase
  float h = hash(lane + 1.0);
  float speed = mix(0.05, 0.16, h);
  float freq = mix(2.0, 4.5, hash(lane + 7.0));
  float s = fract(uv.x * freq - uTime * speed * freq + h * 9.0);
  float density = step(0.35, hash(lane + 31.0 + floor(uv.x * freq - uTime * speed * freq + h * 9.0)));
  float head = smoothstep(0.0, 0.015, s) * smoothstep(0.32, 0.0, s);
  head = pow(head, 2.2) * density;
  float glow = smoothstep(3.5, 0.0, dist) * head;

  // Gate posts
  float gx = min(min(abs(uv.x - uGates.x), abs(uv.x - uGates.y)), abs(uv.x - uGates.z)) * uRes.x;
  float gy = abs(uv.y - 0.5) / (band * 0.5 * (1.0 - 0.55));
  float post = smoothstep(1.0, 0.0, gx) * smoothstep(1.15, 1.0, gy) * 0.35;

  // Colour: packets shift through the palette as they pass each gate
  vec3 pk = mix(uA, uB, smoothstep(uGates.x - 0.02, uGates.y, uv.x));
  pk = mix(pk, uC, smoothstep(uGates.z - 0.02, uGates.z + 0.03, uv.x));

  // Fade lanes on the left where the text sits, and at the far right edge
  float fade = smoothstep(0.30, 0.62, uv.x) * smoothstep(1.0, 0.95, uv.x);
  fade = mix(0.14, 1.0, fade);

  // Blend toward each colour rather than adding light, so light palettes work too
  vec3 col = uBg;
  col = mix(col, uLane, clamp(line * 3.0 * inside * fade, 0.0, 1.0));
  col = mix(col, pk, clamp(glow * inside * fade * 1.25, 0.0, 1.0));
  col = mix(col, uPost, clamp(post * 1.4, 0.0, 1.0));

  gl_FragColor = vec4(col, 1.0);
}
`;

export function mountLanes(canvas: HTMLCanvasElement): void {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
  if (!gl) {
    canvas.dataset.fallback = "true";
    return;
  }

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
    return s;
  };

  let prog: WebGLProgram;
  try {
    prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vert));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, frag));
    gl.linkProgram(prog);
    gl.useProgram(prog);
  } catch (e) {
    console.warn(e);
    canvas.dataset.fallback = "true";
    return;
  }

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, "uRes");
  const uTime = gl.getUniformLocation(prog, "uTime");
  const uMouse = gl.getUniformLocation(prog, "uMouse");
  const uMouseOn = gl.getUniformLocation(prog, "uMouseOn");
  gl.uniform3f(gl.getUniformLocation(prog, "uGates"), GATES[0], GATES[1], GATES[2]);

  // Colours come from the active palette's CSS variables.
  const rgb = (name: string) => {
    const hex = getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`).trim();
    const m = /^#?([0-9a-f]{6})$/i.exec(hex);
    const n = m ? parseInt(m[1], 16) : 0;
    return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255] as const;
  };
  const setColours = () => {
    const set = (u: string, c: readonly number[]) => gl.uniform3f(gl.getUniformLocation(prog, u), c[0], c[1], c[2]);
    set("uBg", rgb("rack"));
    set("uLane", rgb("line-strong"));
    set("uA", rgb("ink"));
    set("uB", rgb("ok"));
    set("uC", rgb("power"));
    set("uPost", rgb("muted"));
  };
  setColours();

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mouse = { x: 0.7, y: 0.5, tx: 0.7, ty: 0.5, on: 0, ton: 0 };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.floor(canvas.clientWidth * dpr);
    const h = Math.floor(canvas.clientHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    gl.uniform2f(uRes, w, h);
  };
  new ResizeObserver(() => { resize(); if (reduce) draw(12.0); }).observe(canvas);
  resize();

  const host = canvas.parentElement!;
  host.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.tx = (e.clientX - r.left) / r.width;
    mouse.ty = 1 - (e.clientY - r.top) / r.height;
    mouse.ton = 1;
  });
  host.addEventListener("pointerleave", () => (mouse.ton = 0));

  let visible = true;
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    kick();
  }).observe(canvas);

  const start = performance.now();
  const draw = (t: number) => {
    mouse.x += (mouse.tx - mouse.x) * 0.08;
    mouse.y += (mouse.ty - mouse.y) * 0.08;
    mouse.on += (mouse.ton - mouse.on) * 0.05;
    gl.uniform1f(uTime, t);
    gl.uniform2f(uMouse, mouse.x, mouse.y);
    gl.uniform1f(uMouseOn, mouse.on);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  let running = false;
  function frame(now: number) {
    if (!visible || document.hidden) { running = false; return; }
    draw((now - start) / 1000);
    requestAnimationFrame(frame);
  }
  function kick() {
    if (reduce || running || !visible || document.hidden) return;
    running = true;
    requestAnimationFrame(frame);
  }

  document.addEventListener("visibilitychange", kick);
  window.addEventListener("palettechange", () => {
    setColours();
    if (reduce || !running) draw(reduce ? 12.0 : (performance.now() - start) / 1000);
  });

  if (reduce) draw(12.0);
  else kick();
  canvas.dataset.ready = "true";
}
