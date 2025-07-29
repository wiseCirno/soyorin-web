<script setup lang="ts">
import {useI18n} from "vue-i18n";
import FooterPageLayout from "~/layouts/FooterPageLayout.vue";
import {useClipboard} from '@vueuse/core'
import type {CreditUser, SocialPlatform} from "~/type/CreditUser";

type EmailProvider = {
  name: string;
  icon: string;
  desktopUrl: string;
  mobileUrl: string;
  style: { backgroundColor: string; color: string };
};

const {t} = useI18n();

// platform
const isMobileDevice = ref(false);
onMounted(() => {
  const userAgent = navigator.userAgent;
  isMobileDevice.value = /Mobi|Android|iPhone|iPad|Opera Mini/i.test(userAgent);
});
const getProviderUrl = (provider: EmailProvider) => {
  return isMobileDevice.value ? provider.mobileUrl : provider.desktopUrl;
};

// copy email function
const email = ref('contact@soyorin.org');
const {copy, copied} = useClipboard({source: email});
const toast = useToast()
const emailProviders = computed(() => [
  {
    name: 'Gmail',
    icon: 'i-simple-icons-gmail',
    desktopUrl: 'https://mail.google.com/mail/u/0/?fs=1&to=contact@soyorin.org&tf=cm',
    mobileUrl: 'mailto:contact@soyorin.org?subject=&body=',
    style: {backgroundColor: '#EA4335', color: 'white'}
  },
  {
    name: 'Outlook',
    icon: 'i-simple-icons-microsoftoutlook',
    desktopUrl: 'https://outlook.live.com/mail/0/deeplink/compose?to=contact@soyorin.org',
    mobileUrl: 'mailto:contact@soyorin.org?subject=&body=',
    style: {backgroundColor: '#0078D4', color: 'white'}
  },
  {
    name: t('page.footer.contact.button.qq_mail'), // This will now react to language changes
    icon: 'i-simple-icons-tencentqq',
    desktopUrl: 'https://mail.qq.com/',
    mobileUrl: 'mailto:contact@soyorin.org?subject=&body=',
    style: {backgroundColor: '#12B7F5', color: 'white'}
  }
]);

function handleCopyClick() {
  copy()
  toast.add({
    title: 'Copied!',
    icon: 'i-lucide-check',
  })
}

// 花火！！！好きす
const celebrate = async (): Promise<void> => {
  const {default: confetti} = await import('canvas-confetti');
  confetti({
    particleCount: 150,
    spread: 200,
    scalar: 1.5,
    ticks: 700,
    zIndex: 9999
  });
}

// credits
const platformDetails: Record<SocialPlatform, { icon: string; baseUrl: string }> = {
  github: {icon: 'i-simple-icons-github', baseUrl: 'https://github.com/'},
  x: {icon: 'i-simple-icons-x', baseUrl: 'https://x.com/'},
  qq: {icon: 'i-simple-icons-tencentqq', baseUrl: 'https://wpa.qq.com/msgrd?v=3&uin='},
  telegram: {icon: 'i-simple-icons-telegram', baseUrl: 'https://t.me/'},
  discord: {icon: 'i-simple-icons-discord', baseUrl: 'https://discord.com/users/'},
  line: {icon: 'i-simple-icons-line', baseUrl: 'https://line.me/ti/p/~'}
};
const {data: creditUsers, pending, error} = await useLazyFetch<CreditUser[]>('/api/contact/credits')

function getSocialLink(platform: SocialPlatform, handle: string): string {
  return `${platformDetails[platform].baseUrl}${handle}`;
}
</script>

