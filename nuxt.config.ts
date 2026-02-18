// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  app: {
    head: {
      title: 'quila | Live na Twitch',
      link: [
        { rel: 'preconnect', href: 'https://player.twitch.tv' },
        { rel: 'preconnect', href: 'https://static.twitchcdn.net', crossorigin: '' },
        { rel: 'dns-prefetch', href: '//player.twitch.tv' },
        { rel: 'dns-prefetch', href: '//static.twitchcdn.net' }
      ]
    }
  }
})
