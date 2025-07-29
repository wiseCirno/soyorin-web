<script lang="ts" setup>
import {computed} from 'vue'
import type {DropdownMenuItem} from "@nuxt/ui"
import {useI18n} from "vue-i18n"

const {locales, setLocale, locale} = useI18n()
type LocaleCode = Parameters<typeof setLocale>[0]

const languageItems = computed<DropdownMenuItem[][]>(() => {
  const availableLocales = locales.value as Array<{ code: string; name: string }>

  return [
    availableLocales.map(lang => ({
      label: lang.name,
      icon: lang.code === locale.value ? 'i-lucide-check' : undefined,
      // 这里编辑器可能会有个警告，但实际上这个字段是用得到的
      onSelect() {
        setLocale(lang.code as LocaleCode)
      }
    }))
  ]
})
</script>

<template>
  <UDropdownMenu :items="languageItems">
    <UButton
        class="border border-default rounded-full"
        icon="i-lucide-languages"
        variant="ghost"
    />
  </UDropdownMenu>
</template>