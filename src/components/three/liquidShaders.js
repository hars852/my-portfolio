export const portalVertexShader = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uHover;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float wave = sin(pos.y * 4.0 + uTime * 2.5) * cos(pos.x * 3.0 + uTime * 2.0);
    pos.z += wave * (0.04 + uHover * 0.06);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

export const portalFragmentShader = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uHover;
  uniform vec3 uColor;
  uniform float uOpacity;

  // Compact 2D hash & value noise for organic liquid swirl
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv - 0.5;
    float dist = length(uv);

    vec2 flow = vec2(
      fbm(uv * 3.5 + vec2(uTime * 0.35, -uTime * 0.25)),
      fbm(uv * 3.5 + vec2(-uTime * 0.25, uTime * 0.4))
    );

    float liquid = fbm(uv * 4.5 + flow * 1.6 + uTime * 0.2);
    float ring = smoothstep(0.62, 0.12, dist);

    vec3 baseCol = uColor * (0.55 + liquid * 1.15);
    vec3 highlight = mix(uColor, vec3(1.0), 0.65) * smoothstep(0.55, 0.85, liquid);
    vec3 finalCol = (baseCol + highlight * (0.45 + uHover * 0.5)) * ring;

    float alpha = clamp((ring * (0.55 + liquid * 0.45) + uHover * 0.25) * uOpacity, 0.0, 1.0);
    gl_FragColor = vec4(finalCol, alpha);
  }
`

export const floorVertexShader = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float ripple = sin(pos.x * 0.6 + uTime * 1.2) * cos(pos.y * 0.4 + uTime * 0.9) * 0.06;
    pos.z += ripple;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

export const floorFragmentShader = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec3 uAccent;

  void main() {
    vec2 grid = abs(fract(vUv * vec2(12.0, 48.0) - 0.5) - 0.5) / fwidth(vUv * vec2(12.0, 48.0));
    float line = min(grid.x, grid.y);
    float gridMask = 1.0 - min(line, 1.0);

    float centerGlow = smoothstep(0.45, 0.0, abs(vUv.x - 0.5));
    float pulse = 0.5 + 0.5 * sin(vUv.y * 18.0 - uTime * 2.0);
    float mouseDist = length(vUv - (uMouse * 0.5 + 0.5));
    float mouseGlow = smoothstep(0.35, 0.0, mouseDist) * 0.35;

    vec3 col = mix(vec3(0.08, 0.11, 0.22), uAccent, gridMask * 0.35 + centerGlow * 0.18 * pulse + mouseGlow);
    gl_FragColor = vec4(col, 1.0);
  }
`
