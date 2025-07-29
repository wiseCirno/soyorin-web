<script setup lang="ts">
import {useI18n} from "vue-i18n";
import FooterPageLayout from "~/layouts/FooterPageLayout.vue";
import type {ImageDetail} from "~/type/ImageDetail";

const {t} = useI18n();
const isAlertVisible = ref(true);

// 获取不同来源的图片
const {data: homeImages, pending, error} = await useLazyFetch<ImageDetail[]>('/api/home/images');

// 分页
const page = ref(1);
const itemsPerPage = 16; // 每页显示16张图

const totalImages = computed(() => homeImages.value?.length || 0);

const needPagination = computed(() => totalImages.value > itemsPerPage);

const paginatedImages = computed(() => {
  if (!homeImages.value) {
    return [];
  }
  const startIndex = (page.value - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  return homeImages.value.slice(startIndex, endIndex);
});
</script>

<template>
  <FooterPageLayout>
    <LazyUAlert
        hydrate-on-visible
        v-if="isAlertVisible"
        color="info"
        variant="subtle"
        :description="t('page.footer.image_source.notice')"
        icon="i-lucide-info"
        close
        @update:open="isAlertVisible = false"
    />

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <template v-if="pending">
        <LazyUCard
            v-for="i in homeImages!.length"
            :key="`skeleton-${i}`"
        >
          <template #header>
            <USkeleton class="w-full h-6"/>
            <USkeleton class="w-full h-4 mt-2"/>
          </template>

          <template #default>
            <USkeleton class="w-full h-36"/>
          </template>
        </LazyUCard>
      </template>
      <template v-else>
        <LazyUCard
            hydrate-on-visible
            v-for="image in paginatedImages"
            :key="image.path"
            class="transition-all duration-300 hover:-translate-y-1
              hover:shadow-[0_2px_20px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_2px_20px_rgba(255,255,255,0.2)]"
        >
          <template #header>
            <h2 class="text-xl font-semibold cursor-pointer hover:underline"
                @click="navigateTo(image.origin, { external: true })">
              {{ image.title }}
            </h2>
            <h3 class="mt-2 text-dimmed cursor-pointer hover:underline"
                @click="navigateTo(image.authorUrl, { external: true })">
              {{ image.author }}
            </h3>
          </template>
          <template #default>
            <NuxtImg
                loading="lazy"
                :alt="image.title"
                :src="image.path"
                quality="50"
                format="webp"
                class="w-full h-36 object-contain"
                sizes="100vw sm:50vw lg:33.3vw xl:25vw"
                decoding="async"
            />
          </template>
        </LazyUCard>
      </template>
    </div>

    <LazyUPagination
        v-if="needPagination"
        hydrate-on-visible
        v-model:page="page"
        :page-count="itemsPerPage"
        :total="totalImages"
        active-color="neutral"
        :show-controls="false"
        show-edges
        class="flex justify-center mt-6"
    />
  </FooterPageLayout>
</template>
