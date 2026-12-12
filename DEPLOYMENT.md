# Публикация Nexus на Cloudflare Pages

## Первая публикация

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

## Пересборка после релиза приложения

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

Workflow запускается при публикации стабильного релиза, дважды в сутки и
вручную. Перед запросом на сборку он проверяет наличие загруженных установщиков
для пяти платформ, манифеста с подписью и контрольных сумм. Обычный запуск
пропускает уже опубликованную версию. После запроса на сборку нового релиза
действие ждёт обновления `/release.json`.

Для отката открой **Deployments** и выбери **Rollback to this deployment** у
последней рабочей production-сборки. Если нужно удержать откат, приостанови
workflow до исправления. Для перехода на собственный домен подключи его в
**Custom domains** и обнови `SITE_URL` и `NEXUS_WEBSITE_URL`.

## С нуля на новом аккаунте

1. Установите Node.js из `.node-version`. Откройте каталог сайта, выполните `npm ci`, скопируйте `.env.example` в `.env` и выполните `npm run dev`. Терминал покажет локальный адрес. Команда `npm run build` создаёт production-файлы в `dist/`.
2. В GitHub выберите **New repository**, укажите имя `nexus-website` и видимость **Private**. Для чистого импорта оставьте репозиторий пустым. В существующем checkout добавьте его адрес как remote или проверьте `git remote -v`. Загрузите ветку `main` командой `git push -u origin main`.
3. Создайте бесплатный аккаунт Cloudflare. Подключите GitHub и выберите только репозиторий сайта. В разделе **Первая публикация** выше приведены параметры Cloudflare Pages и способ задать `SITE_URL`.
4. После первого деплоя откройте production-адрес. Проверьте HTTPS, обе языковые версии и `/download/`. Добавьте Deploy Hook и секрет по разделу **Пересборка после релиза приложения**.

Для текущего проекта production-адрес — [nexus-devices.pages.dev](https://nexus-devices.pages.dev/). Workflow уже установлен в основном репозитории. Патч нужен для первого подключения на новом окружении.

## Проверка обновления сайта после релиза

1. Проверьте, что стабильный релиз опубликован и все установщики, контрольные суммы и служебные файлы загружены на GitHub.
2. Откройте запуск **Rebuild Nexus website** в основном репозитории. При необходимости запустите его вручную. Флаг **force** запрашивает сборку даже при совпадении релиза с опубликованным.
3. Проверьте активный **Production**-деплой в Cloudflare, каталог `/download/` и `/release.json`. Для новой версии сравните ID и тег с данными стабильного релиза. При показе сохранённого каталога на странице загрузок отображается пояснение, а `/release.json` не подтверждает свежесть такого релиза.

## Индексация на поддомене Pages

1. В [Google Search Console](https://search.google.com/search-console/) добавьте ресурс с типом **Префикс URL** и полным HTTPS-адресом production-сайта. Выберите HTML-тег и скопируйте значение `content` в production-переменную Cloudflare `GOOGLE_SITE_VERIFICATION`. Можно также положить выданный файл в `public/` и опубликовать его. [Инструкция Google](https://support.google.com/webmasters/answer/9008080)
2. В [Bing Webmaster Tools](https://www.bing.com/webmasters/) импортируйте подтверждённый ресурс Google либо добавьте сайт вручную. При выборе HTML-тега задайте `BING_SITE_VERIFICATION`. [Инструкция Bing](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b)
3. В [Яндекс Вебмастере](https://webmaster.yandex.ru/) добавьте HTTPS-адрес и выберите подтверждение метатегом. Задайте `YANDEX_SITE_VERIFICATION`. [Инструкция Яндекса](https://yandex.com/support/webmaster/en/service/rights)
4. Запустите новый production-деплой, затем подтвердите ресурс в каждой панели. Добавьте полный URL `/sitemap.xml` в раздел Sitemap. Запросите проверку главной и страницы скачивания в инструментах проверки URL. Статус индексации обновляется на стороне поисковой системы.
5. Проверьте, что `/robots.txt` указывает на production sitemap и страницы production доступны без `noindex`. Preview-сборки закрыты от индексации через настройки Cloudflare Pages и правила сайта.

Теги подтверждения публичны. GitHub Actions Secrets по-прежнему предназначены для Deploy Hook и других секретных значений.

## Аналитика и ссылка в GitHub

Аналитика по умолчанию выключена. Если она нужна, откройте проект Pages, перейдите к **Metrics → Web Analytics** и включите бесплатную аналитику для сайта. Сверьте факт включения с текстом политики конфиденциальности. [Инструкция Cloudflare](https://developers.cloudflare.com/pages/how-to/web-analytics/)

Когда владелец решит добавить официальный адрес на GitHub, откройте раздел **About** основного репозитория и укажите production HTTPS URL в поле **Website**. Возможные обновления README и экранов **About** приложений перечислены в [PROMOTION.md](PROMOTION.md).

## Обновление контента

- Тексты страниц обновляйте одновременно на двух языках в `src/data/`. Для новой статьи задайте заголовок, описание, маршрут и разделы. Маршрут из списка статей попадёт в обе локализации и sitemap.
- При новой возможности обновите категорию и таблицу платформ в `src/data/site.ts`. Привяжите подтверждённые сценарии к стабильному тегу исходников.
- Для скриншота выберите снимок из стабильной версии. Преобразуйте PNG в WebP, например командой `cwebp -q 87 -resize 1040 0 input.png -o public/media/macos-devices.webp`. Проверьте фактические размеры в HTML и подписи на двух языках. Пересоберите социальные превью командой `npm run preview-images`.
- Перед публикацией выполните проверки из README. После публикации откройте изменённые страницы, проверьте ссылки и production-деплой.

## Миграция на домен и доступы

Чтобы перейти на собственный домен, добавьте его в **Custom domains** проекта Pages и завершите настройку DNS и HTTPS. Обновите `SITE_URL` сайта и GitHub-переменную `NEXUS_WEBSITE_URL`, затем пересоберите сайт. Canonical, hreflang, Open Graph, sitemap, robots.txt и структурированные данные обновятся от настроенного адреса. Настройте постоянный редирект со старого адреса, если он ещё под вашим управлением, подтвердите новый ресурс в поисковых панелях, отправьте обновлённый sitemap и замените внешние ссылки.

Доступ владельца нужен для авторизации Cloudflare GitHub App, создания проекта Pages, настройки секретов, поисковых панелей, аналитики, домена и поля **About**. Контент, локальная сборка, тесты и подготовка изменений в репозитории выполняются без доступа к этим панелям.
