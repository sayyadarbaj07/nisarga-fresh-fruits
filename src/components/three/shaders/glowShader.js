// Ambient glow / bloom post-processing helper
export const glowVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const glowFragmentShader = /* glsl */ `
  uniform vec3 uGlowColor;
  uniform float uIntensity;
  uniform float uRadius;
  varying vec2 vUv;

  void main() {
    float dist = distance(vUv, vec2(0.5));
    float glow = smoothstep(uRadius, 0.0, dist);
    glow = pow(glow, 2.0);
    gl_FragColor = vec4(uGlowColor * glow * uIntensity, glow * 0.6);
  }
`;

export const createGlowUniforms = (color, options = {}) => ({
    uGlowColor: { value: color },
    uIntensity: { value: options.intensity || 1.0 },
    uRadius: { value: options.radius || 0.5 },
});
