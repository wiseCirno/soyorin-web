// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: {enabled: true},
    devServer: {host: '0.0.0.0'},
    modules: ['@nuxt/icon', '@nuxt/ui', '@nuxtjs/i18n', '@nuxt/image', '@nuxtjs/seo'],
    css: ['~/assets/css/main.css'],
    ui: {
        theme: {
            defaultVariants: {color: 'neutral'}
        }
    },
    app: {
        head: {
            link: [
                {rel: 'icon', type: 'image/x-icon', href: '/favicon.ico'},
                {rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png'},
                {rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png'},
                {rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png'},
                {rel: 'icon', type: 'image/png', sizes: '192x192', href: '/android-chrome-192x192.png'},
                {rel: 'icon', type: 'image/png', sizes: '512x512', href: '/android-chrome-512x512.png'},
                {rel: 'manifest', href: '/site.webmanifest'}
            ]
        }
    },
    i18n: {
        strategy: 'no_prefix',
        locales: [
            {code: 'en', name: 'English', file: 'en.json'},
            {code: 'zh', name: '简体中文', file: 'zh.json'},
            {code: 'ja', name: '日本語', file: 'ja.json'},
        ],
        defaultLocale: 'zh'
    },
    site: {
        url: 'https://www.soyorin.org',
        name: 'Soyorin',
        description: 'なんで「春日影」やったの?!!',
    },
    schemaOrg: {
        identity: {
            type: 'Person',
            name: 'Soyorin',
            url: 'https://www.soyorin.org',
        }
    },
})