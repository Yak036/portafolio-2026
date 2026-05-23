<script setup lang="ts">
import { ref } from "vue";

const stack = [
  { label: "Vue", icon: "vue", color: "#42b883" },
  { label: "React", icon: "react", color: "#61dafb" },
  { label: "Angular", icon: "angular", color: "#dd0031" },
  { label: "TypeScript", icon: "typescript", color: "#3178c6" },
  { label: "PHP", icon: "php", color: "#777bb4" },
  { label: "Laravel", icon: "laravel", color: "#ff2d20" },
  { label: "Node.js", icon: "node", color: "#68a063" },
  { label: "Java", icon: "java", color: "#f89820" },
  { label: "Docker", icon: "docker", color: "#2496ed" },
  { label: "Git", icon: "git", color: "#f05032" },
  { label: "PostgreSQL", icon: "database", color: "#336791" },
  { label: "Azure DevOps", icon: "cloud", color: "#0078d4" },
] as const;

const services = [
  {
    label: "Frontend",
    value: "Interfaces modernas",
    skills: ["JavaScript", "TypeScript", "React", "Vue", "Angular", "Next.js", "HTML5", "CSS/Sass"],
  },
  {
    label: "Backend",
    value: "APIs y servicios",
    skills: ["PHP", "Laravel", "Node.js", "Express.js", "Java", "Spring Boot", "Django", "CodeIgniter"],
  },
  {
    label: "Mobile",
    value: "Apps moviles",
    skills: ["React Native", "Expo", "Flutter", "Android", "NFC", "Biometria"],
  },
  {
    label: "Data & DevOps",
    value: "Datos y despliegue",
    skills: ["MySQL", "PostgreSQL", "Docker", "Git", "GitHub", "GitLab", "Azure DevOps", "Keycloak"],
  },
] as const;

const terminalLines = [
  "$ whoami",
  "ramces-vera --full-stack",
  "$ build --focus performance",
  "deploying secure APIs...",
  "status: ready",
] as const;

const architectureNodes = [
  { key: "client", title: "Client", detail: "Web / Mobile" },
  { key: "frontend", title: "Frontend", detail: "Vue / React" },
  { key: "gateway", title: "API Gateway", detail: "REST / JSON" },
  { key: "backend", title: "Backend", detail: "Laravel / Node / Java" },
  { key: "auth", title: "Auth", detail: "Keycloak / JWT" },
  { key: "cache", title: "Cache", detail: "Redis" },
  { key: "queue", title: "Jobs", detail: "Queues / Workers" },
  { key: "database", title: "Database", detail: "PostgreSQL / MySQL" },
  { key: "deploy", title: "Deploy", detail: "Docker / CI/CD" },
] as const;

const openServices = ref<string[]>([]);

const toggleService = (label: string) => {
  openServices.value = openServices.value.includes(label)
    ? openServices.value.filter((serviceLabel) => serviceLabel !== label)
    : [...openServices.value, label];
};
</script>

