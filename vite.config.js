import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// 빌드한 시각(한국 시간) — 도구 화면 아래 '버전'으로 보여서, 기기마다 같은 버전인지 확인한다
const BUILD = new Date().toLocaleString('sv-SE', { timeZone: 'Asia/Seoul' }).slice(5, 16).replace('-', '/')

// https://vite.dev/config/
export default defineConfig({
  define: { __BUILD__: JSON.stringify(BUILD) },
  plugins: [
    react(),
    // PWA: 홈 화면에 추가하면 앱처럼 열리게 (앱 정보 파일 + 서비스 워커를 빌드할 때 만든다)
    VitePWA({
      registerType: 'autoUpdate', // 새로 배포하면 새 버전을 받아 바로 바꾼다 (main.jsx의 registerSW)
      injectRegister: false, // 등록은 main.jsx에서 직접
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'Nadaum',
        short_name: 'Nadaum',
        description: '나의 가치관·적성·성격을 정의하고, 매일 그 기준으로 하루를 돌아보는 앱',
        lang: 'ko',
        start_url: '/',
        scope: '/',
        display: 'standalone', // 주소창 없는 전체 화면
        background_color: '#FAF9F6', // tokens.css --background
        theme_color: '#FAF9F6',
        icons: [
          { src: 'pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // 화면 주소(/values 등)로 바로 열어도 앱이 뜨게
        navigateFallback: '/index.html',
        // 3주차 AI 코치(/api/...)는 저장해 두지 않는다
        navigateFallbackDenylist: [/^\/api\//],
        // 글꼴(Pretendard)은 굵기별로 커서 미리 다 받지 않고, 한 번 쓴 굵기만 폰에 저장해 둔다
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.destination === 'font',
            handler: 'CacheFirst',
            options: { cacheName: 'fonts', expiration: { maxEntries: 20 } },
          },
        ],
      },
    }),
  ],
})
