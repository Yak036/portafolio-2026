import { ref, watch, onMounted } from "vue";
import gsap from "gsap";

export const preloaderVisible = ref(true);

export const usePreloader = () => {
  const progress = ref(0);

  onMounted(() => {
    // The old portfolio preloaded 3D assets here. The current hero is CSS/Vue based,
    // so a short entrance keeps the animation polished without blocking on unused GLB files.
    gsap.to(progress, { value: 1, duration: 0.65, ease: "power2.out" });
  });

  watch(
    progress,
    (newProgress) => {
      const rect = document.querySelector(".preloader-rect") as HTMLElement;
      const preloader = document.querySelector(".preloader") as HTMLElement;
      if (newProgress === 1) {
        gsap.delayedCall(0.2, () => {
          document.body.classList.remove("is-loading");
          preloader.classList.add("preloader-hidden");
          preloaderVisible.value = false;
        });
      }

      if (rect) rect.style.transform = `scaleY(${newProgress})`;
    },
    { immediate: true },
  );
};
