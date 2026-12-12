import { platformIds } from "../lib/release";
import { features, links, platforms, sourceFile, type Text } from "./site";

export interface Action {
  label: Text;
  href: string;
}

export interface Section {
  title: Text;
  text: Text;
  points?: Text[];
  links?: Action[];
}

export interface Article {
  slug: string;
  title: Text;
  description: Text;
  sections: Section[];
  links?: Action[];
}

const iosSigningSteps: Text[] = [
  [
    "Download the IPA from the iPhone section of the Nexus catalog.",
    "Скачайте IPA из раздела iPhone на странице загрузок Nexus.",
  ],
  [
    "On a Mac or Windows PC, set up AltStore Classic or Sideloadly from its official site. Connect your iPhone, select the downloaded IPA in the signing tool, and install it using your own Apple Account.",
    "На Mac или Windows установите AltStore Classic или Sideloadly с официального сайта. Подключите iPhone, выберите скачанный IPA в программе и установите его с подписью вашей учётной записи Apple.",
  ],
  [
    "If iOS asks you to trust the signing identity, check that it is yours under Settings → General → VPN & Device Management. Enable Developer Mode under Settings → Privacy & Security if required for the installation.",
    "Если iOS запрашивает доверие к подписи, убедитесь, что она ваша, в разделе «Настройки → Основные → VPN и управление устройством». Если это нужно для установки, включите «Режим разработчика» в разделе «Настройки → Конфиденциальность и безопасность».",
  ],
  [
    "For background renewal on iPhone, set up SideStore and import the Nexus IPA there. Keep Wi-Fi and LocalDevVPN connected for refreshes. SideStore can renew the signature in the background when iOS allows it.",
    "Для фонового обновления подписи настройте SideStore и импортируйте в него IPA Nexus. Для обновления нужны Wi-Fi и активный LocalDevVPN. SideStore может обновлять подпись в фоне, когда iOS это позволяет.",
  ],
  [
    "Check the expiration in your signing tool and refresh the signature before it expires.",
    "Проверьте срок действия в программе установки и обновите подпись до его окончания.",
  ],
];

export const platformGuides: Article[] = platformIds.map((id) => {
  const platform = platforms[id];
  return {
    slug: `docs/${id}`,
    title: [`Nexus for ${platform.name}`, `Nexus для ${platform.name}`],
    description: platform.requirement,
    sections: [
      {
        title: ["Install Nexus", "Установка Nexus"],
        text: platform.install,
        ...(id === "ios" && { points: iosSigningSteps }),

        links: [
          {
            label: ["Choose an installer", "Выбрать установщик"],
            href: `download/#${id}`,
          },
          ...(id === "ios"
            ? [
                {
                  label: [
                    "SideStore installation guide",
                    "Руководство по установке SideStore",
                  ] as const,
                  href: "https://docs.sidestore.io/docs/installation/prerequisites.html",
                },
              ]
            : []),
        ],
      },
      {
        title: ["Platform requirements", "Что учесть на этой платформе"],
        text: platform.detail,
        links: [
          {
            label: ["Platform README on GitHub", "README платформы на GitHub"],
            href: sourceFile(`nexus-${id}/README.md`),
          },
        ],
      },
      {
        title: ["Connect a second device", "Подключение второго устройства"],
        text: [
          "Open Nexus on both devices on the same local network. In Add device, compare the code shown on both screens and confirm on each device.",
          "Откройте Nexus на обоих устройствах в одной локальной сети. В разделе «Добавить устройство» сверьте коды на двух экранах и подтвердите сопряжение на каждом устройстве.",
        ],
        links: [
          {
            label: [
              "Read the setup guide",
              "Читать руководство по подключению",
            ],
            href: "docs/getting-started/",
          },
        ],
      },
      ...(id === "ios"
        ? [
            {
              title: [
                "Send links from Nexus",
                "Передача ссылок из Nexus",
              ] as const,
              text: [
                "In Nexus on your iPhone, open Share → Links and choose a trusted device. Paste the address and send it. Open Recent to find your previous links.",
                "В Nexus на iPhone откройте «Обмен → Ссылки» и выберите доверенное устройство. Вставьте адрес и отправьте его. Ранее переданные ссылки можно найти в списке недавних.",
              ] as const,
            },
          ]
        : []),
    ],
  };
});

