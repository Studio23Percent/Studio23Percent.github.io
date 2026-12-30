/* =====================================================================
   23% — ДАНІ ІГОР
   Тут усе, що треба редагувати: тексти, кольори, посилання.
   - Порожній рядок "" у посиланні = кнопку не показуємо
     (для магазинів буде напис "Coming soon", для соцмереж — кнопки просто не буде).
   - Шляхи до картинок — від кореня сайту (без "/" на початку).
   - Якщо картинки ще немає, сайт сам намалює плитку з літерами гри.
   ===================================================================== */
window.GAMES = [
  {
    id: "outscape",
    page: "outscape/",
    title: "Outscape",
    platforms: "iOS · Android",
    tagline: "Online traffic racer. Cockpit view, deep tuning, photo mode.",
    description: [
      "Weave through heavy traffic on endless highways, chase near-misses for cash and race friends in private rooms of up to 10 players — or go offline and just drive, no timers, no limits.",
      "Every car handles its own way, and the road keeps changing — day, night and rain. Daily tasks, personal records and global leaderboards give you a reason for one more run."
    ],
    colors: { accent: "#8b7bff", accent2: "#39f0ff", bg: "#0a0a18" },
    icon: "assets/games/outscape/icon.png",     // квадрат 512×512 або 1024×1024
    cover: "assets/games/outscape/shot-1.webp", // ледь видимий фон сторінки (необов'язково)
    // Скріншоти показуються стрічкою під усіма посиланнями. Порядок = порядок тут.
    screenshots: [
      "assets/games/outscape/shot-1.webp",
      "assets/games/outscape/shot-2.webp",
      "assets/games/outscape/shot-3.webp",
      "assets/games/outscape/shot-4.webp",
      "assets/games/outscape/shot-5.webp",
      "assets/games/outscape/shot-6.webp",
      "assets/games/outscape/shot-7.webp"
    ],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.company23.outscape",   // https://play.google.com/store/apps/details?id=...
      appStore: "https://apps.apple.com/app/outscape-car-simulator/id6764816410",     // https://apps.apple.com/app/...
      telegram: "https://t.me/outscape",     // https://t.me/...
      tiktok: "https://www.tiktok.com/@outscape.23?_r=1&_t=ZS-96wCC42JVV1"        // https://www.tiktok.com/@...
    }
  },
  {
    id: "papa-pizza",
    page: "papa-pizza/",
    title: "Papa Pizza",
    platforms: "iOS · Android",
    tagline: "From an empty room to the coziest pizzeria in town.",
    description: [
      "Papa Pizza is a cozy pixel-art pizzeria sim. Start with one oven and your first customer, then grow the menu from a simple Margherita to house specials, hire cooks and waiters, and decorate every corner.",
      "No timers, no rush — once the place runs itself, sit back and watch the evening crowd roll in."
    ],
    colors: { accent: "#ff4f2e", accent2: "#ffc93c", bg: "#160b08" },
    icon: "assets/games/papa-pizza/icon.png",
    cover: "assets/games/papa-pizza/shot-2.webp",
    screenshots: [
      "assets/games/papa-pizza/shot-1.webp",
      "assets/games/papa-pizza/shot-2.webp",
      "assets/games/papa-pizza/shot-3.webp",
      "assets/games/papa-pizza/shot-4.webp"
    ],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.company23.PapaPizza",
      appStore: "https://apps.apple.com/app/papa-pizza-cooking-simulator/id6834752826",
      telegram: "",
      tiktok: ""
    }
  },
  {
    id: "blockazam",
    page: "blockazam/",
    title: "Blockazam",
    platforms: "Android",
    tagline: "Block puzzle with bombs, bolts and chain reactions.",
    description: [
      "Drag blocks onto the 8x8 board, fill rows and columns and set off bombs, bolts and stars. One special block can set off another, so a single move can clear half the board.",
      "Five styles, each with its own look and sounds, a global Top 100 and no timers. Just you, the board and your best score."
    ],
    colors: { accent: "#a06bff", accent2: "#ffe04a", bg: "#140a2e" },
    icon: "assets/games/blockazam/icon.png",
    cover: "assets/games/blockazam/cover.webp",
    shotsNatural: true, // скріншоти у власних пропорціях (для вертикальних ігор); без цього рядка обрізаються до 16:9
    screenshots: [
      "assets/games/blockazam/banner.webp",
      "assets/games/blockazam/shot-1.webp",
      "assets/games/blockazam/shot-2.webp",
      "assets/games/blockazam/shot-3.webp",
      "assets/games/blockazam/shot-4.webp",
      "assets/games/blockazam/shot-5.webp"
    ],
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.studio23percent.blockazam",
      appStore: "",
      telegram: "",
      tiktok: ""
    }
  },
  {
    id: "copzilla",
    page: "copzilla/",
    title: "Copzilla",
    platforms: "Android",
    tagline: "Endless police car chase. One finger, six wanted stars.",
    description: [
      "Drift away from the police, trick cop cars into crashing into each other and stay free as long as you can. Every star makes it worse: SUVs, interceptors, a helicopter, tanks and air strikes.",
      "Unlock eight cars, from a small hatchback to your own tank. The map is new in every chase, by day and by night, and the world Top 100 is waiting."
    ],
    colors: { accent: "#ff5a3c", accent2: "#ffd133", bg: "#241018" },
    icon: "assets/games/copzilla/icon.png",
    cover: "assets/games/copzilla/banner.png",
    shotsNatural: true,
    screenshots: [
      "assets/games/copzilla/banner.png",
      "assets/games/copzilla/shot-1.png",
      "assets/games/copzilla/shot-2.png",
      "assets/games/copzilla/shot-3.png",
      "assets/games/copzilla/shot-4.png",
      "assets/games/copzilla/shot-5.png",
      "assets/games/copzilla/shot-6.png"
    ],
    links: {
      googlePlay: "",  // після публікації: https://play.google.com/store/apps/details?id=com.studio23percent.copzilla
      appStore: "",
      telegram: "",
      tiktok: ""
    }
  }
];
