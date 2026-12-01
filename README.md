# FlarisUI

**FlarisUI**, React.js ve Next.js (App Router & SSR) projeleri için `@base-ui/react` altyapısı üzerine kurulmuş sade, şık ve modern bir UI kit kütüphanesidir.

## Özellikler

- **Base UI Altyapısı:** `@base-ui/react` (1.9.0) ile tam erişilebilirlik, odak tuzağı, klavye gezinimi ve portal yönetimi.
- **React & Next.js Uyumluluğu:** İstemci bileşenleri `"use client";` sınırı ile paketlenir; `flaris-ui/tokens` ve `flaris-ui/styles.css` Next.js Server Components içinde güvenle kullanılabilir.
- **Kontrol Edilebilir Animasyonlar:**
  - `FlarisProvider` ile global `motion="system" | "full" | "reduced" | "none"` veya `disableAnimations` desteği.
  - Her animasyonlu bileşende tekil `disableAnimation` prop'u.
  - Sistem `prefers-reduced-motion` tercihine otomatik uyum.
- **Sıfır Tailwind Zorunluluğu:** `@layer flaris` içinde saf CSS ve `--fl-*` tasarım tokenları. Light/Dark tema ve 4 vurgu preset'i (`cobalt`, `emerald`, `ember`, `monochrome`).

## Monorepo Yapısı

- `packages/flaris-ui` — `flaris-ui` bileşen kütüphanesi
- `apps/showcase` — Bileşenleri canlı incelemek için React + Vite vitrin uygulaması

## Komutlar

```bash
# Showcase uygulamasını başlat
pnpm dev

# Testleri çalıştır
pnpm test

# Tip kontrolü
pnpm typecheck

# Kütüphane ve showcase derlemesi
pnpm build
```