<template>
  <section class="tech-scene">
    <div class="tech-scene-grid"></div>
    <div class="tech-scene-glow tech-scene-glow-left"></div>
    <div class="tech-scene-glow tech-scene-glow-right"></div>

    <div class="tech-scene-orbit">
      <span
        v-for="(item, index) in stack"
        :key="item.label"
        class="tech-scene-chip"
        :data-label="item.label"
        :title="item.label"
        :style="{ '--index': index, '--total': stack.length, '--tech-color': item.color }"
      >
        <span class="tech-scene-chip-label">{{ item.label }}</span>
        <svg v-if="item.icon === 'vue'" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M8 12h13l11 19 11-19h13L32 53 8 12Z" />
          <path d="M21 12h10l1 2 1-2h10L32 31 21 12Z" />
        </svg>
        <svg v-else-if="item.icon === 'react'" viewBox="0 0 64 64" aria-hidden="true">
          <circle cx="32" cy="32" r="5" />
          <ellipse cx="32" cy="32" rx="25" ry="9" />
          <ellipse cx="32" cy="32" rx="25" ry="9" transform="rotate(60 32 32)" />
          <ellipse cx="32" cy="32" rx="25" ry="9" transform="rotate(120 32 32)" />
        </svg>
        <svg v-else-if="item.icon === 'angular'" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M32 6 55 15 51 48 32 59 13 48 9 15 32 6Z" />
          <path d="M22 48 32 15l10 33h-7l-2-7h-8l-2 7h-7Zm5-13h10l-5-15-5 15Z" />
        </svg>
        <svg v-else-if="item.icon === 'typescript'" viewBox="0 0 64 64" aria-hidden="true">
          <rect x="10" y="10" width="44" height="44" rx="8" />
          <path d="M19 24h22M30 24v22M43 31c-2-2-8-2-8 2 0 6 12 2 12 9 0 5-9 5-12 1" />
        </svg>
        <svg v-else-if="item.icon === 'php'" viewBox="0 0 64 64" aria-hidden="true">
          <ellipse cx="32" cy="32" rx="27" ry="16" />
          <path
            d="M16 39 20 25h8c5 0 6 7 1 9h-6l-1 5M35 25l-4 14M37 32h8M40 25l-4 14M47 39l4-14h7c5 0 6 7 1 9h-6l-1 5"
          />
        </svg>
        <svg v-else-if="item.icon === 'laravel'" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M13 16 29 7l16 9v18L29 43 13 34V16Z" />
          <path d="M45 16 29 25 13 16M29 25v18M20 38l16 9 15-9V25" />
        </svg>
        <svg v-else-if="item.icon === 'node'" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M32 6 55 19v26L32 58 9 45V19L32 6Z" />
          <path d="M22 40V25l20 15V25" />
        </svg>
        <svg v-else-if="item.icon === 'java'" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M26 12c8 6-8 8 1 15M36 8c9 8-11 10-1 18" />
          <path d="M18 33c9 4 22 4 32 0M17 41c10 5 24 5 34 0M22 49c7 3 18 3 25 0" />
          <path d="M21 31h27l-3 20H24l-3-20Z" />
        </svg>
        <svg v-else-if="item.icon === 'docker'" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M10 34h43c-2 12-10 19-23 19-11 0-18-6-20-19Z" />
          <path d="M17 25h7v7h-7zM26 25h7v7h-7zM35 25h7v7h-7zM26 16h7v7h-7zM35 16h7v7h-7z" />
          <path d="M52 29c3-1 5 0 7 2-2 2-4 3-7 3" />
        </svg>
        <svg v-else-if="item.icon === 'git'" viewBox="0 0 64 64" aria-hidden="true">
          <path d="M32 6 58 32 32 58 6 32 32 6Z" />
          <path d="M23 23l18 18M25 25a4 4 0 1 0-1-1M40 24a4 4 0 1 0 1 1M40 40a4 4 0 1 0 1 1M32 32V20" />
        </svg>
        <svg v-else-if="item.icon === 'database'" viewBox="0 0 64 64" aria-hidden="true">
          <ellipse cx="32" cy="17" rx="19" ry="8" />
          <path d="M13 17v30c0 4 9 8 19 8s19-4 19-8V17M13 32c0 4 9 8 19 8s19-4 19-8" />
        </svg>
        <svg v-else viewBox="0 0 64 64" aria-hidden="true">
          <path d="M22 45H47a10 10 0 0 0 0-20 16 16 0 0 0-30-3A12 12 0 0 0 22 45Z" />
          <path d="M25 35h14M32 28v14" />
        </svg>
      </span>
    </div>

    <div class="tech-scene-panel tech-scene-terminal">
      <div class="tech-scene-terminal-header">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <div class="tech-scene-terminal-body">
        <p v-for="(line, index) in terminalLines" :key="line" :style="{ '--line': index }">
          {{ line }}
        </p>
      </div>
    </div>

    <div class="tech-scene-architecture" aria-hidden="true">
      <svg class="tech-scene-architecture-lines" viewBox="0 0 700 340" preserveAspectRatio="none">
        <path class="tech-scene-architecture-line tech-scene-architecture-line-main" d="M52 172 H178 H318 H464 H626" />
        <path class="tech-scene-architecture-line tech-scene-architecture-line-branch" d="M318 172 V70 H464" />
        <path class="tech-scene-architecture-line tech-scene-architecture-line-branch" d="M464 172 V70 H626" />
        <path class="tech-scene-architecture-line tech-scene-architecture-line-branch" d="M464 172 V274 H318" />
        <path class="tech-scene-architecture-line tech-scene-architecture-line-branch" d="M464 172 V274 H626" />
      </svg>
      <article
        v-for="node in architectureNodes"
        :key="node.key"
        class="tech-scene-node"
        :class="`tech-scene-node-${node.key}`"
      >
        <span>{{ node.title }}</span>
        <strong>{{ node.detail }}</strong>
      </article>
    </div>

    <div class="tech-scene-services">
      <article
        v-for="service in services"
        :key="service.label"
        class="tech-scene-service"
        :class="{ 'tech-scene-service-open': openServices.includes(service.label) }"
      >
        <button
          class="tech-scene-service-trigger"
          type="button"
          :aria-expanded="openServices.includes(service.label)"
          @click.stop="toggleService(service.label)"
        >
          <span>{{ service.label }}</span>
          <strong>{{ service.value }}</strong>
          <span class="tech-scene-service-toggle" aria-hidden="true">
            {{ openServices.includes(service.label) ? "-" : "+" }}
          </span>
        </button>
        <div v-if="openServices.includes(service.label)" class="tech-scene-service-list">
          <span v-for="skill in service.skills" :key="skill">{{ skill }}</span>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped lang="scss">
