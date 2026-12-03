import React, { useEffect, useRef } from 'react';
import {
  AdditiveBlending,
  BufferGeometry,
  CanvasTexture,
  DoubleSide,
  Float32BufferAttribute,
  Mesh,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  Vector2,
  WebGLRenderer,
} from 'three';

interface SkillsGravityWell3DProps {
  tiltX?: number;
  tiltY?: number;
}

const CONE_VERTEX_SHADER = /* glsl */ `
  varying float vU;
  varying float vTheta;
  varying vec3 vWorldPos;
  varying vec3 vNormalDir;

  void main() {
    vU = uv.x;
    vTheta = uv.y;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    vNormalDir = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const CONE_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform float uTime;
  varying float vU;
  varying float vTheta;
  varying vec3 vWorldPos;
  varying vec3 vNormalDir;

  float hash11(float p) {
    p = fract(p * 0.1031);
    p *= p + 33.33;
    p *= p + p;
    return fract(p);
  }

  void main() {
    // Smooth outer fade at far periphery while keeping entire conical funnel & foreground rim
    // 100% opaque (matching #060513 at outer horizon) for true 3D z-buffer occlusion!
    float alpha = smoothstep(0.995, 0.88, vU);
    if (alpha <= 0.002) discard;

    float thetaRad = vTheta * 6.28318530718;

    // Deep pitch-dark event-horizon singularity eye at the very bottom of the 3D cone (vU < 0.08)
    float abyssMask = pow(clamp((vU - 0.036) / 0.088, 0.0, 1.0), 1.45);

    // Conical depth illumination zones: photon ring -> steep inner cone wall -> inward-curved outer rim
    float photonRing = exp(-pow((vU - 0.150) / 0.092, 2.0)) * abyssMask;
    float innerCone  = exp(-pow((vU - 0.330) / 0.210, 2.0)) * abyssMask;
    float outerCone  = exp(-pow((vU - 0.560) / 0.220, 2.0));

    // Smooth radial fade so the outer elliptical boundary curves gently inwards inside the viewport
    float radialGlowFade = pow(clamp((0.90 - vU) / 0.30, 0.0, 1.0), 1.6);

    // Rotating relativistic whirlpool / accretion spiral bands sucking inward down the cone!
    float spiralPhase = thetaRad * 4.0 + 9.2 * log(vU + 0.048) + uTime * 1.25;
    float spiralWave  = pow(0.5 + 0.5 * sin(spiralPhase), 2.8);
    float spiralGlow  = spiralWave * exp(-pow((vU - 0.24) / 0.21, 2.0)) * abyssMask;

    // Cosmic-Violet dark-luxury palette matched seamlessly to --bg-base (#060513)
    vec3 colSpace  = vec3(0.024, 0.020, 0.075); // #060513 exact deep-space base
    vec3 colAbyss  = vec3(0.008, 0.004, 0.026); // pitch-deep singularity eye
    vec3 colOuter  = vec3(0.140, 0.050, 0.320); // outer curved spacetime sheet
    vec3 colCone   = vec3(0.390, 0.140, 0.760); // royal violet steep conical wall
    vec3 colVortex = vec3(0.780, 0.340, 0.960); // luminous orchid-magenta suction vortex
    vec3 colPhoton = vec3(0.965, 0.800, 1.000); // hot lavender relativistic photon rim

    vec3 surf = mix(colAbyss, colSpace, abyssMask);
    vec3 glowLayers =
      colOuter * (outerCone * 0.88) * abyssMask +
      colCone * (innerCone * 0.84) +
      colVortex * (photonRing * 0.76 + spiralGlow * 0.44) +
      colPhoton * (pow(photonRing, 2.25) * 0.50);
    surf += glowLayers * radialGlowFade;

    // Subtle grazing-angle 3D Fresnel rim sheen along the curved conical lip
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - clamp(abs(dot(normalize(vNormalDir), viewDir)), 0.0, 1.0), 2.3);
    surf += vec3(0.52, 0.26, 0.92) * fresnel * innerCone * 0.32 * radialGlowFade;

    // Anti-aliased 3D Conical Spacetime Grid:
    // 34 inward-curving radial meridians + 17 concentric depth rings CONTINUOUSLY SUCKING INWARD (+uTime)!
    float meridians = 34.0;
    float mCoord = vTheta * meridians;
    float mDist  = abs(fract(mCoord + 0.5) - 0.5);
    float mWidth = max(fwidth(mCoord), 0.005);
    float lineMeridian = (1.0 - smoothstep(0.0, mWidth * 1.42, mDist)) * abyssMask;

    // Note +uTime * 0.76: constant phase moves toward SMALLER vU -> rings contract & plunge DOWN into the cone!
    float rings = 17.0;
    float rCoord = pow(vU, 0.86) * rings + uTime * 0.76;
    float rDist  = abs(fract(rCoord + 0.5) - 0.5);
    float rWidth = max(fwidth(rCoord), 0.005);
    float lineRing = (1.0 - smoothstep(0.0, rWidth * 1.45, rDist)) * abyssMask;

    float gridMask = max(lineMeridian, lineRing);
    float gridHalo = exp(-min(mDist / max(mWidth, 0.007), rDist / max(rWidth, 0.007)) * 0.65) * 0.18 * abyssMask;

    float gridStrength = (0.24 + 0.74 * clamp(innerCone + photonRing + outerCone * 0.35, 0.0, 1.0)) * radialGlowFade * abyssMask;
    vec3 wireColor = mix(vec3(0.54, 0.32, 0.92), vec3(0.96, 0.82, 1.00), clamp(photonRing * 1.3 + innerCone * 0.28, 0.0, 1.0));
    surf += wireColor * (gridMask * 0.72 + gridHalo) * gridStrength;

    // Real-time curved streamline suction light-trails accelerating down the conical walls into the abyss!
    float numStreams = 46.0;
    float sector = floor(vTheta * numStreams);
    float sectorLocal = fract(vTheta * numStreams) - 0.5;
    float seed = hash11(sector * 19.37 + 4.1);
    float speed = 0.28 + 0.34 * hash11(sector * 11.73);
    // Inward motion: progress 0 -> 1 maps uHead from outer cone (0.58) -> deep throat (0.03) with quadratic acceleration!
    float prog = fract(seed + uTime * speed);
    float uHead = 0.58 * pow(1.0 - prog, 1.45) + 0.03;
    float along = vU - uHead;
    // Trail stretches longer as it accelerates closer to the throat
    float trailLen = (0.055 + 0.065 * prog) * (0.75 + 0.5 * seed);
    float streakBody = smoothstep(trailLen, 0.0, along) * smoothstep(-0.015, 0.0, along);
    float streakCore = exp(-pow(sectorLocal * 9.2, 2.0));
    float streakActive = step(0.36, hash11(sector * 7.19));
    vec3 streakCol = mix(vec3(0.88, 0.56, 1.00), vec3(1.00, 0.93, 0.98), prog);
    surf += streakCol * streakBody * streakCore * streakActive * smoothstep(0.60, 0.10, vU) * abyssMask * 0.92;

    gl_FragColor = vec4(surf, alpha);
  }
`;

