# Nexus website deployment / Публикация сайта Nexus

[Русский](#русский) · [English](#english)

## Русский

### Первая публикация

1. В [панели Cloudflare](https://dash.cloudflare.com/) открой **Workers & Pages**,
   затем **Create application → Continue to Pages → Import an existing Git repository**.
2. Выбери **Connect GitHub**. Если GitHub предложит установить **Cloudflare Workers
   and Pages**, предоставь доступ только к `Un1u6ky/nexus-website`. Репозиторий
   может оставаться приватным. Веб-страницы на production-адресе будут публичными.
3. Выбери `nexus-website`, введи доступное имя проекта, например `nexus-app`, и
   задай параметры сборки.

   | Параметр | Значение |
   | --- | --- |
   | Production branch | `main` |
   | Framework preset | Astro |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Root directory | Корень репозитория |
   | Версия Node.js | Из файла `.node-version` |

4. В переменных среды production укажи `SITE_URL` с фактическим HTTPS-адресом
   проекта. Этот публичный адрес используется в canonical-ссылках. Для preview
   можно использовать то же значение. Cloudflare Pages добавляет `noindex` к
   preview по умолчанию. Доступ к превью можно ограничить через Cloudflare Access.
5. Нажми **Save and Deploy**. После успешной сборки открой HTTPS-адрес из
   **Deployments** и проверь `/`, `/ru/` и `/release.json`. Последний путь
   возвращает идентификатор и тег стабильного релиза, использованного при сборке.
   При недоступности API или неполном наборе файлов поля будут пустыми, а
   кнопка скачивания продолжит вести на страницу релизов GitHub.
6. Следующие изменения в `main` запустят production-сборку. Настроить ветки для
   preview можно в **Settings → Builds & deployments**.

### Пересборка после релиза приложения

1. В проекте Pages открой **Settings → Builds & deployments → Deploy Hooks**.
   Создай хук `nexus-release` для ветки `main`.
2. В основном репозитории `Un1u6ky/nexus` открой
   **Settings → Secrets and variables → Actions → Secrets**. Добавь URL хука
   в секрет `CLOUDFLARE_PAGES_DEPLOY_HOOK`. В соседней вкладке **Variables**
   добавь `NEXUS_WEBSITE_URL` со значением фактического production HTTPS-адреса.
   URL хука даёт право запустить сборку. Храни его в GitHub Actions Secrets.
3. Примени [патч](deploy/nexus-release-website.patch) из корня checkout
   приложения. Команды ниже предполагают, что оба репозитория находятся рядом.
   Затем отправь изменение в `main` основного репозитория обычным для проекта способом.

   ```sh
   git apply --check ../nexus-website/deploy/nexus-release-website.patch
   git apply ../nexus-website/deploy/nexus-release-website.patch
   ```

4. В **Actions → Rebuild Nexus website** запусти **Run workflow** из `main`.
   Для тестового запуска с уже опубликованным релизом отметь **force** и
   проверь новую запись в **Cloudflare → Deployments**.

Workflow запускается при публикации и при правке стабильного релиза, дважды в
сутки и вручную. Перед запросом на сборку он проверяет наличие загруженных
установщиков для пяти платформ, манифеста с подписью, контрольных сумм и
`sidestore.json`. Обычный запуск пропускает версию, которая уже опубликована
на сайте: workflow сверяет с `/release.json` не только ID релиза, но и его
`updated_at`, поэтому новый файл или правка заметок в том же релизе тоже
запускают пересборку. После запроса на сборку действие ждёт совпадения ID и
`updated_at` в `/release.json`.

Для отката открой **Deployments** и выбери **Rollback to this deployment** у
последней рабочей production-сборки. Если нужно удержать откат, приостанови
workflow до исправления. Для перехода на собственный домен подключи его в
**Custom domains** и обнови `SITE_URL` и `NEXUS_WEBSITE_URL`.

### С нуля на новом аккаунте

1. Установите Node.js из `.node-version`. Откройте каталог сайта, выполните `npm ci`, скопируйте `.env.example` в `.env` и выполните `npm run dev`. Терминал покажет локальный адрес. Команда `npm run build` создаёт production-файлы в `dist/`.
2. В GitHub выберите **New repository**, укажите имя `nexus-website` и видимость **Private**. Для чистого импорта оставьте репозиторий пустым. В существующем checkout добавьте его адрес как remote или проверьте `git remote -v`. Загрузите ветку `main` командой `git push -u origin main`.
3. Создайте бесплатный аккаунт Cloudflare. Подключите GitHub и выберите только репозиторий сайта. В разделе **Первая публикация** выше приведены параметры Cloudflare Pages и способ задать `SITE_URL`.
4. После первого деплоя откройте production-адрес. Проверьте HTTPS, обе языковые версии и `/download/`. Добавьте Deploy Hook и секрет по разделу **Пересборка после релиза приложения**.

Для текущего проекта production-адрес — [nexus-devices.pages.dev](https://nexus-devices.pages.dev/). Workflow уже установлен в основном репозитории. Патч нужен для первого подключения на новом окружении.

### Проверка обновления сайта после релиза

1. Проверьте, что стабильный релиз опубликован и все установщики, контрольные суммы и служебные файлы загружены на GitHub.
2. Откройте запуск **Rebuild Nexus website** в основном репозитории. При необходимости запустите его вручную. Флаг **force** запрашивает сборку даже при совпадении релиза с опубликованным.
3. Проверьте активный **Production**-деплой в Cloudflare, каталог `/download/` и `/release.json`. Для новой версии сравните ID и тег с данными стабильного релиза. При показе сохранённого каталога на странице загрузок отображается пояснение, а `/release.json` не подтверждает свежесть такого релиза.

### Индексация на поддомене Pages

1. В [Google Search Console](https://search.google.com/search-console/) добавьте ресурс с типом **Префикс URL** и полным HTTPS-адресом production-сайта. Выберите HTML-тег и скопируйте значение `content` в production-переменную Cloudflare `GOOGLE_SITE_VERIFICATION`. Можно также положить выданный файл в `public/` и опубликовать его. [Инструкция Google](https://support.google.com/webmasters/answer/9008080)
2. В [Bing Webmaster Tools](https://www.bing.com/webmasters/) импортируйте подтверждённый ресурс Google либо добавьте сайт вручную. При выборе HTML-тега задайте `BING_SITE_VERIFICATION`. [Инструкция Bing](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b)
3. В [Яндекс Вебмастере](https://webmaster.yandex.ru/) добавьте HTTPS-адрес и выберите подтверждение метатегом. Задайте `YANDEX_SITE_VERIFICATION`. [Инструкция Яндекса](https://yandex.com/support/webmaster/en/service/rights)
4. Запустите новый production-деплой, затем подтвердите ресурс в каждой панели. Добавьте полный URL `/sitemap.xml` в раздел Sitemap. Запросите проверку главной и страницы скачивания в инструментах проверки URL. Статус индексации обновляется на стороне поисковой системы.
5. Проверьте, что `/robots.txt` указывает на production sitemap и страницы production доступны без `noindex`. Preview-сборки закрыты от индексации через настройки Cloudflare Pages и правила сайта.

Теги подтверждения публичны. GitHub Actions Secrets по-прежнему предназначены для Deploy Hook и других секретных значений.

### Аналитика и ссылка в GitHub

Аналитика по умолчанию выключена. Если она нужна, откройте проект Pages, перейдите к **Metrics → Web Analytics** и включите бесплатную аналитику для сайта. Сверьте факт включения с текстом политики конфиденциальности. [Инструкция Cloudflare](https://developers.cloudflare.com/pages/how-to/web-analytics/)

Когда владелец решит добавить официальный адрес на GitHub, откройте раздел **About** основного репозитория и укажите production HTTPS URL в поле **Website**. Возможные обновления README и экранов **About** приложений перечислены в [PROMOTION.md](PROMOTION.md).

### Обновление контента

- Тексты страниц обновляйте одновременно на двух языках в `src/data/`. Для новой статьи задайте заголовок, описание, маршрут и разделы. Маршрут из списка статей попадёт в обе локализации и sitemap.
- При новой возможности обновите категорию и таблицу платформ в `src/data/site.ts`. Привяжите подтверждённые сценарии к стабильному тегу исходников.
- Для скриншота выберите снимок из стабильной версии. Преобразуйте PNG в WebP, например командой `cwebp -q 87 -resize 1040 0 input.png -o public/media/macos-devices.webp`. Проверьте фактические размеры в HTML и подписи на двух языках. Пересоберите социальные превью командой `npm run preview-images`.
- Перед публикацией выполните проверки из README. После публикации откройте изменённые страницы, проверьте ссылки и production-деплой.

### Миграция на домен и доступы

Чтобы перейти на собственный домен, добавьте его в **Custom domains** проекта Pages и завершите настройку DNS и HTTPS. Обновите `SITE_URL` сайта и GitHub-переменную `NEXUS_WEBSITE_URL`, затем пересоберите сайт. Canonical, hreflang, Open Graph, sitemap, robots.txt и структурированные данные обновятся от настроенного адреса. Настройте постоянный редирект со старого адреса, если он ещё под вашим управлением, подтвердите новый ресурс в поисковых панелях, отправьте обновлённый sitemap и замените внешние ссылки.

Доступ владельца нужен для авторизации Cloudflare GitHub App, создания проекта Pages, настройки секретов, поисковых панелей, аналитики, домена и поля **About**. Контент, локальная сборка, тесты и подготовка изменений в репозитории выполняются без доступа к этим панелям.

## English

### First deployment

1. Open **Workers & Pages** in the [Cloudflare dashboard](https://dash.cloudflare.com/). Select **Create application → Continue to Pages → Import an existing Git repository**.
2. Select **Connect GitHub**. If GitHub asks to install **Cloudflare Workers and Pages**, grant access only to `Un1u6ky/nexus-website`. The repository can stay private. Pages served from the production URL are public.
3. Select `nexus-website`, enter an available project name such as `nexus-app`, and configure the build.

   | Setting | Value |
   | --- | --- |
   | Production branch | `main` |
   | Framework preset | Astro |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Root directory | Repository root |
   | Node.js version | From `.node-version` |

4. Set `SITE_URL` in the production environment to the actual HTTPS URL. This public URL is used in canonical links. You can use the same value for previews. Cloudflare Pages applies `noindex` to previews by default. To restrict preview access, use Cloudflare Access.
5. Select **Save and Deploy**. After a successful build, open the HTTPS URL in **Deployments** and check `/`, `/ru/` and `/release.json`. The JSON endpoint returns the ID and tag of the stable release used for the build. When the API is unavailable or assets are incomplete, those fields are empty and the download button links to GitHub Releases.
6. Subsequent changes to `main` trigger production builds. Configure preview branches in **Settings → Builds & deployments**.

### Rebuild after an application release

1. In the Pages project, open **Settings → Builds & deployments → Deploy Hooks**. Create a hook named `nexus-release` for `main`.
2. In `Un1u6ky/nexus`, open **Settings → Secrets and variables → Actions → Secrets**. Store the hook URL as `CLOUDFLARE_PAGES_DEPLOY_HOOK`. In **Variables**, set `NEXUS_WEBSITE_URL` to the actual production HTTPS URL. The hook URL authorizes builds, so keep it in GitHub Actions Secrets.
3. Apply the [patch](deploy/nexus-release-website.patch) from the root of the application checkout. These commands assume the two checkouts are siblings. Push the change to `main` in the application repository using its normal workflow.

   ```sh
   git apply --check ../nexus-website/deploy/nexus-release-website.patch
   git apply ../nexus-website/deploy/nexus-release-website.patch
   ```

4. In **Actions → Rebuild Nexus website**, select **Run workflow** from `main`. To test against an already published release, select **force** and check for a new entry in **Cloudflare → Deployments**.

The workflow runs when a stable release is published or edited, twice a day and on demand. Before requesting a build, it checks that installers for all five platforms, a signed manifest, checksums and `sidestore.json` are available. A normal run skips the version already published on the site: the workflow compares both the release ID and its `updated_at` against `/release.json`, so a new file or edited notes in the same release rebuild the site too. After requesting a build, the workflow waits for the ID and `updated_at` in `/release.json` to match.

To roll back, open **Deployments** and select **Rollback to this deployment** on the last working production build. Pause the workflow if the rollback must stay in place until a fix is ready. To move to your own domain, add it under **Custom domains** and update `SITE_URL` and `NEXUS_WEBSITE_URL`.

### Set up from scratch on a new account

1. Install the Node.js version in `.node-version`. From the website checkout, run `npm ci`, copy `.env.example` to `.env` and run `npm run dev`. The terminal prints the local URL. Use `npm run build` to build production files into `dist/`.
2. On GitHub, choose **New repository**, name it `nexus-website` and select **Private**. For a clean import, leave the repository empty. Add its remote to the existing checkout or verify it with `git remote -v`. Push the main branch with `git push -u origin main`.
3. Create a free Cloudflare account. Connect GitHub and select only the website repository. Follow [First deployment](#first-deployment) for Pages settings and `SITE_URL`.
4. After the first deployment, open the production URL and check HTTPS, both languages and `/download/`. Configure the Deploy Hook and secret under [Rebuild after an application release](#rebuild-after-an-application-release).

The current production address is [nexus-devices.pages.dev](https://nexus-devices.pages.dev/). The workflow already exists in the application repository. The patch is for initial setup in a new environment.

### Verify the website update after a release

1. Check that the release is stable and all installers, checksums and supporting files are on GitHub.
2. Open the **Rebuild Nexus website** run in the application repository. Run it manually if needed. The **force** option requests a build even if the same release is already live.
3. Check the active **Production** deployment in Cloudflare, the `/download/` catalog and `/release.json`. Compare the ID and tag with the stable GitHub release. When the site uses a saved catalog, the download page explains why and `/release.json` leaves current release information empty.

### Index the Pages subdomain

1. In [Google Search Console](https://search.google.com/search-console/), create a **URL prefix** property with the full production HTTPS URL. Choose the HTML tag option and set its `content` value as `GOOGLE_SITE_VERIFICATION` in the Cloudflare production environment. You can also deploy the verification file from `public/`. [Google instructions](https://support.google.com/webmasters/answer/9008080)
2. In [Bing Webmaster Tools](https://www.bing.com/webmasters/), import the verified Google property or add the site manually. For HTML tag verification, set `BING_SITE_VERIFICATION`. [Bing instructions](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b)
3. In [Yandex Webmaster](https://webmaster.yandex.ru/), add the HTTPS URL, select meta tag verification and set `YANDEX_SITE_VERIFICATION`. [Yandex instructions](https://yandex.com/support/webmaster/en/service/rights)
4. Deploy to production and verify the site in each dashboard. Submit the full `/sitemap.xml` URL and use the URL inspection tools to check the home and download pages. The search engine updates indexing status.
5. Check that `/robots.txt` points to the production sitemap and production pages are served without `noindex`. Preview indexing is blocked by Cloudflare Pages settings and site rules.

Verification tags are public. Keep the Deploy Hook and other sensitive values in GitHub Actions Secrets.

### Analytics and the GitHub link

Analytics are off by default. To enable them, open **Metrics → Web Analytics** in the Pages project and enable the free site analytics option. Make sure the website privacy policy reflects the setting. [Cloudflare instructions](https://developers.cloudflare.com/pages/how-to/web-analytics/)

When the owner is ready to publish the link on GitHub, open **About** in the application repository and set **Website** to the production HTTPS URL. See [PROMOTION.md](PROMOTION.md) for possible README and application **About** screen updates.

### Update content

- Update both languages together in `src/data/`. Set a new article’s title, description, route and sections. Routes in the article list are included in both locales and the sitemap.
- For a new feature, update the category and platform matrix in `src/data/site.ts`. Check the supported use cases against the stable source tag.
- Use screenshots from the stable version. Convert PNG to WebP, for example with `cwebp -q 87 -resize 1040 0 input.png -o public/media/macos-devices.webp`. Verify the dimensions in HTML and captions in both languages. Run `npm run preview-images` to regenerate social previews.
- Run the checks in the README before publishing. Open the changed pages, check links and verify the production deployment afterward.

### Custom domain and access

Add the domain to **Custom domains** in Pages and finish DNS and HTTPS setup. Update the site’s `SITE_URL` and the GitHub variable `NEXUS_WEBSITE_URL`, then build the site again. Canonical and hreflang links, Open Graph, the sitemap, robots.txt and structured data use the configured address. Set a permanent redirect from the old URL if you still control it, verify the new property with search engines, submit the updated sitemap and update external links.

Owner access is needed to authorize the Cloudflare GitHub App, create the Pages project and configure secrets, search dashboards, analytics, the domain and the GitHub **About** field. Content changes, local builds, tests and repository preparation can be completed without access to those dashboards.
