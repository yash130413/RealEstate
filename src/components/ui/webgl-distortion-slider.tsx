"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type Slide = { src: string; alt: string; title?: string; caption?: string };

export type DistortionSliderProps = {
  slides: Slide[];
  intensity?: number;
  duration?: number;
  colorSplit?: boolean;
  autoplay?: number;
  className?: string;
};

const vertex = `
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`;

const fragment = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uFrom;
uniform sampler2D uTo;
uniform vec2 uBox;
uniform vec2 uFromSize;
uniform vec2 uToSize;
uniform float uProgress;
uniform float uDir;
uniform float uIntensity;
uniform float uSplit;

vec2 cover(vec2 uv, vec2 box, vec2 img) {
  float rb = box.x / box.y;
  float ri = img.x / img.y;
  vec2 s = rb > ri ? vec2(1.0, ri / rb) : vec2(rb / ri, 1.0);
  return (uv - 0.5) * s + 0.5;
}
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

void main() {
  float p = uProgress;
  float peak = sin(p * 3.14159265);
  float n = noise(vUv * vec2(3.0, 5.0)) * 0.65 + noise(vUv * 14.0) * 0.35;
  float across = uDir > 0.0 ? 1.0 - vUv.x : vUv.x;
  float front = p * 1.5 - 0.25;
  float edge = smoothstep(front - 0.18, front + 0.18, across + (n - 0.5) * 0.45);

  vec2 push = vec2(-uDir, 0.0) * peak * uIntensity * 0.32 * (0.4 + n);
  push.y += sin(vUv.x * 9.0 + p * 6.0) * 0.025 * peak * uIntensity;

  vec4 from = texture2D(uFrom, cover(vUv + push * p, uBox, uFromSize));
  vec2 toUv = cover(vUv - push * (1.0 - p), uBox, uToSize);
  float shift = uSplit * peak * uIntensity * 0.018 * (1.0 - abs(edge * 2.0 - 1.0) * 0.6);
  vec4 to = vec4(
    texture2D(uTo, toUv + vec2(shift * uDir, 0.0)).r,
    texture2D(uTo, toUv).g,
    texture2D(uTo, toUv - vec2(shift * uDir, 0.0)).b,
    1.0
  );
  gl_FragColor = mix(to, from, edge);
}`;

const ease = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);

export function DistortionSlider({ slides, intensity = 0.6, duration = 1.4, colorSplit = true, autoplay, className = "" }: DistortionSliderProps) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [index, setIndex] = useState(0);
  const [plain, setPlain] = useState(false);
  const engine = useRef<{ go: (dir: 1 | -1) => void; drag: (d: number) => void; release: () => void } | null>(null);
  const settings = useRef({ intensity, duration, colorSplit });

  useEffect(() => {
    settings.current = { intensity, duration, colorSplit };
  }, [intensity, duration, colorSplit]);

  useEffect(() => {
    const el = canvas.current;
    const host = box.current;
    if (!el || !host) return;

    const gl = el.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!gl || still) {
      setPlain(true);
      let at = 0;
      engine.current = {
        go: (dir) => setIndex((at = (at + dir + slides.length) % slides.length)),
        drag: () => {},
        release: () => {},
      };
      return;
    }

    const shader = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };

    const program = gl.createProgram()!;
    gl.attachShader(program, shader(gl.VERTEX_SHADER, vertex));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, fragment));
    gl.linkProgram(program);
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const pos = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(program, name);
    const loc = {
      from: u("uFrom"),
      to: u("uTo"),
      box: u("uBox"),
      fromSize: u("uFromSize"),
      toSize: u("uToSize"),
      progress: u("uProgress"),
      dir: u("uDir"),
      intensity: u("uIntensity"),
      split: u("uSplit"),
    };
    gl.uniform1i(loc.from, 0);
    gl.uniform1i(loc.to, 1);

    const textures = slides.map((slide) => {
      const tex = gl.createTexture()!;
      const entry = { tex, w: 1, h: 1, ready: false, img: new Image() };
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));
      const { img } = entry;
      img.crossOrigin = "anonymous";
      img.decoding = "async";
      img.onload = () => {
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        Object.assign(entry, { w: img.naturalWidth, h: img.naturalHeight, ready: true });
        draw();
      };
      img.src = slide.src;
      return entry;
    });

    const state = { current: 0, target: 0, dir: 1 as 1 | -1, progress: 0, from: 0, to: 0, start: 0, length: 0, dragging: false };

    const draw = () => {
      const a = textures[state.current];
      const b = textures[state.target];
      gl.viewport(0, 0, el.width, el.height);
      gl.uniform2f(loc.box, el.width, el.height);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, a.tex);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, b.tex);
      gl.uniform2f(loc.fromSize, a.w, a.h);
      gl.uniform2f(loc.toSize, b.w, b.h);
      gl.uniform1f(loc.progress, state.progress);
      gl.uniform1f(loc.dir, state.dir);
      gl.uniform1f(loc.intensity, settings.current.intensity);
      gl.uniform1f(loc.split, settings.current.colorSplit ? 1 : 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      el.width = Math.round(el.clientWidth * dpr);
      el.height = Math.round(el.clientHeight * dpr);
      draw();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    let raf = 0;
    const tweenTo = (end: 0 | 1) => {
      cancelAnimationFrame(raf);
      state.from = state.progress;
      state.to = end;
      state.start = performance.now();
      state.length = Math.max(0.25, Math.abs(end - state.progress) * settings.current.duration) * 1000;
      const tick = (now: number) => {
        const k = Math.min(1, (now - state.start) / state.length);
        state.progress = state.from + (state.to - state.from) * ease(k);
        draw();
        if (k < 1) raf = requestAnimationFrame(tick);
        else if (end === 1) {
          state.current = state.target;
          state.progress = 0;
          draw();
        } else state.target = state.current;
      };
      raf = requestAnimationFrame(tick);
    };

    const aim = (dir: 1 | -1) => {
      state.dir = dir;
      state.target = (state.current + dir + slides.length) % slides.length;
      setIndex(state.target);
    };

    engine.current = {
      go: (dir) => {
        if (state.target !== state.current) {
          state.current = state.target;
          state.progress = 0;
        }
        aim(dir);
        tweenTo(1);
      },
      drag: (d) => {
        cancelAnimationFrame(raf);
        const dir = d < 0 ? 1 : -1;
        if (!state.dragging || dir !== state.dir) {
          state.dragging = true;
          state.progress = 0;
          aim(dir);
        }
        state.progress = Math.min(1, Math.abs(d) * 1.4);
        draw();
      },
      release: () => {
        if (!state.dragging) return;
        state.dragging = false;
        if (state.progress > 0.25) tweenTo(1);
        else {
          setIndex(state.current);
          tweenTo(0);
        }
      },
    };

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      engine.current = null;
      textures.forEach((texture) => {
        texture.img.onload = null;
        gl.deleteTexture(texture.tex);
      });
      gl.deleteProgram(program);
    };
  }, [slides]);

  const start = useRef<{ x: number; w: number } | null>(null);
  const ignoreClick = useRef(false);
  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as Element).closest("button")) return;
    start.current = { x: e.clientX, w: e.currentTarget.clientWidth };
    ignoreClick.current = false;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!start.current) return;
    const d = (e.clientX - start.current.x) / start.current.w;
    if (Math.abs(d) > 0.01) {
      ignoreClick.current = true;
      engine.current?.drag(d);
    }
  };
  const onPointerUp = () => {
    start.current = null;
    engine.current?.release();
  };

  const go = useCallback((dir: 1 | -1) => engine.current?.go(dir), []);

  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (!autoplay || paused) return;
    const id = window.setInterval(() => go(1), autoplay * 1000);
    return () => window.clearInterval(id);
  }, [autoplay, paused, go]);

  const slide = slides[index];

  return (
    <div
      ref={box}
      role="region"
      aria-roledescription="carousel"
      aria-label="Pictures"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onClick={(e) => {
        if ((e.target as Element).closest("button") || ignoreClick.current) {
          ignoreClick.current = false;
          return;
        }
        go(1);
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={`relative cursor-pointer touch-pan-y overflow-hidden bg-black text-white outline-none select-none active:cursor-grabbing ${className}`}
    >
      <canvas ref={canvas} aria-hidden="true" className={`absolute inset-0 h-full w-full ${plain ? "hidden" : ""}`} />
      {plain && (
        <img src={slide.src} alt="" className="absolute inset-0 h-full w-full object-cover" />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 md:p-10">
        <div aria-live="polite" className="min-w-0">
          <p className="sr-only">{`${slide.alt}, ${index + 1} of ${slides.length}`}</p>
          {slide.title && (
            <p aria-hidden="true" className="overflow-hidden pb-[0.08em] text-5xl leading-[0.95] font-medium tracking-tight md:text-7xl">
              <span key={index} className="block animate-[slide-title_0.9s_cubic-bezier(0.22,1,0.36,1)_0.15s_both]">
                {slide.title}
              </span>
            </p>
          )}
          {slide.caption && (
            <p aria-hidden="true" key={`c-${index}`} className="mt-3 max-w-sm animate-[slide-caption_0.8s_ease_0.35s_both] text-sm text-white/70">
              {slide.caption}
            </p>
          )}
        </div>
        <span className="font-mono text-sm tabular-nums text-white/70">
          {String(index + 1).padStart(2, "0")}/{String(slides.length).padStart(2, "0")}
        </span>
      </div>

      {autoplay && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-white/25">
          <div
            key={index}
            className="h-full origin-left bg-white"
            style={{
              animationName: "timeline-progress",
              animationDuration: `${autoplay}s`,
              animationTimingFunction: "linear",
              animationFillMode: "both",
              animationPlayState: paused ? "paused" : "running",
            }}
          />
        </div>
      )}
      <style>{`@keyframes slide-title{from{transform:translateY(105%)}}@keyframes slide-caption{from{opacity:0;transform:translateY(8px)}}@keyframes timeline-progress{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>
    </div>
  );
}

export default DistortionSlider;
