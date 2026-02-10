// Premium GLSL Fruit Shader — Fresnel glow, specular shine, subtle animation
export const fruitVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uDisplacement;
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec2 vUv;
  varying vec3 vViewPosition;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);

    // Subtle organic breathing displacement
    vec3 pos = position;
    float displacement = sin(pos.y * 3.0 + uTime * 0.8) * uDisplacement;
    displacement += sin(pos.x * 4.0 + uTime * 0.6) * uDisplacement * 0.5;
    pos += normal * displacement;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vViewPosition = -mvPosition.xyz;
    vPosition = pos;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const fruitFragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uGlowColor;
  uniform float uGlowIntensity;
  uniform float uFresnelPower;
  uniform float uTime;
  uniform float uSpecularStrength;
  uniform float uShininess;

  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec2 vUv;
  varying vec3 vViewPosition;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);

    // ---- Fresnel Rim Glow ----
    float fresnel = pow(1.0 - abs(dot(normal, viewDir)), uFresnelPower);
    vec3 rimGlow = uGlowColor * fresnel * uGlowIntensity;

    // ---- Directional Light ----
    vec3 lightDir = normalize(vec3(1.0, 1.0, 0.5));
    float diffuse = max(dot(normal, lightDir), 0.0);

    // ---- Specular Highlight (Blinn-Phong) ----
    vec3 halfDir = normalize(lightDir + viewDir);
    float spec = pow(max(dot(normal, halfDir), 0.0), uShininess);
    vec3 specular = vec3(1.0) * spec * uSpecularStrength;

    // ---- Traveling Light Pass (shimmer) ----
    float lightPass = sin(vPosition.y * 5.0 + uTime * 1.5) * 0.5 + 0.5;
    lightPass = smoothstep(0.6, 1.0, lightPass) * 0.15;

    // ---- Subsurface Scattering Approximation ----
    float sss = max(dot(viewDir, -lightDir), 0.0);
    sss = pow(sss, 3.0) * 0.15;
    vec3 sssColor = uColor * sss;

    // ---- Combine ----
    vec3 ambient = uColor * 0.25;
    vec3 color = ambient + uColor * diffuse * 0.8 + specular + rimGlow + lightPass * uGlowColor + sssColor;

    // ---- Subtle color variation based on UV ----
    float variation = sin(vUv.x * 10.0 + vUv.y * 8.0) * 0.03;
    color += variation;

    gl_FragColor = vec4(color, 1.0);
  }
`;

// Default uniforms factory
export const createFruitUniforms = (color, glowColor, options = {}) => ({
  uTime: { value: 0 },
  uColor: { value: color },
  uGlowColor: { value: glowColor },
  uGlowIntensity: { value: options.glowIntensity || 0.6 },
  uFresnelPower: { value: options.fresnelPower || 2.5 },
  uDisplacement: { value: options.displacement || 0.008 },
  uSpecularStrength: { value: options.specularStrength || 0.5 },
  uShininess: { value: options.shininess || 32.0 },
});
