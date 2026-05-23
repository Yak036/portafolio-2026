#include ../includes/avatar-progress/fragment.glsl;
#include ../includes/about-ambient.glsl;

uniform sampler2D uHeadTexture;
uniform vec2 uHeadTextureSize;
uniform vec3 uTint;
uniform float uTintStrength;

varying vec2 vUv;

void main() {
    vec4 tex = texture2D(uHeadTexture, vUv);
    float shade = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
    vec3 tintedColor = uTint * (0.65 + shade * 0.55);

    float progress = getProgress();

    gl_FragColor = vec4(applyAmbient(mix(tex.rgb, tintedColor, uTintStrength)), progress);
}