export const setup: Article = {
  slug: "docs/getting-started",
  title: ["Getting started with Nexus", "Первые шаги в Nexus"],
  description: [
    "Set up your devices and make your first transfer.",
    "Подключите устройства и отправьте первый файл.",
  ],
  sections: [
    {
      title: ["Install on both devices", "Установите Nexus на оба устройства"],
      text: [
        "Choose a build for each operating system. Start Nexus on both devices and connect them to the same Wi-Fi or wired local network.",
        "Выберите сборку для каждой операционной системы. Запустите Nexus на обоих устройствах и подключите их к одной локальной сети по Wi-Fi или кабелю.",
      ],
      links: [
        { label: ["Download Nexus", "Скачать Nexus"], href: "download/" },
      ],
    },
    {
      title: [
        "Pair devices for ongoing use",
        "Выполните сопряжение для постоянного использования",
      ],
      text: [
        "Open Add device and select the other device. Compare the six-digit codes on both screens, then approve the pairing on each side. Your system may ask you to authenticate.",
        "Откройте «Добавить устройство» и выберите второе устройство. Сверьте шестизначные коды на обоих экранах, затем подтвердите сопряжение с каждой стороны. Система может запросить подтверждение личности.",
      ],
    },
    {
      title: ["Send your first file", "Отправьте первый файл"],
      text: [
        "Open Share → Files, select the device and send a file. When sending from a phone on the local network, you can skip pairing for a one-time transfer. With an untrusted device, confirm the warning on the sender and accept the transfer on the receiver.",
        "Откройте «Обмен → Файлы», выберите устройство и отправьте файл. Для разовой отправки с телефона в локальной сети сопряжение можно пропустить. Если устройства ещё не доверенные, подтвердите отправку после предупреждения и примите запрос на втором устройстве.",
      ],
    },
    {
      title: ["Connect across networks", "Связь между разными сетями"],
      text: [
        "A compatible mesh VPN such as Tailscale can provide network reachability between devices. The exact connection method depends on the feature. Start on one local network when setting up a pair for the first time.",
        "Совместимая mesh-VPN, например Tailscale, может обеспечить сетевую доступность между устройствами. Способ подключения зависит от функции. Первое сопряжение проще настроить в одной локальной сети.",
      ],
      links: [
        {
          label: ["Nexus networking architecture", "Сетевая архитектура Nexus"],
          href: sourceFile("nexus-core/docs/architecture.md"),
        },
      ],
    },
  ],
};

const troubleshooting: Article = {
  slug: "docs/troubleshooting",
  title: ["Troubleshooting Nexus", "Решение проблем с Nexus"],
  description: [
    "Fix common problems with discovery, pairing, permissions and downloads.",
    "Решите типичные проблемы с поиском устройств, сопряжением, разрешениями и загрузкой.",
  ],
  sections: [
    {
      title: ["A device is missing", "Устройство не видно"],
      text: [
        "Keep Nexus open on both devices. Check that they share a local network and that guest-network isolation, firewall rules or local network permissions are allowing the connection. Bluetooth discovery by itself is insufficient for file transfer.",
        "Оставьте Nexus открытым на обоих устройствах. Проверьте общую локальную сеть, изоляцию гостевой сети, правила брандмауэра и разрешение локальной сети. Одного обнаружения через Bluetooth для передачи файлов недостаточно.",
      ],
    },
    {
      title: [
        "Pairing or remote control fails",
        "Сбой сопряжения или управления",
      ],
      text: [
        "Confirm that the codes agree. On Windows check Windows Hello and unlock the session. For desktop capture and input, grant the permissions requested by Nexus on the host. Check that both devices run compatible versions.",
        "Убедитесь, что коды совпадают. На Windows проверьте Windows Hello и разблокируйте сеанс. Для захвата экрана и ввода разрешите Nexus соответствующий доступ на хосте. Проверьте совместимость версий на обоих устройствах.",
      ],
    },
    {
      title: ["The installer will not open", "Установщик не открывается"],
      text: [
        "Check operating system, CPU architecture and the SHA-256 value shown in Downloads. The iPhone IPA needs its own signing step. Use the guide for the operating system where installation fails.",
        "Проверьте операционную систему, архитектуру процессора и SHA-256 на странице загрузок. Для IPA на iPhone нужна отдельная подпись. Откройте руководство для системы, где не удаётся установка.",
      ],
      links: [
        {
          label: ["Browse platform guides", "Руководства по платформам"],
          href: "docs/",
        },
      ],
    },
  ],
};

const privacy: Article = {
  slug: "privacy",
  title: ["Website privacy", "Конфиденциальность сайта"],
  description: [
    "How the Nexus website handles requests and local preferences.",
    "Как сайт Nexus обрабатывает запросы и хранит настройки.",
  ],
  sections: [
    {
      title: ["Hosting", "Хостинг"],
      text: [
        "Cloudflare Pages serves the website. Cloudflare processes request and connection data such as IP addresses to serve and protect the site. The website has no sign-in, submission forms or account database.",
        "Сайт размещён на Cloudflare Pages. Cloudflare обрабатывает данные запросов и соединений, включая IP-адреса, чтобы доставлять и защищать сайт. На сайте нет входа, форм отправки данных и базы учётных записей.",
      ],
      links: [
        {
          label: ["Cloudflare privacy policy", "Политика Cloudflare"],
          href: "https://www.cloudflare.com/privacypolicy/",
        },
      ],
    },
    {
      title: ["Preferences and analytics", "Настройки и аналитика"],
      text: [
        "The site stores your theme and language choices locally in your browser. The standard deployment has analytics disabled. If enabled by the owner, Cloudflare Web Analytics collects aggregated site performance and visit information. The website includes no advertising trackers.",
        "Сайт хранит выбранные язык и тему локально в браузере. В стандартной конфигурации аналитика выключена. При включении владельцем Cloudflare Web Analytics собирает агрегированные сведения о посещениях и производительности. Сайт не использует рекламные трекеры.",
      ],
    },
    {
      title: ["Downloads and external links", "Загрузки и внешние ссылки"],
      text: [
        "Installers are hosted by GitHub Releases. GitHub handles your request when you follow a download link. The project’s application privacy policy separately describes what Nexus does on your devices.",
        "Установщики размещены в GitHub Releases. Когда вы переходите по ссылке загрузки, запрос принимает GitHub. Обработка данных приложением Nexus описана в отдельной политике.",
      ],
      links: [
        {
          label: ["GitHub privacy statement", "Политика GitHub"],
          href: "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement",
        },
        {
          label: ["Nexus app privacy policy", "Политика приложения Nexus"],
          href: sourceFile("PRIVACY.md"),
        },
        {
          label: ["Contact the project", "Связаться с проектом"],
          href: links.feedback,
        },
      ],
    },
  ],
};

