<script lang="ts" setup>
import {useI18n} from "vue-i18n";
import type {NavigationMenuItem} from "@nuxt/ui";

const {t} = useI18n()
const items = computed<NavigationMenuItem[]>(() => {
  return [
    {label: t('page.home.footer.image_source'), to: '/source/images'},
    {label: t('page.home.footer.contact'), to: '/contact'}
  ]
})

const currentYear = new Date().getFullYear();
</script>

<template>
  <USeparator/>
  <UContainer class="pt-6 md:pt-4 pb-6 px-6 sm:px-6 lg:px-6">
    <div class="flex flex-col md:flex-row items-start md:items-center justify-between w-full">
      <UNavigationMenu :items="items" class="-mx-2" variant="link"/>
      <ColorModeSwitch/>
    </div>
    <div class="text-xs text-dimmed leading-snug mt-4 md:mt-2">
      &copy; 2025-{{ currentYear }} | soyorin.org
    </div>
  </UContainer>
</template>