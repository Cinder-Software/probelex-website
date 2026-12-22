"use client";

import { useEffect, useRef } from "react";
import { CURSOR_PATH, MARK_PATH } from "@/components/logo";
import { currentTheme, subscribeTheme } from "@/lib/theme";

// Geniş giriş görselinin (app/stamp-wide.webp) ölçüsü ve işaretin içindeki yeri; görsel değişirse yeniden ölçülür.
const IMAGE = [1940, 960];
const MARK = [1.5107, 0, 0, 1.5045, 1001.5, 184.5] as const;

const VERTEX = `attribute vec2 corner; void main() { gl_Position = vec4(corner, 0., 1.); }`;

// İşaret kâğıda basılıdır; m() onu iki yumuşaklıkta verir: r dar kenar, g geniş geçiş. Aradaki fark kenarın eğimidir. Görselin kendi ışığı sol üstten gelir (BAKED): imlecin ışığı
// eklenirken o ışık aynı oranda geri alınır. Sonuç, görselin üstüne binen saydam beyaz (ışık) ya da siyahtır (gölge).
const FRAGMENT = `
precision highp float;
uniform sampler2D mark;
uniform vec2 box, image, light;
uniform float ratio, power, dark;
const vec2 BAKED = vec2(-.37, -.93);
vec2 m(vec2 p) { return texture2D(mark, p / image).rg; }
void main() {
  vec2 css = vec2(gl_FragCoord.x, box.y * ratio - gl_FragCoord.y) / ratio;
  float zoom = max(box.x / image.x, box.y / image.y);
  vec2 shift = (box - image * zoom) * vec2(1., .5);
  vec2 p = (css - shift) / zoom, to = (light - css) / zoom;
  float far = length(to);
  vec2 turn = to / sqrt(far * far + 160. * 160.) - BAKED * .55;
  vec2 x = vec2(2.5, 0.), y = vec2(0., 2.5), wx = vec2(10., 0.), wy = vec2(0., 10.);
  vec2 sharp = vec2(m(p + x).r - m(p - x).r, m(p + y).r - m(p - y).r);
  vec2 wide = vec2(m(p + wx).g - m(p - wx).g, m(p + wy).g - m(p - wy).g);
  float edge = dot(sharp, turn) * mix(.3, .2, dark) + dot(wide, turn) * .09;
  float pool = exp(-far * far / 260000.);
  float glow = mix(pool * .16 - .06, pool * .1 - .01, dark);
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) / 255.;
  float delta = (edge + glow) * power;
  float alpha = clamp(abs(delta) + grain * power, 0., 1.);
  vec3 tint = mix(vec3(1.), vec3(.6, .76, 1.), dark);
  gl_FragColor = vec4(delta > 0. ? tint * alpha : vec3(0.), alpha);
}`;

function createRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { antialias: false });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const drawing = document.createElement("canvas");
  [drawing.width, drawing.height] = IMAGE;
  const context = drawing.getContext("2d")!;
  context.fillRect(0, 0, drawing.width, drawing.height);
  context.setTransform(...MARK);
  context.globalCompositeOperation = "lighter";
  // Şekil tuvalin dışına çizilir, içeri yalnızca bulanık gölgesi düşer; Safari'de tuval filtresi yok.
  context.translate(-2000, 0);
  context.shadowOffsetX = 2000 * MARK[0];
  for (const [color, blur] of [
    ["#f00", 5],
    ["#0f0", 22],
  ] as const) {
    context.shadowColor = color;
    context.shadowBlur = blur;
    context.fill(new Path2D(`${MARK_PATH} ${CURSOR_PATH}`));
  }
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, drawing);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(gl.getAttribLocation(program, "corner"), 2, gl.FLOAT, false, 0, 0);
  const at = (name: string) => gl.getUniformLocation(program, name);
  const [box, light, ratio, power, dark] = ["box", "light", "ratio", "power", "dark"].map(at);
  gl.uniform2f(at("image"), IMAGE[0], IMAGE[1]);

  return (x: number, y: number, strength: number) => {
    const density = Math.min(window.devicePixelRatio, 1.5);
    const [width, height] = [canvas.clientWidth, canvas.clientHeight];
    const [w, h] = [Math.round(width * density), Math.round(height * density)];
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    gl.uniform2f(box, width, height);
    gl.uniform2f(light, x, y);
    gl.uniform1f(ratio, density);
    gl.uniform1f(power, strength);
    gl.uniform1f(dark, currentTheme() === "dark" ? 1 : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

// Girişteki kabartmanın ışığı fareyi izler. Yalnızca geniş ekranda, fareyle ve hareket açıkken çalışır; fare girişe
// gelene kadar hiçbir şey hazırlanmaz, ilk yükleme etkilenmez. WebGL yoksa görsel olduğu gibi kalır.
export function HeroLight() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const hero = canvas.parentElement!;
    const image = hero.querySelector(".hero-image")!;
    const allowed = window.matchMedia("(width >= 860px) and (prefers-reduced-motion: no-preference)");
    const now = { x: 0, y: 0, power: 0 };
    const goal = { x: 0, y: 0, power: 0 };
    let render: ReturnType<typeof createRenderer> | undefined;
    let frame = 0;
    let last = 0;

    const step = (time: number) => {
      const pace = 1 - Math.exp(-Math.min(50, time - last) / 110);
      last = time;
      now.x += (goal.x - now.x) * pace;
      now.y += (goal.y - now.y) * pace;
      now.power += (goal.power - now.power) * pace;
      const settled = Math.hypot(goal.x - now.x, goal.y - now.y) < 0.5 && Math.abs(goal.power - now.power) < 0.004;
      if (settled) Object.assign(now, goal);
      render?.(now.x, now.y, now.power);
      frame = settled ? 0 : requestAnimationFrame(step);
    };
    const wake = () => {
      if (frame || !render) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !allowed.matches) return;
      // Görsel yerine otururken ölçeği değişir; ışık onu bekler.
      if (image.getAnimations().some(({ playState }) => playState === "running")) return;
      if (render === undefined) render = createRenderer(canvas);
      const { left, top } = hero.getBoundingClientRect();
      Object.assign(goal, { x: event.clientX - left, y: event.clientY - top, power: 1 });
      if (now.power === 0) Object.assign(now, { x: goal.x, y: goal.y });
      wake();
    };
    const onLeave = () => {
      goal.power = 0;
      wake();
    };
    const redraw = () => render?.(now.x, now.y, now.power);

    const resize = new ResizeObserver(redraw);
    resize.observe(hero);
    const unsubscribe = subscribeTheme(redraw);
    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    allowed.addEventListener("change", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      unsubscribe();
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      allowed.removeEventListener("change", onLeave);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full max-[860px]:hidden" />;
}
