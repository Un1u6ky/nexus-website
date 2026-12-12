import { appRepository, type PlatformId } from "../lib/release";

export type Language = "en" | "ru";
export type Text = readonly [en: string, ru: string];
export const localize = (value: Text, lang: Language) =>
  value[lang === "en" ? 0 : 1];

export function pageUrl(lang: Language, slug = "") {
  const prefix = lang === "ru" ? "/ru" : "";
  return slug ? `${prefix}/${slug}/` : `${prefix}/`;
}

export const links = {
  source: "https://github.com/Un1u6ky/nexus-website",
  repository: appRepository,
  security: `${appRepository}/security/advisories/new`,
  releases: `${appRepository}/releases`,
  feedback: "mailto:nexus_app_feedback@proton.me",
};

const documentedVersion = "v1.2";
export const sourceFile = (name: string) =>
  `${appRepository}/blob/${documentedVersion}/${name}`;

interface Platform {
  name: string;
  requirement: Text;
  detail: Text;
  install: Text;
}

export const platforms: Record<PlatformId, Platform> = {
  macos: {
    name: "macOS",
    requirement: ["macOS 14 or later", "macOS 14 и новее"],
    detail: [
      "Open About This Mac to check whether your Mac uses Apple silicon or an Intel processor.",
      "Откройте «Об этом Mac», чтобы проверить, какой у вас процессор — Apple silicon или Intel.",
    ],
    install: [
      "Open the DMG and drag Nexus to Applications, or run the PKG installer. If macOS blocks the first launch, verify the download, then use Open Anyway in Privacy & Security for Nexus.",
      "Откройте DMG и перетащите Nexus в «Программы» либо запустите установщик PKG. Если macOS блокирует первый запуск, проверьте скачанный файл и выберите «Всё равно открыть» для Nexus в настройках конфиденциальности и безопасности.",
    ],
  },
  windows: {
    name: "Windows",
    requirement: [
      "Windows 11 x64 (build 22000 or later)",
      "Windows 11 x64 (сборка 22000 и новее)",
    ],
    detail: [
      "Set up a Windows Hello PIN before pairing. The phone microphone needs an installed virtual audio cable for use in other apps.",
      "Перед сопряжением настройте ПИН-код Windows Hello. Для использования микрофона телефона в других программах нужен виртуальный аудиокабель.",
    ],
    install: [
      "Use Setup to install Nexus or run the Portable build. If SmartScreen warns about the build, verify the file and publisher source before deciding whether to run it.",
      "Используйте Setup для установки или запустите Portable. Если SmartScreen покажет предупреждение, проверьте файл и источник загрузки перед запуском.",
    ],
  },
  linux: {
    name: "Linux",
    requirement: [
      "Check desktop and runtime requirements",
      "Проверьте окружение и системные зависимости",
    ],
    detail: [
      "Linux can show another computer’s virtual display. Creating a virtual display on Linux requires GNOME on Wayland. Other desktops can use the screen-sharing portal where supported. Camera output needs v4l2loopback and the virtual microphone uses PipeWire.",
      "Linux может показывать виртуальный монитор другого компьютера. Для создания виртуального монитора на Linux нужен GNOME на Wayland. Другие окружения могут использовать системный портал захвата экрана там, где он поддерживается. Для вывода камеры нужен v4l2loopback, для виртуального микрофона — PipeWire.",
    ],
    install: [
      "Choose DEB for Debian or Ubuntu, RPM for Fedora, or the Arch package for Arch or Manjaro. You can also mark AppImage executable and run it without installing.",
      "Выберите DEB для Debian или Ubuntu, RPM для Fedora либо пакет Arch для Arch или Manjaro. Для запуска без установки сделайте AppImage исполняемым и откройте его.",
    ],
  },
  android: {
    name: "Android",
    requirement: [
      "Android 8 or later · arm64-v8a or x86_64",
      "Android 8 и новее · arm64-v8a или x86_64",
    ],
    detail: [
      "Camera, microphone and notification sharing use Android permissions. Grant access when you enable the corresponding feature.",
      "Камера, микрофон и пересылка уведомлений используют разрешения Android. Предоставляйте доступ при включении соответствующей функции.",
    ],
    install: [
      "Download the APK. If prompted, temporarily allow installation from the browser or file manager you used. You can turn that permission off after installation.",
      "Скачайте APK. Если Android запросит разрешение, временно разрешите установку из использованного браузера или файлового менеджера. После установки разрешение можно отключить.",
    ],
  },
  ios: {
    name: "iPhone",
    requirement: ["iOS 17 or later", "iOS 17 и новее"],
    detail: [
      "The IPA needs to be signed before installation. Use AltStore Classic, Sideloadly or SideStore. A free Apple ID signature normally needs renewal after seven days. Some features need capabilities that depend on the signing profile.",
      "Перед установкой IPA нужно подписать. Используйте AltStore Classic, Sideloadly или SideStore. Подпись с бесплатной Apple ID обычно нужно обновлять через семь дней. Доступность некоторых функций зависит от возможностей профиля подписи.",
    ],
    install: [
      "Follow the iPhone guide to sign and load the IPA. You may need to enable Developer Mode and trust your signing identity on the phone.",
      "Следуйте инструкции для iPhone, чтобы подписать и установить IPA. На телефоне может понадобиться включить режим разработчика и подтвердить доверие к своей подписи.",
    ],
  },
};

