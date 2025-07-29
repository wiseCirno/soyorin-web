<script setup lang="ts">
import {ref, onMounted, onUnmounted, type Ref} from 'vue';

// 移动比例。表示图片移动的距离是鼠标滑动距离的多少倍，倍率太高图片宽度会不够用
const moveRatio: number = 0.05;

const containerRef: Ref<HTMLDivElement | null> = ref(null);

const targetX: Ref<number> = ref(0);
const currentX: Ref<number> = ref(0);
let animationFrameId: number | null = null;
const isTracking: Ref<boolean> = ref(false);
const startX: Ref<number> = ref(0);

const animate = () => {
  // "粘滞感"，数值越小越粘稠
  currentX.value += (targetX.value - currentX.value) * 0.1;
  imageStyle.value.transform = `translateX(${currentX.value}px)`;
  animationFrameId = requestAnimationFrame(animate);
};

const handleMouseEnter = (event: MouseEvent) => {
  isTracking.value = true;
  startX.value = event.clientX;
};

const handleMouseMove = (event: MouseEvent) => {
  if (!isTracking.value) return;
  const deltaX = event.clientX - startX.value;
  targetX.value = deltaX * moveRatio;
};

const handleMouseLeave = () => {
  isTracking.value = false;
  targetX.value = 0;
};

onMounted(() => {
  const container = containerRef.value;
  if (container) {
    container.addEventListener('mouseenter', handleMouseEnter);
    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);
    animate();
  }
});

onUnmounted(() => {
  const container = containerRef.value;
  if (container) {
    container.removeEventListener('mouseenter', handleMouseEnter);
    container.removeEventListener('mousemove', handleMouseMove);
    container.removeEventListener('mouseleave', handleMouseLeave);
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
    }
  }
});

const imageStyle: Ref<{ transform: string }> = ref({
  transform: 'translateX(0px)',
});
</script>

<template>
  <div class="bg-secondary">
    <BaseNavigation class="sticky top-0 z-50 bg-gaussian-blur"/>

    <div class="min-h-screen flex flex-col gap-y-6 pb-6">
      <div ref="containerRef" class="relative isolate flex items-center justify-center py-16 overflow-hidden">
        <NuxtImg
            alt=""
            src="/home/background.jpg"
            href="/home/background.jpg"
            quality="75"
            format="webp"
            decoding="async"
            :style="imageStyle"
            class="absolute inset-0 -z-10 h-full w-full object-cover dark:brightness-80 scale-115"
        />
        <div class="relative z-10">
          <slot name="title"/>
        </div>
      </div>

      <slot name="gallery"/>

      <UContainer class="px-6 sm:px-6 lg:px-6">
        <slot name="default"/>
      </UContainer>
    </div>

    <BaseFooter/>
  </div>
</template>
