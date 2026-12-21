"use client";

import { useAnimationFrame } from "framer-motion";
import { useCallback, useEffect, useId, useRef, useState } from "react";

const maxParticles = 17;
const petals = [0, 70, 144, 216, 289];
const stamens = Array.from({ length: 13 }, (_, index) => {
  const angle = index * 2.4;
  const radius = 5 + (index * 7 % 11);
  return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius };
});
const petalOutline = "M0 3 C-10 1 -22-13 -24-26 C-27-40 -20-50 -10-49 C-6-49 -3-47 -1-44 C4-51 12-51 18-46 C27-41 25-28 21-21 C16-10 8-2 0 3Z";

type Particle = {
  bloom: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  spin: number;
  pitch: number;
  flutter: number;
  scale: number;
  opacity: number;
};

type Field = { width: number; height: number; particles: Particle[] };

function range(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function seed(index: number, width: number, initialY?: number): Particle {
  const bloom = index % 5 === 0;
  const phone = width < 600;
  const size = bloom ? range(phone ? 29 : 31, phone ? 42 : 53) : range(phone ? 8 : 11, phone ? 17 : 25);
  const bloomEdge = index % 10 === 0 ? 0.11 : 0.89;
  const horizontal = bloom && phone ? bloomEdge + range(-0.05, 0.05) : range(0.04, 0.96);

  return {
    bloom,
    x: width * horizontal,
    y: initialY ?? -size - range(8, 90),
    vx: range(-16, 18),
    vy: initialY === undefined ? range(5, 19) : range(28, 52),
    angle: range(-180, 180),
    spin: range(-38, 38),
    pitch: range(-1.3, 1.3),
    flutter: range(bloom ? 0.9 : 1.4, bloom ? 1.9 : 3.1),
    scale: size / (bloom ? 100 : 52),
    opacity: range(bloom ? 0.72 : 0.54, bloom ? 0.91 : 0.85),
  };
}

function SakuraField() {
  const id = useId();
  const svg = useRef<SVGSVGElement>(null);
  const sprites = useRef<(SVGGElement | null)[]>([]);
  const field = useRef<Field | null>(null);

  useEffect(() => {
    const layer = svg.current;
    if (!layer) return;

    const resize = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const count = width < 600 ? 11 : maxParticles;
      field.current = {
        width,
        height,
        particles: Array.from({ length: count }, (_, index) => seed(index, width, (index + range(0.1, 0.9)) * height / count)),
      };
      sprites.current.forEach((sprite) => sprite?.setAttribute("opacity", "0"));
    });
    resize.observe(layer);
    return () => resize.disconnect();
  }, []);

  useAnimationFrame(useCallback((time, delta) => {
    const scene = field.current;
    if (!scene || document.hidden) return;

    const dt = Math.min(delta / 1000, 0.033);
    const seconds = time / 1000;
    const breeze = 8 + 20 * Math.sin(seconds * 0.53) + 9 * Math.sin(seconds * 1.19);

    scene.particles.forEach((particle, index) => {
      const face = Math.cos(particle.pitch);
      const area = 0.26 + 0.74 * Math.abs(face);
      const airX = particle.vx - breeze - 12 * Math.sin(seconds * 0.72 + particle.y / 125);
      const airY = particle.vy - 5 * Math.sin(seconds + particle.x / 95);
      // A petal catches more air face-on and falls faster as it turns edge-on.
      const drag = Math.hypot(airX, airY) * (0.018 + 0.033 * area) / (particle.bloom ? 1.4 : 1);
      particle.vx += (-drag * airX + 18 * Math.sin(2 * particle.pitch)) * dt;
      particle.vy += (71 - drag * airY) * dt;
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.angle += (particle.spin + breeze * face * 0.52) * dt;
      particle.pitch += particle.flutter * (0.74 + 0.24 * Math.sin(seconds * 1.4 + index)) * dt;

      const sprite = sprites.current[index];
      if (particle.y > scene.height + 60 || particle.x < -70 || particle.x > scene.width + 70) {
        scene.particles[index] = seed(index, scene.width);
        sprite?.setAttribute("opacity", "0");
        return;
      }

      const tilt = Math.sign(face) * Math.max(0.09, Math.abs(face));
      sprite?.setAttribute("transform", `translate(${particle.x} ${particle.y}) rotate(${particle.angle}) scale(${particle.scale} ${particle.scale * tilt})`);
      sprite?.setAttribute("opacity", String(particle.opacity * (0.86 + 0.14 * face)));
    });
  }, []));

  return (
    <svg ref={svg} className="sakura-drift" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-pink`} x1="34%" y1="0%" x2="64%" y2="96%">
          <stop stopColor="#fff0ec" />
          <stop offset=".33" stopColor="#f8c1cc" />
          <stop offset=".71" stopColor="#ed91a9" />
          <stop offset="1" stopColor="#c95e82" />
        </linearGradient>
        <radialGradient id={`${id}-center`}>
          <stop stopColor="#b34d69" />
          <stop offset=".62" stopColor="#e77d98" />
          <stop offset="1" stopColor="#e77d98" stopOpacity="0" />
        </radialGradient>
        <g id={`${id}-petal`}>
          <path d={petalOutline} fill={`url(#${id}-pink)`} stroke="#cd7590" strokeWidth=".7" />
          <path d="M-1 1Q-8-19-10-38M1 0Q7-22 13-37M-1 1Q0-18-2-39" fill="none" stroke="#fff2ee" strokeWidth=".65" opacity=".53" />
          <path d="M-2 0Q-12-13-16-30M2 0Q12-9 17-27" fill="none" stroke="#c55f81" strokeWidth=".65" opacity=".27" />
        </g>
        <g id={`${id}-blossom`}>
          {petals.map((angle, index) => (
            <use key={angle} href={`#${id}-petal`} transform={`rotate(${angle}) scale(1 ${1 + (index % 3 - 1) * 0.045})`} />
          ))}
          <circle r="18" fill={`url(#${id}-center)`} />
          {stamens.map(({ x, y }, index) => (
            <g key={index}>
              <path d={`M0 0 Q${x * 0.35 - 2} ${y * 0.7} ${x} ${y}`} fill="none" stroke="#ffdec2" strokeWidth=".9" />
              <circle cx={x} cy={y} r="1.35" fill={index % 3 === 0 ? "#9e5361" : "#e6a772"} />
            </g>
          ))}
        </g>
      </defs>
      {Array.from({ length: maxParticles }, (_, index) => (
        <g key={index} ref={(node) => { sprites.current[index] = node; }} opacity="0">
          {index % 5 === 0 ? <use href={`#${id}-blossom`} /> : <use href={`#${id}-petal`} transform="translate(0 23)" />}
        </g>
      ))}
    </svg>
  );
}

export function SakuraDrift() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(!preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  return enabled ? <SakuraField /> : null;
}