type Category = "share" | "screen" | "phone" | "control";
type Status = "full" | "partial" | "none" | "experimental";
type Availability = Status | readonly [Status, Text];

export interface Feature {
  slug?: string;
  category: Category;
  name: Text;
  summary: Text;
  example: Text;
  support: readonly [
    Availability,
    Availability,
    Availability,
    Availability,
    Availability,
  ];
  visual?: "transfer" | "screen" | "camera" | "controls";
}

const host = ["full", ["Receives control", "Принимает управление"]] as const;
const trackpad = ["full", ["Sends input", "Передаёт ввод"]] as const;
const phoneSource = ["full", ["Source", "Источник"]] as const;
const sendsAudio = ["full", ["Sends audio", "Передаёт звук"]] as const;
const playsAudio = ["full", ["Plays audio", "Воспроизводит звук"]] as const;
const phoneRemote = ["full", ["Remote", "Пульт"]] as const;
const phoneDisplay = ["partial", ["Viewer only", "Только просмотр"]] as const;
const inApp = ["partial", ["App interaction", "В приложении"]] as const;
const all = ["full", "full", "full", "full", "full"] as const;
const desktops = ["full", "full", "full", "none", "none"] as const;

export const categories: Record<Category, Text> = {
  share: ["Sharing", "Обмен"],
  screen: ["Screens & input", "Экран и ввод"],
  phone: ["Phone features", "Возможности телефона"],
  control: ["Remote control", "Управление"],
};

