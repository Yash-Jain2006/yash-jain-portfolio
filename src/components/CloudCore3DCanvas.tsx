import React, { useEffect, useRef } from 'react';

export type CoreAccentMode = 'cyan' | 'amber' | 'indigo' | 'emerald';

interface CloudCore3DCanvasProps {
  accentMode?: CoreAccentMode;
  paused: boolean;
}

interface PlexusNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  zone: 'left' | 'right' | 'center';
  tint: 'violet' | 'indigo' | 'sapphire' | 'starlight';
  phase: number;
}

interface CosmicOrb {
  rx: number;
  ry: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  hue: 'violet' | 'sapphire';
  phase: number;
}

export const CloudCore3DCanvas: React.FC<CloudCore3DCanvasProps> = ({
  paused,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef({ paused });

  useEffect(() => {
    stateRef.current = { paused };
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();

    const createNode = (zone: 'left' | 'right' | 'center', idx: number): PlexusNode => {
      let xMin = 0;
      let xMax = width;
      if (zone === 'left') {
        xMin = width * 0.015;
        xMax = width * 0.295;
      } else if (zone === 'right') {
        xMin = width * 0.705;
        xMax = width * 0.985;
      } else {
        xMin = width * 0.24;
        xMax = width * 0.76;
      }

      const speed = zone === 'center' ? 10 : 16;
      const angle = Math.random() * Math.PI * 2;
      const tints: Array<'violet' | 'indigo' | 'sapphire' | 'starlight'> = [
        'violet',
        'starlight',
        'sapphire',
        'indigo',
      ];

      return {
        x: xMin + Math.random() * Math.max(xMax - xMin, 40),
        y: Math.random() * height,
        vx: Math.cos(angle) * (0.35 + Math.random() * 0.65) * speed,
        vy: Math.sin(angle) * (0.35 + Math.random() * 0.65) * speed,
        radius: zone === 'center' ? 1.45 + Math.random() * 0.95 : 1.95 + Math.random() * 1.55,
        zone,
        tint: tints[idx % tints.length],
        phase: Math.random() * Math.PI * 2,
      };
    };

    const buildNodes = (): PlexusNode[] => {
      const isMobile = width < 768;
      const sideCount = isMobile ? 16 : 31;
      const centerCount = isMobile ? 9 : 16;
      const list: PlexusNode[] = [];
      for (let i = 0; i < sideCount; i++) list.push(createNode('left', i));
      for (let i = 0; i < sideCount; i++) list.push(createNode('right', i + sideCount));
      for (let i = 0; i < centerCount; i++) list.push(createNode('center', i));
      return list;
    };

    let nodes = buildNodes();

    // Soft glowing cosmic motes that echo the Hero video's floating violet/sapphire light orbs!
    const buildOrbs = (): CosmicOrb[] => {
      const count = width < 768 ? 12 : 22;
      return Array.from({ length: count }, (_, i) => ({
        rx: Math.random(),
        ry: Math.random(),
        vx: (Math.random() - 0.5) * 0.008,
        vy: (Math.random() - 0.5) * 0.008,
        r: 6 + Math.random() * 14,
        alpha: 0.14 + Math.random() * 0.22,
        hue: i % 3 === 0 ? 'sapphire' : 'violet',
        phase: Math.random() * Math.PI * 2,
      }));
    };
    let orbs = buildOrbs();

    // Crisp deep-space starfield matching the Hero's cosmic star density
    const buildDust = () => {
      const count = width < 768 ? 55 : 115;
      return Array.from({ length: count }, (_, i) => ({
        rx: Math.random(),
        ry: Math.random(),
        r: 0.55 + Math.random() * 1.05,
        a: 0.14 + Math.random() * 0.34,
        violet: i % 3 === 0,
        twinkle: Math.random() * Math.PI * 2,
      }));
    };
    let dust = buildDust();

    const pointer = { x: -9999, y: -9999, active: false };
    let lastScrollY = window.scrollY;
    let scrollImpulse = 0;

    const onMouseMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onMouseLeave = () => {
      pointer.active = false;
    };

    const onScroll = () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      scrollImpulse = Math.max(-42, Math.min(42, scrollImpulse - dy * 0.16));
    };

    const onResize = () => {
      const prevW = width;
      resizeCanvas();
      if (Math.abs(width - prevW) > 120) {
        nodes = buildNodes();
        orbs = buildOrbs();
        dust = buildDust();
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    let lastTime = performance.now();
    let elapsed = 0;
    let rafId = 0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const { paused: curPaused } = stateRef.current;
      const speedMult = curPaused ? 0 : 1.0;
      elapsed += dt * speedMult;

      ctx.clearRect(0, 0, width, height);

      // 1. Render deep-space cosmic stars (lavender & starlight white, matching Hero's cosmic field)
      for (let i = 0; i < dust.length; i++) {
        const d = dust[i];
        const tw = 0.7 + 0.3 * Math.sin(elapsed * 1.4 + d.twinkle);
        ctx.fillStyle = d.violet
          ? `rgba(196, 181, 253, ${(d.a * tw).toFixed(3)})`
          : `rgba(241, 245, 249, ${(d.a * tw).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(d.rx * width, d.ry * height, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Render soft drifting cosmic violet & sapphire light-orbs (echoing Hero's cosmic bokeh orbs!)
      for (let i = 0; i < orbs.length; i++) {
        const o = orbs[i];
        if (!curPaused) {
          o.rx += o.vx * dt;
          o.ry += o.vy * dt;
          if (o.rx < -0.05) o.rx = 1.05;
          if (o.rx > 1.05) o.rx = -0.05;
          if (o.ry < -0.05) o.ry = 1.05;
          if (o.ry > 1.05) o.ry = -0.05;
        }
        const ox = o.rx * width;
        const oy = o.ry * height;
        const pulse = 0.78 + 0.22 * Math.sin(elapsed * 1.1 + o.phase);
        const og = ctx.createRadialGradient(ox, oy, 0, ox, oy, o.r);
        if (o.hue === 'violet') {
          og.addColorStop(0, `rgba(167, 139, 250, ${(o.alpha * pulse).toFixed(3)})`);
          og.addColorStop(0.45, `rgba(124, 58, 237, ${(o.alpha * 0.42 * pulse).toFixed(3)})`);
        } else {
          og.addColorStop(0, `rgba(125, 211, 252, ${(o.alpha * 0.9 * pulse).toFixed(3)})`);
          og.addColorStop(0.45, `rgba(79, 70, 229, ${(o.alpha * 0.4 * pulse).toFixed(3)})`);
        }
        og.addColorStop(1, 'rgba(6, 5, 19, 0)');
        ctx.fillStyle = og;
        ctx.beginPath();
        ctx.arc(ox, oy, o.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Update constellation node positions
      const impulseStep = scrollImpulse * 0.08;
      scrollImpulse *= 0.9;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!curPaused) {
          n.x += n.vx * dt * speedMult;
          n.y += n.vy * dt * speedMult + impulseStep * (n.zone === 'center' ? 0.45 : 0.85);
        }

        if (pointer.active) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 16 && distSq < 185 * 185) {
            const dist = Math.sqrt(distSq);
            const push = ((185 - dist) / 185) * 18 * dt;
            n.x += (dx / dist) * push;
            n.y += (dy / dist) * push;
          }
        }

        let xMin = width * 0.012;
        let xMax = width * 0.988;
        if (n.zone === 'left') {
          xMin = width * 0.012;
          xMax = width * 0.305;
        } else if (n.zone === 'right') {
          xMin = width * 0.695;
          xMax = width * 0.988;
        } else {
          xMin = width * 0.22;
          xMax = width * 0.78;
        }

        if (n.x < xMin) {
          n.x = xMin;
          n.vx = Math.abs(n.vx);
        } else if (n.x > xMax) {
          n.x = xMax;
          n.vx = -Math.abs(n.vx);
        }

        if (n.y < -28) {
          n.y = height + 28;
        } else if (n.y > height + 28) {
          n.y = -28;
        }
      }

      // 4. Build adjacency & render bold cosmic-violet / sapphire triangulated facets + constellation lines
      const linkDist = width < 768 ? 138 : 178;
      const linkDistSq = linkDist * linkDist;
      const triDist = width < 768 ? 116 : 150;
      const triDistSq = triDist * triDist;

      const N = nodes.length;
      const degree = new Int16Array(N);
      const neighbors: number[][] = Array.from({ length: N }, () => []);

      for (let i = 0; i < N; i++) {
        const ni = nodes[i];
        for (let j = i + 1; j < N; j++) {
          const nj = nodes[j];
          const dx = ni.x - nj.x;
          const dy = ni.y - nj.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < linkDistSq) {
            degree[i]++;
            degree[j]++;
            if (d2 < triDistSq) {
              neighbors[i].push(j);
            }
          }
        }
      }

      // 4A. Luminous Cosmic Violet & Indigo-Sapphire Crystal Facets
      for (let i = 0; i < N; i++) {
        const nb = neighbors[i];
        if (nb.length < 2) continue;
        const ni = nodes[i];
        for (let aIdx = 0; aIdx < nb.length; aIdx++) {
          const j = nb[aIdx];
          const nj = nodes[j];
          for (let bIdx = aIdx + 1; bIdx < nb.length; bIdx++) {
            const k = nb[bIdx];
            const nk = nodes[k];
            const dx = nj.x - nk.x;
            const dy = nj.y - nk.y;
            const d2jk = dx * dx + dy * dy;
            if (d2jk < triDistSq) {
              const maxD = Math.sqrt(
                Math.max(
                  (ni.x - nj.x) ** 2 + (ni.y - nj.y) ** 2,
                  (ni.x - nk.x) ** 2 + (ni.y - nk.y) ** 2,
                  d2jk
                )
              );
              const strength = Math.max(0, 1 - maxD / triDist);
              const sideScale = ni.zone === 'center' ? 0.45 : 1.0;
              const fillAlpha = strength * 0.078 * sideScale;
              const variant = (i + j + k) % 3;
              if (variant === 0) {
                ctx.fillStyle = `rgba(139, 92, 246, ${fillAlpha.toFixed(4)})`;
              } else if (variant === 1) {
                ctx.fillStyle = `rgba(99, 102, 241, ${fillAlpha.toFixed(4)})`;
              } else {
                ctx.fillStyle = `rgba(56, 189, 248, ${(fillAlpha * 0.85).toFixed(4)})`;
              }
              ctx.beginPath();
              ctx.moveTo(ni.x, ni.y);
              ctx.lineTo(nj.x, nj.y);
              ctx.lineTo(nk.x, nk.y);
              ctx.closePath();
              ctx.fill();
            }
          }
        }
      }

      // 4B. Bold Royal-Violet, Electric-Indigo & Sapphire Constellation Lines
      ctx.lineCap = 'round';
      for (let i = 0; i < N; i++) {
        const ni = nodes[i];
        for (let j = i + 1; j < N; j++) {
          const nj = nodes[j];
          const dx = ni.x - nj.x;
          const dy = ni.y - nj.y;
          const d2 = dx * dx + dy * dy;
          if (d2 >= linkDistSq) continue;

          const dist = Math.sqrt(d2);
          const ratio = 1 - dist / linkDist;
          const centerAtten = ni.zone === 'center' && nj.zone === 'center' ? 0.48 : 1.0;
          const clusterHub = degree[i] >= 3 && degree[j] >= 3 && dist < triDist;

          if (clusterHub) {
            const alpha = Math.min(0.76, Math.pow(ratio, 1.08) * 0.78) * centerAtten;
            const edgeGrad = ctx.createLinearGradient(ni.x, ni.y, nj.x, nj.y);
            edgeGrad.addColorStop(0, `rgba(167, 139, 250, ${alpha.toFixed(3)})`);
            edgeGrad.addColorStop(0.5, `rgba(129, 140, 248, ${alpha.toFixed(3)})`);
            edgeGrad.addColorStop(1, `rgba(96, 165, 250, ${alpha.toFixed(3)})`);
            ctx.strokeStyle = edgeGrad;
            ctx.lineWidth = 1.25;
          } else {
            const alpha = Math.pow(ratio, 1.38) * 0.34 * centerAtten;
            ctx.strokeStyle = `rgba(196, 181, 253, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
          }

          ctx.beginPath();
          ctx.moveTo(ni.x, ni.y);
          ctx.lineTo(nj.x, nj.y);
          ctx.stroke();

          // Gliding luminous violet-sapphire packet on primary hub links
          if (clusterHub && (i * 7 + j) % 9 === 0) {
            const tPulse = (elapsed * 0.38 + (i % 5) * 0.2) % 1;
            const px = ni.x + (nj.x - ni.x) * tPulse;
            const py = ni.y + (nj.y - ni.y) * tPulse;
            ctx.fillStyle = `rgba(221, 214, 254, ${(0.84 * ratio * centerAtten).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(px, py, 1.85, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // 4C. Interactive cursor constellation threads
      if (pointer.active) {
        const cursorDist = 215;
        const cursorDistSq = cursorDist * cursorDist;
        for (let i = 0; i < N; i++) {
          const ni = nodes[i];
          const dx = ni.x - pointer.x;
          const dy = ni.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < cursorDistSq) {
            const ratio = 1 - Math.sqrt(d2) / cursorDist;
            const alpha = Math.pow(ratio, 1.25) * 0.56;
            ctx.strokeStyle =
              i % 2 === 0
                ? `rgba(167, 139, 250, ${alpha.toFixed(3)})`
                : `rgba(96, 165, 250, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.05;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(ni.x, ni.y);
            ctx.stroke();
          }
        }
      }

      // 5. Crisp glowing constellation stars + royal-violet/sapphire hub blooms
      for (let i = 0; i < N; i++) {
        const n = nodes[i];
        const pulse = 0.84 + 0.16 * Math.sin(elapsed * 1.6 + n.phase);
        const centerAtten = n.zone === 'center' ? 0.58 : 1.0;
        const isHub = degree[i] >= 3;

        if (isHub && n.zone !== 'center') {
          const haloR = n.radius * 4.2;
          const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, haloR);
          if (n.tint === 'sapphire') {
            grad.addColorStop(0, 'rgba(96, 165, 250, 0.42)');
          } else if (n.tint === 'indigo') {
            grad.addColorStop(0, 'rgba(129, 140, 248, 0.44)');
          } else {
            grad.addColorStop(0, 'rgba(167, 139, 250, 0.46)');
          }
          grad.addColorStop(1, 'rgba(6, 5, 19, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(n.x, n.y, haloR, 0, Math.PI * 2);
          ctx.fill();
        }

        const coreAlpha = (isHub ? 0.96 : 0.78) * pulse * centerAtten;
        if (n.tint === 'sapphire') {
          ctx.fillStyle = `rgba(191, 219, 254, ${coreAlpha.toFixed(3)})`;
        } else if (n.tint === 'violet' || n.tint === 'indigo') {
          ctx.fillStyle = `rgba(233, 213, 255, ${coreAlpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(248, 250, 252, ${coreAlpha.toFixed(3)})`;
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#060513]"
    >
      {/* Unified Royal Cosmic Violet & Electric-Indigo Atmospheric Foundation (matches Home Hero DNA) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 42%, rgba(91, 33, 182, 0.17) 0%, rgba(67, 56, 202, 0.10) 44%, rgba(6, 5, 19, 0) 80%)',
        }}
      />

      {/* Bold Ambient Cosmic Nebula Glows Framing Left & Right Constellation Wings */}
      <div className="absolute -left-28 top-[16%] w-[34rem] h-[34rem] rounded-full bg-violet-600/[0.11] blur-[145px]" />
      <div className="absolute -right-24 top-[8%] w-[36rem] h-[36rem] rounded-full bg-indigo-500/[0.12] blur-[150px]" />
      <div className="absolute left-1/3 bottom-[-10%] w-[38rem] h-[32rem] rounded-full bg-purple-700/[0.09] blur-[155px]" />

      {/* Interactive 2x Retina Cosmic-Violet & Sapphire Constellation Plexus */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};
