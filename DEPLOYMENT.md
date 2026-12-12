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
