# Promoting Nexus / Продвижение Nexus

[Русский](#русский) · [English](#english)

## Русский

### Короткое описание

Твои устройства. Одна экосистема. Nexus связывает Mac, Windows, Linux, Android и iPhone. Бесплатно, с открытым кодом и без обязательного аккаунта.

### Расширенное описание

Передавайте файлы между телефоном и компьютером, пользуйтесь общим буфером обмена и управляйте доверенными устройствами. Nexus подключает устройства напрямую. Удалённый экран, камера и другие возможности зависят от платформы и доступных разрешений.

### Ссылки для публикаций

- [Главная на русском](https://nexus-devices.pages.dev/ru/) и [английском](https://nexus-devices.pages.dev/).
- [Скачать Nexus](https://nexus-devices.pages.dev/ru/download/) и [проверить совместимость](https://nexus-devices.pages.dev/ru/features/#compatibility).
- [Передача файлов](https://nexus-devices.pages.dev/ru/features/file-sharing/), [телефон как тачпад](https://nexus-devices.pages.dev/ru/features/phone-trackpad/) и [камера телефона](https://nexus-devices.pages.dev/ru/features/phone-webcam/).

Для YouTube Shorts, Reddit, Hacker News, Habr, AlternativeTo и Product Hunt выбирайте страницу с конкретным сценарием и используйте реальные записи приложения. Для разметки переходов подойдут [YouTube Shorts](https://nexus-devices.pages.dev/ru/download/?utm_source=youtube&utm_medium=video&utm_campaign=nexus) и [Habr](https://nexus-devices.pages.dev/ru/features/?utm_source=habr&utm_medium=referral&utm_campaign=nexus). Проверяйте превью ссылки до публикации.

Привязывайте поисковые описания к поддерживаемому сценарию. Например, ссылка на передачу файлов между Android и Windows должна вести в раздел передачи файлов, а ссылка на телефон как тачпад — в соответствующую инструкцию. Для объективных сравнений используйте страницы в разделе [«Возможности»](https://nexus-devices.pages.dev/ru/features/), где указаны первоисточники. Избегайте утверждений о скоростях, количестве пользователей и функциях вне стабильного канала.

### Интеграция в основной репозиторий

- Добавить официальный HTTPS-адрес в поле **About → Website** основного репозитория.
- Добавить рядом с описаниями в обеих половинах README ссылки **Официальный сайт / Official Website** и **Скачать / Download**. Кнопку скачивания вести на локализованную страницу `/download/`.
- Обновить ссылку **Official Website** в разделах **About** приложений через отдельное согласованное изменение. Для браузера достаточно обычного HTTPS-адреса сайта.
- Для автообновления содержимого сайта используется действующий workflow пересборки. Скачивание и проверка подписанных обновлений внутри приложения продолжают использовать GitHub Releases.

## English

### Short description

Your devices. One ecosystem. Nexus connects Mac, Windows, Linux, Android and iPhone. Free, open source and with no account required.

### Extended description

Send files between phones and computers, sync your clipboard, and control devices you trust. Nexus connects your devices directly. Screen sharing, camera capture and other features depend on the platform and permissions.

### Links for announcements

- [English home page](https://nexus-devices.pages.dev/) and [Russian home page](https://nexus-devices.pages.dev/ru/).
- [Download Nexus](https://nexus-devices.pages.dev/download/) and [check compatibility](https://nexus-devices.pages.dev/features/#compatibility).
- [File sharing](https://nexus-devices.pages.dev/features/file-sharing/), [phone trackpad](https://nexus-devices.pages.dev/features/phone-trackpad/) and [phone webcam](https://nexus-devices.pages.dev/features/phone-webcam/).

For YouTube Shorts, Reddit, Hacker News, Habr, AlternativeTo and Product Hunt, link to a page that illustrates the relevant use case and show actual app footage. Examples of tagged links include [YouTube Shorts](https://nexus-devices.pages.dev/download/?utm_source=youtube&utm_medium=video&utm_campaign=nexus) and [Habr](https://nexus-devices.pages.dev/ru/features/?utm_source=habr&utm_medium=referral&utm_campaign=nexus). Check the link preview before publishing.

Match search copy to a supported use case. Link searches for sharing files between Android and Windows to the file sharing page and phone trackpad searches to the trackpad guide. The comparisons in [Features](https://nexus-devices.pages.dev/features/) link to primary sources. Avoid claims about speed, user counts and features outside the stable channel.

### Integration with the app repository

- Add the official HTTPS address to **About → Website** in the app repository.
- Add localized **Official Website** and **Download** links near the descriptions in both halves of the README. Point each download link to the localized download page.
- Update the **Official Website** link in the applications’ **About** screens through a separate agreed change. Use the public HTTPS URL.
- The existing workflow rebuilds the website after app releases. The application continues to download and verify signed updates through GitHub Releases.
