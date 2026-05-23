<template>
  <span class="logo-svg" aria-hidden="true"></span>
</template>

<style scoped lang="scss">
.logo-svg {
  display: block;
  width: 42px;
  aspect-ratio: 1;
  background: var(--icon-color);
  mask: url("/meta/logo-rv.svg") center / contain no-repeat;

  @include mixins.mq("md") {
    width: 48px;
  }
}
</style>
