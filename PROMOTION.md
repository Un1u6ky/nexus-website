# Продвижение Nexus

## Короткое описание

**Русский**

Твои устройства. Одна экосистема. Nexus связывает Mac, Windows, Linux, Android и iPhone. Бесплатно, с открытым кодом и без обязательного аккаунта.

**English**

Your devices. One ecosystem. Nexus connects Mac, Windows, Linux, Android and iPhone. Free, open source and with no account required.

## Расширенное описание

**Русский**

Передавайте файлы между телефоном и компьютером, пользуйтесь общим буфером обмена и управляйте доверенными устройствами. Nexus подключает устройства напрямую. Удалённый экран, камера и другие возможности зависят от платформы и доступных разрешений.

**English**

Send files between phones and computers, sync your clipboard, and control devices you trust. Nexus connects your devices directly. Screen sharing, camera capture and other features depend on the platform and permissions.

## Ссылки для публикаций

- [Главная на русском](https://nexus-devices.pages.dev/ru/) и [английском](https://nexus-devices.pages.dev/).
- [Скачать Nexus](https://nexus-devices.pages.dev/ru/download/) и [проверить совместимость](https://nexus-devices.pages.dev/ru/features/#compatibility).
- [Передача файлов](https://nexus-devices.pages.dev/ru/features/file-sharing/), [телефон как тачпад](https://nexus-devices.pages.dev/ru/features/phone-trackpad/) и [камера телефона](https://nexus-devices.pages.dev/ru/features/phone-webcam/).

Для YouTube Shorts, Reddit, Hacker News, Habr, AlternativeTo и Product Hunt выбирайте страницу с конкретным сценарием и используйте реальные записи приложения. Для разметки переходов подойдут [YouTube Shorts](https://nexus-devices.pages.dev/ru/download/?utm_source=youtube&utm_medium=video&utm_campaign=nexus) и [Habr](https://nexus-devices.pages.dev/ru/features/?utm_source=habr&utm_medium=referral&utm_campaign=nexus). Проверяйте превью ссылки до публикации.

Привязывайте поисковые описания к поддерживаемому сценарию. Например, ссылка на передачу файлов между Android и Windows должна вести в раздел передачи файлов, а ссылка на телефон как тачпад — в соответствующую инструкцию. Для объективных сравнений используйте страницы в разделе [«Возможности»](https://nexus-devices.pages.dev/ru/features/), где указаны первоисточники. Избегайте утверждений о скоростях, количестве пользователей и функциях вне стабильного канала.

## Интеграция в основной репозиторий

- Добавить официальный HTTPS-адрес в поле **About → Website** основного репозитория.
- Добавить рядом с описаниями в обеих половинах README ссылки **Официальный сайт / Official Website** и **Скачать / Download**. Кнопку скачивания вести на локализованную страницу `/download/`.
- Обновить ссылку **Official Website** в разделах **About** приложений через отдельное согласованное изменение. Для браузера достаточно обычного HTTPS-адреса сайта.
- Для автообновления содержимого сайта используется действующий workflow пересборки. Скачивание и проверка подписанных обновлений внутри приложения продолжают использовать GitHub Releases.
