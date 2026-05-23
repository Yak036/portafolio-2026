#include ../includes/avatar-progress/fragment.glsl;
#include ../includes/about-ambient.glsl;

uniform sampler2D uMatcap;
uniform vec3 uTint;
uniform float uTintStrength;

varying vec3 vViewNormal;
varying vec3 vViewPosition;
varying vec3 vNormal;

void main() {
    vec3 viewDir = normalize(vViewPosition);

    vec3 x = normalize(vec3(viewDir.z, 0.0, -viewDir.x));
    vec3 y = cross(viewDir, x);
    vec2 uv = vec2(dot(x, vNormal), dot(y, vNormal)) * 0.495 + 0.5;

    vec3 matcapColor = texture2D(uMatcap, uv).rgb;
    float shade = dot(matcapColor, vec3(0.299, 0.587, 0.114));
    vec3 tintedColor = uTint * (0.58 + shade * 0.7);

    float progress = getProgress();

    matcapColor = applyAmbient(mix(matcapColor, tintedColor, uTintStrength));

    gl_FragColor = vec4(matcapColor, progress);
}