<script lang="ts" setup>
const colorMode = useColorMode()

const modeButtons = [
  {mode: 'system', icon: 'i-lucide-monitor', label: 'System'},
  {mode: 'light', icon: 'i-lucide-sun', label: 'Light'},
  {mode: 'dark', icon: 'i-lucide-moon', label: 'Dark'},
] as const

const activeMode = computed(() => colorMode.preference)

function onClickMode(mode: typeof modeButtons[number]['mode']) {
  colorMode.preference = mode
}
</script>

<template>
  <div class="inline-flex border border-default rounded-full p-[2px]">
    <UButton
        v-for="btn in modeButtons"
        :key="btn.mode"
        :active="activeMode === btn.mode"
        active-variant="soft"
        class="rounded-full"
        :icon="btn.icon"
        size="xs"
        variant="link"
        @click="onClickMode(btn.mode)"
    />
  </div>
</template>
