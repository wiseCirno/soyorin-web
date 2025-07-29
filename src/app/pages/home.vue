<script setup lang="ts">
import HomeLayout from "~/layouts/HomeLayout.vue"
import type {ImageDetail} from "~/type/ImageDetail"

const {href: siteUrl} = useRequestURL()
useSeoMeta({
  title: 'soyorin.org | 分享，闲聊，漫画，实用工具',
  description: '欢迎来到 soyorin.org！我们为 mygo 的同好们打造了一个可以自由分享、轻松闲聊、共赏漫画的平台，并集成了多种实用工具。期待与你一同交流与成长。',
  ogTitle: 'soyorin~ | 分享，闲聊，漫画，实用工具',
  ogDescription: 'soyorin 的神秘小站',
  ogImage: 'https://soyorin.org/home/og-image.jpg',
  ogUrl: siteUrl,
  ogType: 'website',

  twitterCard: 'summary_large_image',
  twitterTitle: 'soyorin~ | 分享，闲聊，漫画，实用工具',
  twitterDescription: 'soyorin 的神秘小站',
  twitterImage: 'https://soyorin.org/home/og-image.jpg'
})

const {data: carouselImages, pending, error} = await useLazyFetch<ImageDetail[]>('/api/home/images')

const galleryImages = computed(() => {
  if (!carouselImages.value) {
    return []
  }
  return carouselImages.value
      .filter(image => image.slot === 'gallery')
      .map(image => image.path)
})
</script>

<template>
  <HomeLayout>
    <template #title>
      <h1 class="text-neutral-50 text-center font-semibold font-title cursor-default
           text-[48px] lg:text-[64px]
           [text-shadow:0_1px_2px_rgba(0,0,0,0.5),_0_0_10px_rgba(0,0,0,0.7)]">
        soyorin.org
      </h1>

      <h2 class="text-[16px] lg:text-[20px] text-neutral-50 text-center font-semibold mt-6 cursor-default
           [text-shadow:0_1px_2px_rgba(0,0,0,0.6),_0_0_5px_rgba(0,0,0,0.8)]">
        LOVE NAGASAKI SOYO FOREVER.
      </h2>
    </template>

    <template #gallery>
      <div class="px-6 sm:px-0">
        <template v-if="pending">
          <div class="flex items-center gap-x-4">
            <div
                v-for="i in galleryImages.length"
                :key="`skeleton-${i}`"
                class="basis-full sm:basis-1/2 lg:basis-1/4 2xl:basis-1/6 flex-shrink-0"
            >
              <USkeleton class="w-full rounded-lg h-80 sm:h-96"/>
            </div>
          </div>
        </template>
        <template v-else>
          <UCarousel
              v-slot="{ item }"
              autoplay
              loop
              :items="galleryImages"
              :ui="{ item: 'basis-full sm:basis-1/2 lg:basis-1/4 2xl:basis-1/6' }"
              :duration="40"
          >
            <NuxtImg
                alt="soyorin"
                :src="item"
                :href="item"
                quality="75"
                format="webp"
                loading="lazy"
                decoding="async"
                class="object-cover w-full rounded-lg h-80 sm:h-96 dark:brightness-80"
                sizes="100vw sm:50vw lg:25vw 2xl:16.6vw"
            />
          </UCarousel>
        </template>
      </div>
    </template>

    <template #default>
      <h1 class="font-semibold text-center text-[64px] mt-16">
        Coming soon, love from soyorin
      </h1>
    </template>
  </HomeLayout>
</template>