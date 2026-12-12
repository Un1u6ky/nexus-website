import type { Article, Section } from "./pages";
import type { Text } from "./site";

function comparison(
  slug: string,
  title: Text,
  description: Text,
  officialTitle: Text,
  officialText: Text,
  source: string,
  scenarios: Section,
): Article {
  return {
    slug,
    title,
    description,
    sections: [
      {
        title: officialTitle,
        text: officialText,
        links: [
          {
            label: [
              "Official product documentation",
              "Официальная документация",
            ],
            href: source,
          },
        ],
      },
      scenarios,
    ],
    links: [
      {
        label: [
          "See Nexus features and compatibility",
          "Возможности и совместимость Nexus",
        ],
        href: "features/",
      },
    ],
  };
}

export const comparisons = [
  comparison(
    "airdrop-alternative",
    [
      "AirDrop alternative for mixed devices",
      "Альтернатива AirDrop для разных устройств",
    ],
    [
      "Share files across Windows, Android, Linux, Mac and iPhone with Nexus.",
      "Передавайте файлы между Windows, Android, Linux, Mac и iPhone через Nexus.",
    ],
    ["AirDrop on Apple devices", "AirDrop на устройствах Apple"],
    [
      "AirDrop is built into supported Apple devices. It is convenient for nearby sharing between Apple devices because the recipient can use the built-in system controls.",
      "AirDrop встроен в поддерживаемые устройства Apple. Получатель может принять файл через системный интерфейс без установки отдельного приложения.",
    ],
    "https://support.apple.com/en-us/108046#airdrop",
    {
      title: [
        "Sending from Android to Mac or iPhone",
        "Передача с Android на Mac или iPhone",
      ],
      text: [
        "Install Nexus on both devices, connect to the same local network and pair them once. For example, select the Mac in Nexus on Android and send a folder. Nexus uses its own paired transfer, so both sides need Nexus.",
        "Установите Nexus на оба устройства, подключите их к одной локальной сети и выполните сопряжение. Например, выберите Mac в Nexus на Android и отправьте папку. Для передачи через Nexus он должен быть установлен с обеих сторон.",
      ],
      links: [
        {
          label: ["Nexus file sharing", "Передача файлов в Nexus"],
          href: "features/file-sharing/",
        },
      ],
    },
  ),
  comparison(
    "localsend-alternative",
    ["Nexus and LocalSend", "Nexus и LocalSend"],
    [
      "Compare two open-source options for sharing files across operating systems.",
      "Сравните два открытых приложения для обмена файлами между операционными системами.",
    ],
    [
      "LocalSend focuses on local sharing",
      "LocalSend предназначен для локального обмена",
    ],
    [
      "LocalSend supports Windows, macOS, Linux, Android and iOS. Its native apps share files and text over the local network without an account. Follow its official documentation for installation and current options.",
      "LocalSend поддерживает Windows, macOS, Linux, Android и iOS. Его приложения передают файлы и текст по локальной сети без аккаунта. Актуальные варианты установки описаны в документации проекта.",
    ],
    "https://localsend.org/",
    {
      title: [
        "Sharing within your paired devices",
        "Обмен между сопряжёнными устройствами",
      ],
      text: [
        "Use LocalSend for a one-off local transfer with someone nearby. Consider Nexus when you want to keep a group of trusted devices and also use shared clipboard, desktop control or phone media. Check the compatibility table for those workflows.",
        "LocalSend подходит для разовой передачи файлов человеку поблизости. Nexus можно выбрать для постоянной группы доверенных устройств, если вам также нужны общий буфер, управление рабочим столом или медиа с телефона. Доступность этих функций указана в таблице совместимости.",
      ],
      links: [
        {
          label: ["Clipboard sync in Nexus", "Синхронизация буфера в Nexus"],
          href: "features/clipboard-sync/",
        },
      ],
    },
  ),
  comparison(
    "kde-connect-alternative",
    ["Nexus and KDE Connect", "Nexus и KDE Connect"],
    [
      "Compare phone-to-desktop workflows in Nexus and KDE Connect.",
      "Сравните способы взаимодействия телефона и компьютера в Nexus и KDE Connect.",
    ],
    ["Phone integration in KDE Connect", "Интеграция телефона в KDE Connect"],
    [
      "KDE Connect covers file and link sharing, notifications, media control, remote input and custom commands. Check its current platform documentation for availability of individual plugins.",
      "KDE Connect поддерживает передачу файлов и ссылок, уведомления, управление медиа, удалённый ввод и пользовательские команды. Доступность отдельных плагинов зависит от платформы.",
    ],
    "https://kdeconnect.kde.org/",
    {
      title: [
        "Choose by your device pair and workflow",
        "Выбирайте по сочетанию устройств и сценарию",
      ],
      text: [
        "Both projects offer a phone trackpad and media controls. If you also want to view a desktop from another computer, use a phone as a virtual display, or send its camera to a PC, check whether the Nexus workflow supports your exact devices.",
        "Оба проекта предлагают тачпад на телефоне и управление медиа. Если вам также нужно смотреть рабочий стол с другого компьютера, использовать телефон как дополнительный монитор или передавать его камеру на ПК, проверьте совместимость конкретных устройств в Nexus.",
      ],
      links: [
        {
          label: ["Nexus phone trackpad", "Телефон как тачпад в Nexus"],
          href: "features/phone-trackpad/",
        },
      ],
    },
  ),
  comparison(
    "apple-ecosystem-alternative",
    [
      "An ecosystem for Apple and non-Apple devices",
      "Экосистема для Apple и устройств других производителей",
    ],
    [
      "Connect a Mac or iPhone to Android, Windows or Linux for everyday sharing and control.",
      "Подключите Mac или iPhone к Android, Windows или Linux для обмена и управления.",
    ],
    ["Apple Continuity", "Apple Continuity"],
    [
      "Continuity includes services such as Universal Clipboard, Handoff, Continuity Camera and Sidecar. Apple lists device, operating system and other requirements for each service.",
      "В Continuity входят Universal Clipboard, Handoff, Continuity Camera и Sidecar. Apple указывает требования к устройствам, системам и подключению отдельно для каждой функции.",
    ],
    "https://support.apple.com/en-us/108046",
    {
      title: [
        "Build around the devices you have",
        "Используйте устройства, которые у вас уже есть",
      ],
      text: [
        "Nexus pairs devices across operating systems. For example, use an Android phone as a trackpad for a Mac, use an iPhone to show a virtual display from a Windows host, or sync copied text between Linux and Android. Each workflow has its own platform requirements.",
        "Nexus связывает устройства разных операционных систем. Например, используйте Android как тачпад для Mac, выведите виртуальный монитор Windows на iPhone или синхронизируйте скопированный текст между Linux и Android. У каждого сценария свои системные требования.",
      ],
      links: [
        {
          label: ["Second displays in Nexus", "Второй экран в Nexus"],
          href: "features/second-display/",
        },
      ],
    },
  ),
];
