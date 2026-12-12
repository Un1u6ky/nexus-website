# Nexus website / Сайт Nexus

[Русский](#русский) · [English](#english)

## Русский

Двуязычный статический сайт приложения Nexus. Английские страницы доступны от корня, русские — от `/ru/`. Исходники находятся в приватном репозитории [Un1u6ky/nexus-website](https://github.com/Un1u6ky/nexus-website).

### Локальный запуск

Понадобится Node.js из [.node-version](.node-version) или более новая совместимая версия.

```sh
npm ci
cp .env.example .env
npm run dev
```

Команда сборки создаёт статические файлы в `dist/`. Измените `SITE_URL` в `.env` для проверки метаданных выбранного адреса.

```sh
npm run check
npm run lint
npm run build
npx playwright install
npm test
```

Для визуального аудита задайте `NEXUS_SCREENSHOTS` с путём к папке для скриншотов. Для проверки конкретного опубликованного сайта задайте `NEXUS_TEST_URL`. Для обновления изображений предпросмотра выполните `npm run preview-images` после установки Chromium.

### Обновление сайта

- `src/data/site.ts` содержит список платформ, возможности, таблицу совместимости и ссылки проекта. При обновлении таблицы сначала сверяйте документацию и код стабильного тега Nexus.
- `src/data/pages.ts` содержит инструкции и тексты страниц, `src/data/comparisons.ts` — сравнения со ссылками на первоисточники. Английский и русский тексты хранятся вместе.
- `src/layouts/Site.astro` отвечает за навигацию, общие метаданные и переключатели, `src/styles/site.css` — за цветовые токены и базовые компоненты.
- `src/lib/routes.ts` задаёт маршруты. Динамические файлы Astro используют один список для обеих языковых версий, sitemap генерируется из него.
- `src/lib/release.ts` получает релиз только при сборке, проверяет URL и отличает установщики от служебных файлов. При сбое GitHub используется последний опубликованный каталог, а при его недоступности — сохранённый каталог `v1.2`. В этом случае сайт явно показывает, что актуальность данных не подтверждена.
- `public/media` содержит оптимизированные скриншоты приложения в WebP, значки платформ, социальные превью PNG и текст лицензии Inter. Актуальность снимков проверяется при обновлении контента.

### Публикация и лицензии

Публикация, переменные и восстановление описаны в [DEPLOYMENT.md](DEPLOYMENT.md). Материалы для анонсов находятся в [PROMOTION.md](PROMOTION.md).

Код сайта и техническая документация доступны по [MIT](LICENSE). Название Nexus, логотип, скриншоты и маркетинговые материалы регулируются [условиями использования бренда](BRAND.md). Приложение [Nexus](https://github.com/Un1u6ky/nexus) распространяется по GPL-3.0-or-later. Шрифт Inter распространяется по [SIL Open Font License 1.1](public/media/inter-license.txt).

## English

The bilingual static website for Nexus. English pages start at the root and Russian pages start at `/ru/`. The source is in the private [Un1u6ky/nexus-website repository](https://github.com/Un1u6ky/nexus-website).

### Local development

Use the Node.js version in [.node-version](.node-version) or a newer compatible version.

```sh
npm ci
cp .env.example .env
npm run dev
```

The build writes static files to `dist/`. Set `SITE_URL` in `.env` to check metadata for a specific URL.

```sh
npm run check
npm run lint
npm run build
npx playwright install
npm test
```

Set `NEXUS_SCREENSHOTS` to an output directory for the visual audit. Set `NEXUS_TEST_URL` to test a particular deployed site. To regenerate social previews, install Chromium and run `npm run preview-images`.

### Updating the website

- `src/data/site.ts` defines platforms, features, compatibility and project links. Verify compatibility against the documentation and source at the stable Nexus tag.
- `src/data/pages.ts` contains guides and page copy. `src/data/comparisons.ts` contains comparisons and primary sources. Each entry keeps its English and Russian copy together.
- `src/layouts/Site.astro` defines navigation, shared metadata and site controls. `src/styles/site.css` defines color tokens and shared styles.
- `src/lib/routes.ts` defines routes. Dynamic Astro pages and the sitemap share this list across both languages.
- `src/lib/release.ts` fetches release information at build time, validates URLs and identifies installers. If GitHub is unavailable, the build uses the last published catalog or falls back to the bundled `v1.2` catalog. The site indicates when it cannot verify that the catalog is current.
- `public/media` contains optimized WebP screenshots, platform icons, social preview PNGs and the Inter license. Verify screenshots against current content when updating the site.

### Deployment and licensing

See [DEPLOYMENT.md](DEPLOYMENT.md) for deployment, environment variables and recovery. Announcement material is in [PROMOTION.md](PROMOTION.md).

Website code and technical documentation are available under the [MIT license](LICENSE). The Nexus name, logo, screenshots and marketing material are covered by the [brand terms](BRAND.md). The [Nexus application](https://github.com/Un1u6ky/nexus) is distributed under GPL-3.0-or-later. Inter is distributed under the [SIL Open Font License 1.1](public/media/inter-license.txt).