export const features: Feature[] = [
  {
    slug: "file-sharing",
    category: "share",
    name: ["File sharing", "Передача файлов"],
    summary: [
      "Send files and folders directly. For a one-time transfer from a phone, you can send files without pairing.",
      "Передавайте файлы и папки напрямую. Для разовой отправки файлов с телефона можно обойтись без сопряжения.",
    ],
    example: [
      "In Share → Files, select the device and choose your files. When sending from your phone to an untrusted device on the local network, confirm the warning before sending. The recipient must accept the request.",
      "В разделе «Обмен → Файлы» выберите устройство и файлы. При отправке с телефона на неподтверждённое устройство в локальной сети подтвердите отправку после предупреждения. Получателю нужно принять запрос.",
    ],
    support: all,
    visual: "transfer",
  },
  {
    slug: "clipboard-sync",
    category: "share",
    name: ["Clipboard sync", "Синхронизация буфера"],
    summary: [
      "Share copied text and images across your devices.",
      "Передавайте скопированный текст и изображения между своими устройствами.",
    ],
    example: [
      "Enable clipboard sharing for the trusted device. On iPhone, open Nexus when sending or receiving clipboard content requires the app to be active.",
      "Включите обмен буфером для доверенного устройства. На iPhone откройте Nexus, если для отправки или получения содержимого требуется активное приложение.",
    ],
    support: ["full", "full", "full", "full", inApp],
    visual: "transfer",
  },
  {
    category: "share",
    name: ["Handoff", "Продолжение"],
    summary: [
      "Send a link or text to a paired device and continue using it there.",
      "Отправьте ссылку или текст на сопряжённое устройство и продолжите работу на нём.",
    ],
    example: [
      "Open Handoff or Links in the Share section, select a paired device and send the link or text. On iPhone, open Nexus to send or open shared content.",
      "В разделе «Обмен» откройте «Продолжение» или «Ссылки», выберите сопряжённое устройство и отправьте ссылку или текст. На iPhone отправка и открытие работают в приложении Nexus.",
    ],
    support: ["full", "full", "full", "full", inApp],
  },
  {
    slug: "remote-desktop",
    category: "screen",
    name: ["Remote desktop", "Удалённый рабочий стол"],
    summary: [
      "View and control a Mac, Windows PC or Linux desktop from another supported computer.",
      "Смотрите экран Mac, Windows или Linux и управляйте компьютером с другого поддерживаемого ПК.",
    ],
    example: [
      "Allow screen sharing on the host and grant screen capture and input permissions where required. Select the host in Nexus on the viewing computer.",
      "Разрешите показ экрана в Nexus на компьютере-хосте и выдайте системные разрешения на захват экрана и ввод. На втором компьютере выберите хост.",
    ],
    support: desktops,
    visual: "screen",
  },
  {
    slug: "second-display",
    category: "screen",
    name: ["Second display", "Второй экран"],
    summary: [
      "Extend your desktop onto another computer, iPhone or Android phone.",
      "Расширьте рабочий стол на другой компьютер, iPhone или Android.",
    ],
    example: [
      "Each desktop platform can create a virtual display or show one from another computer. Creating one on Windows requires the Nexus Display driver. On Linux, creating one requires GNOME on Wayland. Phones show the virtual display and can send touch input.",
      "Каждая настольная платформа может создать виртуальный монитор или показать монитор другого компьютера. Для создания монитора на Windows нужен драйвер Nexus Display, на Linux — GNOME на Wayland. Телефон показывает виртуальный монитор и передаёт касания.",
    ],
    support: [
      "full",
      ["partial", ["Driver required", "Нужен драйвер"]],
      [
        "partial",
        ["Viewer and GNOME Wayland host", "Просмотр и хост на GNOME Wayland"],
      ],
      phoneDisplay,
      phoneDisplay,
    ],
  },
  {
    slug: "shared-keyboard-and-mouse",
    category: "screen",
    name: ["Shared keyboard and mouse", "Общая клавиатура и мышь"],
    summary: [
      "Move the pointer across your computers and type on the one you’re using.",
      "Перемещайте курсор между компьютерами и печатайте на активном устройстве.",
    ],
    example: [
      "Arrange your paired desktops in Nexus and move the cursor past the configured edge to switch. Grant system input permissions on each desktop if prompted.",
      "Расположите сопряжённые компьютеры в Nexus и переведите курсор за выбранный край экрана. При необходимости разрешите системный ввод на каждом компьютере.",
    ],
    support: desktops,
  },
  {
    slug: "phone-webcam",
    category: "phone",
    name: ["Phone camera and microphone", "Камера и микрофон телефона"],
    summary: [
      "Use an iPhone or Android phone as a camera or microphone source for your computer.",
      "Используйте камеру или микрофон iPhone либо Android на компьютере.",
    ],
    example: [
      "Select your phone in Media and grant capture permissions on the phone. For video on Mac, use OBS. Windows microphone output uses a separate virtual audio cable; Linux camera output uses v4l2loopback.",
      "Выберите телефон в разделе «Медиа» и разрешите захват на телефоне. Для видео на Mac используйте OBS. На Windows для микрофона нужен виртуальный аудиокабель, а на Linux для камеры — v4l2loopback.",
    ],
    support: [
      ["partial", ["OBS video", "Видео в OBS"]],
      ["partial", ["Virtual audio cable", "Вирт. аудиокабель"]],
      ["partial", ["System modules", "Системные модули"]],
      phoneSource,
      phoneSource,
    ],
    visual: "camera",
  },
  {
    category: "phone",
    name: ["Phone notifications", "Уведомления телефона"],
    summary: [
      "Read Android notifications on your computer. Windows and Linux can also receive iPhone notifications over Bluetooth.",
      "Читайте уведомления Android на компьютере. Windows и Linux также принимают уведомления iPhone по Bluetooth.",
    ],
    example: [
      "For Android, allow notification access in system settings. For iPhone, follow the Bluetooth instructions for Windows or Linux.",
      "На Android предоставьте доступ к уведомлениям. Для iPhone следуйте инструкции Bluetooth для Windows или Linux.",
    ],
    support: [
      ["partial", ["From Android", "С Android"]],
      "full",
      "full",
      phoneSource,
      ["partial", ["Bluetooth ANCS", "Bluetooth ANCS"]],
    ],
  },
  {
    category: "phone",
    name: ["Photos, contacts and calendar", "Фото, контакты и календарь"],
    summary: [
      "Browse supported phone data from a trusted computer after granting access on the phone.",
      "Просматривайте доступные данные телефона с доверенного компьютера после выдачи разрешений на телефоне.",
    ],
    example: [
      "Enable the individual categories in Nexus on your phone. The computer can then request the categories you allowed.",
      "Включите нужные категории в Nexus на телефоне. Компьютер сможет запросить только разрешённые категории.",
    ],
    support: ["full", "full", "full", phoneSource, phoneSource],
  },
  {
    category: "phone",
    name: ["Computer audio on the phone", "Звук компьютера на телефоне"],
    summary: [
      "Listen to audio from your Mac, Windows or Linux computer on your phone.",
      "Слушайте звук с Mac, Windows или Linux на телефоне.",
    ],
    example: [
      "Select your paired phone and start audio streaming on the computer. On Mac, allow Screen & System Audio Recording.",
      "Выберите сопряжённый телефон и запустите передачу звука на компьютере. На Mac разрешите запись экрана и системного звука.",
    ],
    support: [sendsAudio, sendsAudio, sendsAudio, playsAudio, playsAudio],
  },
  {
    category: "phone",
    name: ["Phone audio on the computer", "Звук телефона на компьютере"],
    summary: [
      "Play supported app audio from your phone on a paired Mac, Windows or Linux computer.",
      "Воспроизводите звук приложений телефона на сопряжённом компьютере с macOS, Windows или Linux.",
    ],
    example: [
      "In Media, select your computer. Android 10 and later can capture apps that allow audio sharing. On iPhone, use the Nexus system broadcast with a signing profile that supports the broadcast extension. Protected audio stays on the phone.",
      "В разделе «Медиа» выберите компьютер. На Android 10 и новее доступен звук приложений, которые разрешают его захват. На iPhone запустите системную трансляцию Nexus с профилем подписи, который поддерживает расширение трансляции. Защищённый звук остаётся на телефоне.",
    ],
    support: [
      playsAudio,
      playsAudio,
      playsAudio,
      ["partial", ["Sends audio · Android 10+", "Передаёт звук · Android 10+"]],
      [
        "partial",
        ["Sends audio via broadcast", "Передаёт звук через трансляцию"],
      ],
    ],
  },
  {
    slug: "phone-trackpad",
    category: "control",
    name: ["Phone trackpad and keyboard", "Телефон как тачпад и клавиатура"],
    summary: [
      "Use your phone to point, scroll and type on a trusted computer.",
      "Управляйте курсором, прокручивайте и печатайте на доверенном компьютере с телефона.",
    ],
    example: [
      "On your phone, open Remote, pick your computer, and open Trackpad. On the computer, allow remote control for that phone and grant any system input permissions.",
      "На телефоне откройте «Пульт», выберите компьютер и нажмите «Сенсорная панель». На компьютере разрешите управление с этого телефона и выдайте системные разрешения на ввод.",
    ],
    support: [host, host, host, trackpad, trackpad],
    visual: "controls",
  },
  {
    category: "control",
    name: ["Media remote", "Медиапульт"],
    summary: [
      "Control playback and adjust the computer’s volume from your phone.",
      "Управляйте воспроизведением и громкостью компьютера с телефона.",
    ],
    example: [
      "Open Remote on your phone to play, pause, skip tracks or mute a trusted computer. On Mac, media keys require Accessibility permission.",
      "Откройте «Пульт» на телефоне, чтобы запустить или приостановить воспроизведение, переключить трек или отключить звук на доверенном компьютере. На Mac для медиаклавиш нужен «Универсальный доступ».",
    ],
    support: [host, host, host, phoneRemote, phoneRemote],
  },
  {
    category: "control",
    name: ["Power controls", "Управление питанием"],
    summary: [
      "Lock, put to sleep or shut down a trusted computer from your phone.",
      "Блокируйте, переводите в сон или выключайте доверенный компьютер с телефона.",
    ],
    example: [
      "Open Remote on your phone, select your computer and choose one of the available power actions.",
      "Откройте «Пульт» на телефоне, выберите компьютер и нажмите нужное действие.",
    ],
    support: [host, host, host, phoneRemote, phoneRemote],
  },
  {
    category: "control",
    name: ["Find a device", "Поиск устройства"],
    summary: [
      "Make a nearby trusted device play a sound and check when it was last seen.",
      "Включите звук на доверенном устройстве поблизости и посмотрите, когда оно было в сети.",
    ],
    example: [
      "Open the device card and choose Play sound if the device is reachable.",
      "Откройте карточку доступного устройства и нажмите «Воспроизвести звук».",
    ],
    support: all,
  },
];

export const statusLabels: Record<Status, Text> = {
  full: ["Supported", "Поддерживается"],
  partial: ["With limits", "С ограничениями"],
  none: ["Unavailable", "Недоступно"],
  experimental: ["Experimental", "Экспериментально"],
};

export function describeSupport(value: Availability) {
  return typeof value === "string"
    ? { status: value, detail: statusLabels[value] }
    : { status: value[0], detail: value[1] };
}