<template>
  <FooterPageLayout>
    <ClientOnly>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Column 1 -->
        <div class="flex flex-col gap-6">
          <UCard>
            <template #header>
              <div class="flex items-center gap-2">
                <UIcon name="i-lucide-circle-user" class="text-xl"/>
                <h2 class="text-xl font-semibold">{{ t('page.footer.contact.card_header.main_developer') }}</h2>
              </div>
            </template>

            <template #default>
              <div class="flex flex-col sm:flex-row items-center gap-6">
                <UAvatar
                    src="https://github.com/wiseCirno.png"
                    alt="Cirnovsky Avatar"
                    @click="celebrate"
                    class="cursor-help size-32"
                />
                <div class="flex-1 text-center sm:text-left">
                  <h1 class="text-2xl font-bold">Cirnovsky</h1>
                  <p class="text-dimmed">no thoughts, head empty</p>
                  <div class="flex items-center justify-center sm:justify-start gap-2 mt-4">
                    <UButton
                        icon="i-simple-icons-github"
                        to="https://github.com/wiseCirno"
                        target="_blank"
                        variant="ghost"
                        aria-label="GitHub Profile"
                    />
                    <UButton
                        icon="i-simple-icons-telegram"
                        to="https://t.me/tairitsucat"
                        target="_blank"
                        variant="ghost"
                        aria-label="Telegram Profile"
                    />
                    <UButton
                        icon="i-simple-icons-x"
                        to="https://x.com/tairitsu_cat"
                        target="_blank"
                        variant="ghost"
                        aria-label="X Profile"
                    />
                  </div>
                </div>
              </div>
            </template>
          </UCard>

          <UCard>
            <template #header>
              <div class="flex items-center gap-2">
                <UIcon name="i-lucide-mail" class="text-xl"/>
                <h2 class="text-xl font-semibold">{{ t('page.footer.contact.card_header.contact_email') }}</h2>
              </div>
            </template>
            <template #default>
              <p class="text-dimmed mb-4">
                {{ t('page.footer.contact.description.contact_email_description') }}
              </p>
              <UInput
                  v-model="email"
                  id="email"
                  :ui="{ trailing: 'pr-0.5' }"
                  class="flex"
                  disabled
                  size="lg"
              >
                <template v-if="email?.length" #trailing>
                  <UButton
                      variant="link"
                      :icon="copied ? 'i-lucide-copy-check' : 'i-lucide-copy'"
                      aria-label="Copy to clipboard"
                      @click="handleCopyClick"
                  />
                </template>
              </UInput>
            </template>
            <template #footer>
              <div class="flex gap-x-2">
                <UButton
                    v-for="provider in emailProviders"
                    :key="provider.name"
                    :to="getProviderUrl(provider)"
                    target="_blank"
                    rel="noopener noreferrer"
                    :icon="provider.icon"
                    :label="provider.name"
                    :style="provider.style"
                />
              </div>
            </template>
          </UCard>

          <UCard>
            <template #header>
              <div class="flex items-center gap-2">
                <UIcon name="i-lucide-users" class="text-xl"/>
                <h2 class="text-xl font-semibold">{{ t('page.footer.contact.card_header.become_a_collaborator') }}</h2>
              </div>
            </template>
            <template #default>
              <p class="text-dimmed mb-4">
                {{ t('page.footer.contact.description.become_a_collaborator_description') }}
              </p>
              <UButton
                  :label="t('page.footer.contact.button.github_repository')"
                  icon="i-simple-icons-github"
                  to="https://github.com/wiseCirno/soyorin-web"
                  target="_blank"
                  size="lg"
                  block
              />
            </template>
          </UCard>
        </div>

        <!-- Column 2 -->
        <div class="flex flex-col gap-6">
          <UCard>
            <template #header>
              <div class="flex items-center gap-2">
                <UIcon name="i-lucide-smile" class="text-xl"/>
                <h2 class="text-xl font-semibold">{{ t('page.footer.contact.card_header.credits') }}</h2>
              </div>
            </template>
            <template #default>
              <div class="flex flex-col gap-4">
                <template v-if="pending">
                  <div v-for="i in 3" :key="i" class="p-4 rounded-lg border border-gray-200 dark:border-gray-800">
                    <USkeleton class="h-16 w-full"/>
                  </div>
                </template>
                <template v-else-if="creditUsers">
                  <div v-for="user in creditUsers" :key="user.nickname"
                       class="relative overflow-hidden p-4 rounded-lg border border-default">
                    <NuxtImg
                        :src="user.avatar"
                        alt=""
                        aria-hidden="true"
                        class="absolute inset-0 z-0 object-cover w-full h-full gaussian-blur"
                        loading="lazy"
                    />
                    <div class="relative z-10 flex flex-wrap items-center justify-between gap-y-3 gap-x-6">
                      <div class="flex items-center gap-4">
                        <UAvatar :src="user.avatar" :alt="user.nickname" size="2xl" loading="lazy"/>
                        <div class="flex flex-col">
                          <h2 class="text-lg font-semibold">{{ user.nickname }}</h2>
                          <div class="flex items-center flex-wrap gap-1.5 mt-1">
                            <UBadge v-for="tag in user.tags" :key="tag" variant="outline" size="sm">
                              {{ tag }}
                            </UBadge>
                          </div>
                        </div>
                      </div>
                      <div class="flex flex-wrap items-center justify-end gap-1.5">
                        <UButton
                            v-for="social in user.socials"
                            :key="social.platform"
                            :to="getSocialLink(social.platform, social.handle)"
                            target="_blank"
                            rel="noopener noreferrer"
                            :icon="platformDetails[social.platform].icon"
                            variant="ghost"
                            size="sm"
                            :aria-label="`${social.platform}`"
                        />
                      </div>
                    </div>
                  </div>
                </template>
              </div>
            </template>
          </UCard>
        </div>
      </div>
      <template #fallback>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div class="flex flex-col gap-6">
            <USkeleton class="h-[200px] w-full"/>
            <USkeleton class="h-[280px] w-full"/>
            <USkeleton class="h-[180px] w-full"/>
          </div>
          <div class="flex flex-col gap-6">
            <USkeleton class="h-[500px] w-full"/>
          </div>
        </div>
      </template>
    </ClientOnly>
  </FooterPageLayout>
</template>