const ORB_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormalW;
  varying vec3 vWorldPos;
  varying vec3 vLocalPos;

  void main() {
    vLocalPos = position;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const ORB_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform float uTime;
  varying vec3 vNormalW;
  varying vec3 vWorldPos;
  varying vec3 vLocalPos;

  float hash3(vec3 p) {
    p = fract(p * vec3(0.1031, 0.1030, 0.0973));
    p += dot(p, p.yxz + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  float noise3(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(
        mix(hash3(i + vec3(0,0,0)), hash3(i + vec3(1,0,0)), f.x),
        mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x),
        f.y
      ),
      mix(
        mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x),
        mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x),
        f.y
      ),
      f.z
    );
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.52;
    for (int i = 0; i < 4; i++) {
      v += a * noise3(p);
      p = p * 2.03 + vec3(0.29, -0.21, 0.15);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 N = normalize(vNormalW);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float ndv = clamp(dot(N, V), 0.0, 1.0);

    vec3 refr = refract(-V, N, 0.76);
    float t = uTime * 0.22;
    mat2 rot = mat2(cos(t), -sin(t), sin(t), cos(t));
    vec3 samplePos = vLocalPos * 1.42 + refr * 0.55;
    samplePos.xz = rot * samplePos.xz;

    float n1 = fbm(samplePos * 1.50 + vec3(0.0, t * 0.55, 0.0));
    float n2 = fbm(samplePos * 2.65 - vec3(t * 0.42, 0.0, t * 0.35) + n1 * 1.3);
    float swirl = smoothstep(0.26, 0.84, n1 * 0.55 + n2 * 0.62);

    vec3 smokyObsidian = vec3(0.06, 0.025, 0.15);
    vec3 mutedViolet   = vec3(0.33, 0.14, 0.60);
    vec3 softOrchid    = vec3(0.66, 0.36, 0.86);
    vec3 mistLavender  = vec3(0.90, 0.80, 0.98);

    vec3 plasma = mix(smokyObsidian, mutedViolet, smoothstep(0.15, 0.62, swirl));
    plasma = mix(plasma, softOrchid, smoothstep(0.55, 0.88, swirl));
    plasma += mistLavender * pow(smoothstep(0.72, 0.98, n2), 2.2) * 0.32;

    float bottomBounce = pow(clamp(-N.y * 0.62 + 0.38, 0.0, 1.0), 2.2);
    plasma += vec3(0.68, 0.34, 0.90) * bottomBounce * 0.28;

    float fresnel = pow(1.0 - ndv, 3.15);
    vec3 rimCol = mix(vec3(0.60, 0.44, 0.88), vec3(0.92, 0.86, 0.98), fresnel);

    vec3 L1 = normalize(vec3(-0.45, 0.75, 0.68));
    vec3 H1 = normalize(L1 + V);
    float specTop = pow(clamp(dot(N, H1), 0.0, 1.0), 56.0);
    float glassArc = smoothstep(0.80, 0.94, dot(N, normalize(vec3(0.50, -0.32, 0.78)))) * 0.20;

    vec3 col = plasma * (0.76 + 0.24 * ndv) + rimCol * fresnel * 0.52 + vec3(0.96, 0.92, 1.0) * (specTop * 0.44 + glassArc);
    float alpha = clamp(0.38 + swirl * 0.15 + fresnel * 0.22, 0.0, 0.68);

    gl_FragColor = vec4(col, alpha);
  }