.tech-scene {
  position: relative;
  width: 100%;
  height: calc(var(--lvh) * 100);
  overflow: hidden;
  background:
    radial-gradient(circle at 72% 18%, rgba(245, 183, 0, 0.24), transparent 32%),
    radial-gradient(circle at 18% 78%, rgba(14, 165, 233, 0.2), transparent 34%),
    linear-gradient(135deg, #fff9e8 0%, #fff3c4 46%, #f7eecf 100%);

  &-grid {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(17, 24, 39, 0.08) 1px, transparent 1px),
      linear-gradient(90deg, rgba(17, 24, 39, 0.08) 1px, transparent 1px);
    background-size: 42px 42px;
    mask-image: radial-gradient(circle at 50% 50%, black 0%, transparent 72%);
    animation: tech-scene-grid 18s linear infinite;
  }

  &-glow {
    position: absolute;
    width: 320px;
    height: 320px;
    border-radius: 50%;
    filter: blur(70px);
    opacity: 0.5;

    &-left {
      left: 8%;
      bottom: 10%;
      background: var(--color-cyan-400);
      animation: tech-scene-float 9s ease-in-out infinite;
    }

    &-right {
      top: 8%;
      right: 8%;
      background: var(--color-accent-400);
      animation: tech-scene-float 11s ease-in-out infinite reverse;
    }
  }

  &-panel,
  &-service,
  &-node,
  &-chip {
    box-shadow: 0 18px 60px rgba(17, 24, 39, 0.14);
    backdrop-filter: blur(14px);
  }

  &-terminal {
    position: absolute;
    left: var(--space-outer);
    bottom: 18%;
    width: min(420px, calc(100% - var(--space-outer) * 2));
    border: 1px solid rgba(17, 24, 39, 0.18);
    border-radius: var(--radius-xl);
    background: rgba(17, 24, 39, 0.92);
    color: #fff9e8;
    font-family: "ProFontWindows", monospace;
    overflow: hidden;
    animation: tech-scene-terminal 0.8s var(--ease-smooth) both;

    @include mixins.mq("md") {
      left: var(--space-outer);
      bottom: 12%;
      width: min(360px, calc(100% - var(--space-outer) * 2));
    }

    @include mixins.mq("lg") {
      left: 8%;
      bottom: 16%;
      width: min(420px, calc(100% - var(--space-outer) * 2));
    }
  }

  &-terminal-header {
    display: flex;
    gap: var(--space-xs);
    padding: var(--space-sm) var(--space-md);
    background: rgba(255, 255, 255, 0.08);

    span {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--color-accent-400);

      &:nth-child(2) {
        background: var(--color-cyan-400);
      }

      &:nth-child(3) {
        background: #fff9e8;
      }
    }
  }

  &-terminal-body {
    padding: var(--space-md);
    display: flex;
    flex-direction: column;
    gap: var(--space-xs);

    p {
      opacity: 0;
      transform: translateY(8px);
      animation: tech-scene-line 0.45s ease-out forwards;
      animation-delay: calc(var(--line) * 0.32s + 0.35s);
    }
  }

  &-orbit {
    position: absolute;
    right: 4%;
    top: 18%;
    width: min(260px, 72vw);
    aspect-ratio: 1;
    border: 1px dashed rgba(17, 24, 39, 0.16);
    border-radius: 50%;
    opacity: 0.28;
    pointer-events: none;

    @media (min-width: 768px) {
      right: 1%;
      top: 14%;
      width: 330px;
      opacity: 0.42;
    }

    @include mixins.mq("md") {
      right: 2%;
      top: 9%;
      width: min(420px, 52vw);
      opacity: 0.55;
    }

    @include mixins.mq("lg") {
      right: 9%;
      top: 10%;
      width: min(540px, 42vw);
      opacity: 1;
      pointer-events: auto;
    }
  }

  &-chip {
    --angle: calc((360deg / var(--total)) * var(--index));
    --radius: 105px;

    position: absolute;
    top: 50%;
    left: 50%;
    width: 44px;
    height: 44px;
    border: 1px solid color-mix(in srgb, var(--tech-color), white 38%);
    border-radius: 50%;
    background:
      radial-gradient(circle at 35% 25%, rgba(255, 255, 255, 0.95), transparent 45%),
      color-mix(in srgb, var(--tech-color), white 84%);
    color: var(--tech-color);
    display: grid;
    place-items: center;
    animation: tech-scene-orbit-chip 26s linear infinite;
    animation-delay: calc(var(--index) * -3.25s);
    box-shadow:
      0 18px 60px rgba(17, 24, 39, 0.14),
      0 0 22px color-mix(in srgb, var(--tech-color), transparent 72%);

    &::after {
      content: attr(data-label);
      position: absolute;
      left: 50%;
      bottom: -28px;
      transform: translateX(-50%) translateY(4px);
      border-radius: 100px;
      background: rgba(17, 24, 39, 0.9);
      color: var(--color-white-400);
      font-size: var(--font-size-xxs);
      font-weight: 800;
      opacity: 0;
      padding: 4px 8px;
      pointer-events: none;
      transition:
        opacity 0.2s ease,
        transform 0.2s ease;
      white-space: nowrap;
    }

    @include mixins.hover {
      &:hover::after {
        opacity: 1;
        transform: translateX(-50%) translateY(0);
      }
    }

    svg {
      width: 24px;
      height: 24px;
      fill: color-mix(in srgb, currentColor, transparent 84%);
      stroke: currentColor;
      stroke-linecap: round;
      stroke-linejoin: round;
      stroke-width: 4;
      filter: drop-shadow(0 3px 6px color-mix(in srgb, currentColor, transparent 78%));
    }

    svg path,
    svg circle,
    svg ellipse,
    svg rect {
      vector-effect: non-scaling-stroke;
    }

    &-label {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
      white-space: nowrap;
    }

    @include mixins.mq("md") {
      --radius: 200px;
    }

    @media (min-width: 768px) and (max-width: 839px) {
      --radius: 148px;
    }

    @media (min-width: 768px) {
      width: 52px;
      height: 52px;

      svg {
        width: 30px;
        height: 30px;
      }
    }

    @include mixins.mq("lg") {
      --radius: 250px;
    }
  }

  &-architecture {
    position: absolute;
    left: 40%;
    bottom: 8%;
    width: min(720px, 58vw);
    height: 330px;
    display: none;

    @media (min-width: 768px) {
      display: block;
      left: 42%;
      bottom: 22%;
      width: min(560px, 68vw);
      height: 260px;
      transform: scale(0.48);
      transform-origin: left bottom;
      opacity: 0.78;
    }

    @include mixins.mq("md") {
      display: block;
      left: 36%;
      bottom: 8%;
      width: min(520px, 62vw);
      height: 245px;
      transform: scale(0.72);
      transform-origin: right bottom;
    }

    @include mixins.mq("lg") {
      left: 40%;
      bottom: 8%;
      width: min(720px, 58vw);
      height: 330px;
      transform: none;
    }

    &-lines {
      position: absolute;
      inset: 0;
      overflow: visible;
    }

    &-line {
      fill: none;
      stroke: var(--color-accent-400);
      stroke-dasharray: 9 12;
      stroke-linecap: round;
      stroke-width: 2;
      filter: drop-shadow(0 0 8px rgba(245, 183, 0, 0.45));
      animation: tech-scene-architecture-flow 1.6s linear infinite;

      &-branch {
        animation-delay: 0.35s;
        opacity: 0.75;
      }
    }
  }

  &-node {
    position: absolute;
    z-index: 2;
    width: 124px;
    min-height: 54px;
    padding: var(--space-xs) var(--space-sm);
    border: 1px solid rgba(245, 183, 0, 0.45);
    border-radius: var(--radius-lg);
    background: rgba(17, 24, 39, 0.9);
    color: var(--color-white-400);
    display: flex;
    flex-direction: column;
    gap: 2px;
    animation: tech-scene-pulse 2.4s ease-in-out infinite;

    &-client {
      left: 0;
      top: 144px;
    }

    &-frontend {
      left: 142px;
      top: 144px;
      animation-delay: 0.3s;
    }

    &-gateway {
      left: 284px;
      top: 144px;
      animation-delay: 0.6s;
    }

    &-backend {
      left: 426px;
      top: 144px;
      animation-delay: 0.9s;
    }

    &-auth {
      left: 426px;
      top: 42px;
      animation-delay: 1.1s;
    }

    &-cache {
      left: 576px;
      top: 42px;
      animation-delay: 1.3s;
    }

    &-queue {
      left: 284px;
      top: 246px;
      animation-delay: 1.5s;
    }

    &-database {
      left: 576px;
      top: 144px;
      animation-delay: 1.7s;
    }

    &-deploy {
      left: 576px;
      top: 246px;
      animation-delay: 1.9s;
    }

    span {
      color: var(--color-accent-400);
      font-size: var(--font-size-xs);
      font-weight: 900;
      text-transform: uppercase;
    }

    strong {
      color: var(--color-white-400);
      font-size: var(--font-size-xxs);
      line-height: 1.15;
      opacity: 0.86;
    }
  }

  &-services {
    position: absolute;
    z-index: 3;
    left: var(--space-outer);
    right: var(--space-outer);
    bottom: var(--space-outer);
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-sm);
    align-items: start;

    @include mixins.mq("md") {
      left: var(--space-outer);
      right: auto;
      top: 11%;
      bottom: auto;
      width: 360px;
    }

    @include mixins.mq("lg") {
      left: auto;
      right: 8%;
      top: 13%;
    }
  }

  &-service {
    border: 1px solid rgba(17, 24, 39, 0.12);
    border-radius: var(--radius-lg);
    background: rgba(255, 249, 232, 0.78);
    padding: var(--space-xs);
    animation: tech-scene-card 0.75s var(--ease-smooth) both;
    align-self: start;
    transition:
      background 0.2s ease,
      border-color 0.2s ease,
      transform 0.2s ease,
      box-shadow 0.2s ease;

    &:nth-child(2) {
      animation-delay: 0.1s;
    }

    &:nth-child(3) {
      animation-delay: 0.2s;
    }

    &:nth-child(4) {
      animation-delay: 0.3s;
    }

    &-open {
      background: rgba(255, 249, 232, 0.96);
      border-color: rgba(245, 183, 0, 0.72);
      box-shadow: 0 22px 70px rgba(245, 183, 0, 0.2);
      transform: translateY(-2px);
      z-index: 4;
    }

    &-trigger {
      position: relative;
      width: 100%;
      border: 1px solid rgba(245, 183, 0, 0.42);
      border-radius: calc(var(--radius-lg) - 4px);
      background: linear-gradient(90deg, rgba(245, 183, 0, 0.16), rgba(255, 249, 232, 0.3)), rgba(255, 255, 255, 0.16);
      color: var(--color-text-400);
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: var(--space-xxs);
      align-items: flex-start;
      min-height: 72px;
      padding: var(--space-sm) calc(var(--space-xl) + var(--space-xs)) var(--space-sm) var(--space-sm);
      text-align: left;
      transition:
        border-color 0.2s ease,
        background 0.2s ease,
        transform 0.2s ease;

      @include mixins.hover {
        &:hover {
          border-color: var(--color-accent-400);
          background:
            linear-gradient(90deg, rgba(245, 183, 0, 0.28), rgba(255, 249, 232, 0.44)), rgba(255, 255, 255, 0.2);
          transform: translateY(-1px);
        }
      }
    }

    &-trigger span:not(.tech-scene-service-toggle) {
      color: var(--color-text-300);
      font-size: var(--font-size-xs);
      font-weight: 800;
      text-transform: uppercase;
    }

    &-trigger strong {
      font-size: var(--font-size-sm);
      line-height: 1.15;
    }

    &-toggle {
      position: absolute;
      top: 50%;
      right: var(--space-sm);
      width: 26px;
      height: 26px;
      border-radius: 50%;
      background: var(--color-accent-400);
      color: var(--color-accent-text-400);
      display: grid;
      place-items: center;
      font-size: var(--font-size-lg);
      font-weight: 900;
      line-height: 1;
      transform: translateY(-50%);
      transition: transform 0.2s ease;
    }

    &-open &-toggle {
      transform: translateY(-50%) rotate(180deg);
    }

    &-list {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-xs);
      margin-top: var(--space-sm);
      padding: 0 var(--space-xs) var(--space-xs);
      animation: tech-scene-service-open 0.22s ease-out both;

      span {
        border-radius: 100px;
        background: rgba(17, 24, 39, 0.08);
        color: var(--color-text-400);
        font-size: var(--font-size-xs);
        font-weight: 800;
        padding: 5px 8px;
      }
    }
  }
}

