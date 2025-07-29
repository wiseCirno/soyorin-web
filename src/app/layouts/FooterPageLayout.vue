<template>
  <div class="bg-secondary">
    <BaseNavigation class="sticky top-0 z-50 bg-gaussian-blur"/>
    <UContainer class="flex flex-col py-6 gap-y-6 min-h-screen px-6 sm:px-6 lg:px-6">
      <slot/>
    </UContainer>
    <BaseFooter/>
  </div>
</template>