`;

// Self-contained 3D Conical Spacetime Horizon curving naturally from the outer sides INWARDS
function evalConicalFunnelPoint(u: number, theta: number, out: [number, number, number]) {
  const r = 0.28 + 2.85 * u + 6.4 * Math.pow(u, 1.85);
  const twist = 0.64 * Math.exp(-2.9 * u);
  const thTw = theta + twist;
  const x = r * Math.cos(thTw) * 1.26;
  const z = r * Math.sin(thTw) * 0.88;

  // Smooth convex outer shoulder rolling naturally inwards & downwards into the steep conical throat
  const y =
    -3.95 * Math.exp(-3.8 * Math.pow(u, 1.38)) -
    0.52 / (1.0 + 4.2 * u * u) +
    0.18 -
    0.32 * Math.pow(u, 2.4);

  out[0] = x;
  out[1] = y;
  out[2] = z;
}

function createSoftGlowSprite(): CanvasTexture | null {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  if (!ctx) return null;
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0.0, 'rgba(255, 245, 255, 1)');
  g.addColorStop(0.28, 'rgba(232, 165, 255, 0.85)');
  g.addColorStop(0.62, 'rgba(147, 51, 234, 0.28)');
  g.addColorStop(1.0, 'rgba(147, 51, 234, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new CanvasTexture(c);
}

export const SkillsGravityWell3D: React.FC<SkillsGravityWell3DProps> = ({
  tiltX = 0,
  tiltY = 0,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const tiltRef = useRef(new Vector2(0, 0));

  useEffect(() => {
    tiltRef.current.set(tiltX, tiltY);
  }, [tiltX, tiltY]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: WebGLRenderer | null = null;
    try {
      renderer = new WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new Scene();
    // 38-degree elevated perspective looking squarely down into the steep 3D conical gravity well
    const camera = new PerspectiveCamera(52, 16 / 9, 0.1, 75);
    camera.position.set(0, 5.45, 9.1);
    camera.lookAt(0, -1.02, 0);

    // 1. High-Resolution Steep 3D Conical Spacetime Funnel Mesh (168 radial x 192 angular)
    const radialSegs = 168;
    const angularSegs = 192;
    const positions: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];
    const tmpPt: [number, number, number] = [0, 0, 0];

    for (let iu = 0; iu <= radialSegs; iu++) {
      const u = iu / radialSegs;
      for (let it = 0; it <= angularSegs; it++) {
        const thetaNorm = it / angularSegs;
        const theta = thetaNorm * Math.PI * 2.0;
        evalConicalFunnelPoint(u, theta, tmpPt);
        positions.push(tmpPt[0], tmpPt[1], tmpPt[2]);
        uvs.push(u, thetaNorm);
      }
    }

    const stride = angularSegs + 1;
    for (let iu = 0; iu < radialSegs; iu++) {
      for (let it = 0; it < angularSegs; it++) {
        const a = iu * stride + it;
        const b = a + stride;
        const c = a + 1;
        const d = b + 1;
        // Upward-facing (+Y) triangle winding
        indices.push(a, c, b, c, d, b);
      }
    }

    const coneGeo = new BufferGeometry();
    coneGeo.setAttribute('position', new Float32BufferAttribute(positions, 3));
    coneGeo.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
    coneGeo.setIndex(indices);
    coneGeo.computeVertexNormals();

    const coneShader = new ShaderMaterial({
      vertexShader: CONE_VERTEX_SHADER,
      fragmentShader: CONE_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
      },
      side: DoubleSide,
      transparent: true,
      depthTest: true,
      depthWrite: true,
    });

    const coneMesh = new Mesh(coneGeo, coneShader);
    coneMesh.renderOrder = 1;
    scene.add(coneMesh);

    // 2. Single Subtle Smoky Translucent Gravity Mass Sphere hovering above the conical mouth
    const orbGeo = new SphereGeometry(1.42, 64, 64);
    const orbMat = new ShaderMaterial({
      vertexShader: ORB_VERTEX_SHADER,
      fragmentShader: ORB_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
      },
      transparent: true,
      depthTest: true,
      depthWrite: false,
    });
    const orbMesh = new Mesh(orbGeo, orbMat);
    orbMesh.position.set(0, 0.45, -0.20);
    orbMesh.renderOrder = 2;
    scene.add(orbMesh);

    // 3. 165 Real-Time Infalling Cosmic Suction Particles (accelerating inward & plunging down the 3D cone!)
    const spriteTex = createSoftGlowSprite();
    const suctionCount = 165;
    const suctionPos = new Float32Array(suctionCount * 3);
    const suctionU = new Float32Array(suctionCount);
    const suctionTheta = new Float32Array(suctionCount);
    const suctionLift = new Float32Array(suctionCount);
    const suctionSpeedScale = new Float32Array(suctionCount);

    for (let i = 0; i < suctionCount; i++) {
      suctionU[i] = 0.08 + Math.random() * 0.72;
      suctionTheta[i] = Math.random() * Math.PI * 2.0;
      suctionLift[i] = 0.04 + Math.random() * 0.28;
      suctionSpeedScale[i] = 0.75 + Math.random() * 0.65;
      evalConicalFunnelPoint(suctionU[i], suctionTheta[i], tmpPt);
      suctionPos[i * 3] = tmpPt[0];
      suctionPos[i * 3 + 1] = tmpPt[1] + suctionLift[i] * suctionU[i];
      suctionPos[i * 3 + 2] = tmpPt[2];
    }

    const suctionGeo = new BufferGeometry();
    suctionGeo.setAttribute('position', new Float32BufferAttribute(suctionPos, 3));
    const suctionMat = new PointsMaterial({
      color: 0xf3d8ff,
      map: spriteTex ?? undefined,
      size: 0.19,
      transparent: true,
      opacity: 0.85,
      blending: AdditiveBlending,
      depthTest: true,
      depthWrite: false,
    });
    const suctionPoints = new Points(suctionGeo, suctionMat);
    suctionPoints.renderOrder = 3;
    scene.add(suctionPoints);

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = Math.max(container.clientWidth, 320);
      const h = Math.max(container.clientHeight, 320);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    handleResize();

    const resizeObs =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
    resizeObs?.observe(container);
    window.addEventListener('resize', handleResize);

    let isVisible = true;
    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isVisible = entries[0]?.isIntersecting ?? true;
            },
            { rootMargin: '220px 0px' }
          )
        : null;
    io?.observe(container);

    let rafId = 0;
    let prevNow = performance.now();
    const startTime = prevNow;
    let smoothX = 0;
    let smoothY = 0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - prevNow) * 0.001, 0.05);
      prevNow = now;
      if (!isVisible || !renderer) return;

      const elapsed = (now - startTime) * 0.001;
      coneShader.uniforms.uTime.value = elapsed;
      orbMat.uniforms.uTime.value = elapsed;

      // Calm gravitational hover of the single translucent sphere above the conical throat
      orbMesh.position.y = 0.45 + Math.sin(elapsed * 0.95) * 0.06;

      // Update real-time gravitational suction particles:
      // Radial infall speed & angular whirlpool velocity both accelerate sharply as u -> 0!
      const posAttr = suctionGeo.getAttribute('position') as Float32BufferAttribute;
      for (let i = 0; i < suctionCount; i++) {
        let u = suctionU[i];
        const sp = suctionSpeedScale[i];
        // Relativistic gravitational acceleration toward conical throat (v ~ 1 / r)
        const radialInfall = (0.042 + 0.075 / (u + 0.13)) * sp;
        const angularWhip = (0.22 + 0.62 / (u + 0.14)) * sp;

        u -= radialInfall * dt;
        suctionTheta[i] += angularWhip * dt;

        // Respawn smoothly out on the wide horizon once swallowed by the event-horizon eye
        if (u <= 0.045) {
          u = 0.68 + Math.random() * 0.18;
          suctionTheta[i] = Math.random() * Math.PI * 2.0;
        }
        suctionU[i] = u;

        evalConicalFunnelPoint(u, suctionTheta[i], tmpPt);
        posAttr.setXYZ(i, tmpPt[0], tmpPt[1] + suctionLift[i] * u, tmpPt[2]);
      }
      posAttr.needsUpdate = true;

      // Coupled 3D camera parallax with cursor tilt
      smoothX += (tiltRef.current.y * 0.052 - smoothX) * 0.065;
      smoothY += (-tiltRef.current.x * 0.042 - smoothY) * 0.065;
      camera.position.set(smoothX, 5.45 + smoothY, 9.1);
      camera.lookAt(0, -1.02, 0);

      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      io?.disconnect();
      resizeObs?.disconnect();
      window.removeEventListener('resize', handleResize);
      coneGeo.dispose();
      coneShader.dispose();
      orbGeo.dispose();
      orbMat.dispose();
      suctionGeo.dispose();
      suctionMat.dispose();
      spriteTex?.dispose();
      renderer?.dispose();
      if (renderer?.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-12 -bottom-24 w-screen max-w-[1760px] -z-10"
      style={{
        WebkitMaskImage:
          'radial-gradient(ellipse closest-side at 50% 50%, #000000 0%, rgba(0,0,0,0.97) 52%, rgba(0,0,0,0.52) 76%, rgba(0,0,0,0.12) 90%, rgba(0,0,0,0) 100%)',
        maskImage:
          'radial-gradient(ellipse closest-side at 50% 50%, #000000 0%, rgba(0,0,0,0.97) 52%, rgba(0,0,0,0.52) 76%, rgba(0,0,0,0.12) 90%, rgba(0,0,0,0) 100%)',
      }}
    />
  );
};