const security: Article = {
  slug: "security",
  title: [
    "How Nexus secures your connections",
    "Как Nexus защищает соединения",
  ],
  description: [
    "Direct connections, pairing, permissions and how to report a security issue.",
    "Прямые соединения, сопряжение, разрешения и сообщения об уязвимостях.",
  ],
  sections: [
    {
      title: ["Trust starts with pairing", "Доверие начинается с сопряжения"],
      text: [
        "Nexus uses device keys to recognize a paired peer. Before granting trust, verify the pairing code on both devices. You can remove a device at any time. If the other device is offline, Nexus can deliver revocation when it reconnects.",
        "Nexus узнаёт сопряжённое устройство по его ключу. Перед подтверждением доверия сверьте код на обоих устройствах. Устройство можно удалить в любой момент. Если оно было не в сети, отзыв сопряжения может быть доставлен при следующем подключении.",
      ],
    },
    {
      title: ["Encrypted data channels", "Шифрование каналов связи"],
      text: [
        "File transfers use an authenticated TLS 1.3 session. Screen and input use a separate encrypted channel. Nexus exchanges data between your devices without requiring a Nexus account or cloud. Nearby discovery advertises limited device information; choose a name you are comfortable sharing.",
        "Передача файлов использует аутентифицированную сессию TLS 1.3. Экран и ввод используют отдельный зашифрованный канал. Nexus передаёт данные между вашими устройствами без обязательных аккаунта и облака Nexus. При обнаружении видны некоторые сведения об устройстве, поэтому выбирайте имя, которое готовы показывать в сети.",
      ],
      links: [
        {
          label: ["Read the threat model", "Читать модель угроз"],
          href: sourceFile("nexus-core/docs/security.md"),
        },
      ],
    },
    {
      title: [
        "Report a vulnerability privately",
        "Сообщить об уязвимости приватно",
      ],
      text: [
        "Use GitHub’s private vulnerability report and include affected versions, platforms and steps. For app updates and fixes, use the stable release channel.",
        "Отправьте приватное сообщение об уязвимости через GitHub и укажите затронутые версии, платформы и шаги для воспроизведения. Обновления и исправления приложения выходят в стабильном канале.",
      ],
      links: [
        {
          label: ["Open a private report", "Отправить приватное сообщение"],
          href: links.security,
        },
      ],
    },
  ],
};

const support: Article = {
  slug: "support",
  title: ["Contact", "Связаться"],
  description: [
    "Nexus is built and maintained by one developer.",
    "Nexus разрабатывает и поддерживает один человек.",
  ],
  sections: [
    {
      title: ["Email the developer", "Написать разработчику"],
      text: [
        "For questions about Nexus or to report a problem, email the developer. If you can reproduce the problem, include your Nexus version, operating systems and the steps you took.",
        "Если у вас есть вопрос о Nexus или возникла проблема, напишите разработчику. Если проблема повторяется, укажите версию Nexus, операционные системы и шаги, которые к ней приводят.",
      ],
      links: [
        { label: ["Email feedback", "Написать письмо"], href: links.feedback },
      ],
    },
  ],
};

const featureArticles = features.flatMap((feature): Article[] =>
  feature.slug
    ? [
        {
          slug: `features/${feature.slug}`,
          title: feature.name,
          description: feature.summary,
          sections: [
            {
              title: [
                "Try it on your devices",
                "Попробуйте на своих устройствах",
              ],
              text: feature.example,
            },
          ],
          links: [
            {
              label: ["Compare platform support", "Сравнить совместимость"],
              href: "features/#compatibility",
            },
            {
              label: ["Start with pairing", "Начать с сопряжения"],
              href: "docs/getting-started/",
            },
          ],
        },
      ]
    : [],
);

export const articles = [
  setup,
  ...platformGuides,
  troubleshooting,
  privacy,
  security,
  support,
  ...featureArticles,
];