@keyframes tech-scene-grid {
  from {
    background-position: 0 0;
  }
  to {
    background-position: 84px 84px;
  }
}

@keyframes tech-scene-float {
  0%,
  100% {
    transform: translate3d(0, 0, 0) scale(1);
  }
  50% {
    transform: translate3d(24px, -18px, 0) scale(1.08);
  }
}

@keyframes tech-scene-orbit-chip {
  from {
    transform: translate(-50%, -50%) rotate(var(--angle)) translateX(var(--radius)) rotate(calc(var(--angle) * -1));
  }
  to {
    transform: translate(-50%, -50%) rotate(calc(var(--angle) + 360deg)) translateX(var(--radius))
      rotate(calc((var(--angle) + 360deg) * -1));
  }
}

@keyframes tech-scene-terminal {
  from {
    opacity: 0;
    transform: translateY(24px) rotate(-2deg);
  }
  to {
    opacity: 1;
    transform: translateY(0) rotate(-2deg);
  }
}

@keyframes tech-scene-line {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes tech-scene-card {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes tech-scene-service-open {
  from {
    opacity: 0;
    transform: translateY(-8px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes tech-scene-pulse {
  0%,
  100% {
    box-shadow: 0 18px 60px rgba(17, 24, 39, 0.16);
  }
  50% {
    box-shadow: 0 18px 70px rgba(245, 183, 0, 0.38);
  }
}

@keyframes tech-scene-architecture-flow {
  to {
    stroke-dashoffset: -42;
  }
}

@keyframes tech-scene-flow {
  0%,
  100% {
    opacity: 0.35;
  }
  50% {
    opacity: 1;
  }
}
</style>
