<script setup lang="ts">
</script>

<template>
  <header class="flex justify-between items-center h-16 px-4 md:px-6 border-b border-default">
    <div class="flex gap-x-4">
      <img src="/apple-touch-icon.png" alt="soyorin" class="size-8 cursor-pointer" @click="navigateTo('/')"/>
      <h2 class="text-xl font-title cursor-default">
        soyorin.org
      </h2>
    </div>

    <div class="hidden lg:block whitespace-nowrap">
    </div>

    <div class="flex gap-x-2">
      <LanguageSwitch/>
      <UButton
          class="border border-default rounded-full"
          icon="i-lucide-github"
          variant="ghost"
          @click="navigateTo('https://github.com/wiseCirno', {external: true})"
      />
    </div>
  </header>
</template>
