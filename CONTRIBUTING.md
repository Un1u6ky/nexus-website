# Contributing to the Nexus website / Участие в работе над сайтом Nexus

[Русский](#русский) · [English](#english)

## English

The [website repository](https://github.com/Un1u6ky/nexus-website) is currently
private. Contributors need GitHub access to clone it, open issues and submit
pull requests.

Use the website's issue templates to report a broken page, incorrect content or
an improvement. Report application issues in the
[Nexus application repository](https://github.com/Un1u6ky/nexus/issues).
Report suspected security issues or exposed credentials privately to
[nexus_app_feedback@proton.me](mailto:nexus_app_feedback@proton.me).

### Local development

Use Node.js 22.23.4 or newer and npm.

```sh
npm ci
npm run dev
npm run build
```

In your pull request, describe the change, link the related issue when
applicable and list the checks you ran. Check both the English and Russian pages
when editing shared layout or navigation. Include screenshots for visual changes
when they help reviewers.

Contribute code and technical documentation that you have the right to submit
under the [MIT license](LICENSE). For changes to logos, branding or marketing
content, follow the [brand terms](BRAND.md) and document the source and permission
for any material you add.

### Secrets

Store secrets, API tokens and Deploy Hook URLs only in protected environment
variables or the GitHub Actions **Secrets** store. In workflows, use the
`secrets` context for credentials and pass them only to the step that needs
them. Keep them out of source, committed environment files, frontend
configuration (including Astro's `PUBLIC_` variables), generated pages, build
artifacts, logs and issue or pull request attachments.

Store any Cloudflare Pages Deploy Hook URL used for release-triggered builds as
a GitHub Actions secret in the repository that runs the deploy workflow. This
project's local development and static build require no credentials.

## Русский

[Репозиторий сайта](https://github.com/Un1u6ky/nexus-website) сейчас закрытый. Чтобы клонировать его, создавать задачи и отправлять pull request, нужен доступ на GitHub.

Для сообщений о сломанных страницах, неточностях и предложений по сайту используйте шаблоны задач сайта. О проблемах с приложением сообщайте в [репозитории Nexus](https://github.com/Un1u6ky/nexus/issues). Об уязвимостях и раскрытых учётных данных сообщайте приватно по адресу [nexus_app_feedback@proton.me](mailto:nexus_app_feedback@proton.me).

### Локальная разработка

Используйте Node.js 22.23.4 или новее и npm.

```sh
npm ci
npm run dev
npm run build
```

В pull request опишите изменение, добавьте ссылку на связанную задачу, если она есть, и перечислите выполненные проверки. При изменении общих шаблонов или навигации проверяйте страницы на английском и русском. Для наглядности прикладывайте скриншоты визуальных изменений.

Отправляйте код и техническую документацию, которые вправе распространять по [лицензии MIT](LICENSE). Для изменений логотипов, фирменных и маркетинговых материалов следуйте [условиям использования бренда](BRAND.md) и указывайте источник и разрешение на использование новых материалов.

### Секреты

Храните секреты, токены API и URL Deploy Hook только в защищённых переменных окружения или в GitHub Actions **Secrets**. В workflow используйте контекст `secrets` и передавайте данные только шагу, которому они нужны. Не добавляйте их в исходники, файлы окружения под контролем Git, настройки фронтенда (включая переменные Astro с префиксом `PUBLIC_`), сгенерированные страницы, артефакты сборок, журналы и вложения к задачам или pull request.

Храните URL Cloudflare Pages Deploy Hook для пересборки после релиза в секрете GitHub Actions того репозитория, где запускается workflow. Для локальной разработки и статической сборки сайта учётные данные не нужны.
