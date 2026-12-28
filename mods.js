/**
 * XV Mods — Editable App Mod Catalog
 * -----------------------------------
 * To add or update an app mod, edit entries in MODS_DATA below.
 * Replace downloadUrl / mirror links with your own authorized build URLs.
 */

const MODS_DATA = [
  {
    id: "pixeltune-studio",
    name: "PixelTune Studio",
    tagline: "Hi-res audio player with AMOLED dark skin & parametric EQ",
    category: "Media & Audio",
    version: "v4.8.2",
    size: "28.4 MB",
    platform: "Android 9+",
    packageId: "com.xvmods.pixeltune",
    updated: "2026-12-27",
    downloads: 18420,
    rating: 4.9,
    featured: true,
    verified: true,
    gradient: "linear-gradient(135deg, #00E5FF 0%, #3A7BFF 100%)",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="#061018" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
    tags: ["AMOLED", "Audio", "No Ads", "EQ"],
    features: [
      "10-band parametric equalizer unlocked",
      "True black AMOLED custom theme pack",
      "Gapless FLAC & WAV playback support",
      "Minimal distraction-free player layout",
      "Sleep timer with gentle audio fade-out",
      "Custom gesture seek & volume controls"
    ],
    changelog: [
      { version: "v4.8.2", date: "2026-12-27", note: "Added bass-boost preset switcher and improved Bluetooth codec stability." },
      { version: "v4.8.0", date: "2026-12-14", note: "Redesigned Now Playing screen with blurred album canvas." }
    ],
    sha256: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    downloadUrl: "#demo-download",
    mirrors: [
      { name: "XV Fast Mirror (Asia)", speed: "High Speed", url: "#demo-mirror-1" },
      { name: "Cloud Mirror (Global)", speed: "Backup CDN", url: "#demo-mirror-2" }
    ]
  },
  {
    id: "lenscraft-pro",
    name: "LensCraft Camera",
    tagline: "Pro photo editor & RAW camera filters with clean export",
    category: "Photo & Video",
    version: "v6.2.1",
    size: "46.8 MB",
    platform: "Android 10+",
    packageId: "com.xvmods.lenscraft",
    updated: "2026-12-26",
    downloads: 15290,
    rating: 4.8,
    featured: true,
    verified: true,
    gradient: "linear-gradient(135deg, #FF7A59 0%, #FFB547 100%)",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="#180D06" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`,
    tags: ["Photo", "No Watermark", "LUTs"],
    features: [
      "45+ cinema color grading LUT packs",
      "Clean full-resolution export pipeline",
      "Manual shutter, ISO & focus peaking",
      "Batch resize & EXIF metadata cleaner",
      "Faster portrait bokeh processing"
    ],
    changelog: [
      { version: "v6.2.1", date: "2026-12-26", note: "Added 6 night-street film presets and fixed RAW preview tint." },
      { version: "v6.1.5", date: "2026-12-09", note: "Reduced export memory usage on mid-range devices." }
    ],
    sha256: "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
    downloadUrl: "#demo-download",
    mirrors: [
      { name: "XV Fast Mirror (Asia)", speed: "High Speed", url: "#demo-mirror-1" },
      { name: "Cloud Mirror (Global)", speed: "Backup CDN", url: "#demo-mirror-2" }
    ]
  },
  {
    id: "novalauncher-x",
    name: "NovaGrid Launcher",
    tagline: "Ultra-light home launcher with fluid icon packs & gestures",
    category: "Customization",
    version: "v3.5.0",
    size: "12.1 MB",
    platform: "Android 8.1+",
    packageId: "com.xvmods.novagrid",
    updated: "2026-12-25",
    downloads: 12840,
    rating: 4.9,
    featured: true,
    verified: true,
    gradient: "linear-gradient(135deg, #7C5CFF 0%, #C06BFF 100%)",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
    tags: ["AMOLED", "UI Tweaks", "No Ads"],
    features: [
      "Zero background bloat (~18 MB RAM idle)",
      "Custom swipe, pinch & double-tap gestures",
      "Adaptive glass folders & icon reshaping",
      "Built-in layout backup & restore",
      "120 Hz smooth drawer scroll animations"
    ],
    changelog: [
      { version: "v3.5.0", date: "2026-12-25", note: "Added frosted dock blur slider and widget stack snapping." }
    ],
    sha256: "2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae",
    downloadUrl: "#demo-download",
    mirrors: [
      { name: "XV Fast Mirror (Asia)", speed: "High Speed", url: "#demo-mirror-1" },
      { name: "Cloud Mirror (Global)", speed: "Backup CDN", url: "#demo-mirror-2" }
    ]
  },
  {
    id: "clipflow-editor",
    name: "ClipFlow Video",
    tagline: "Fast mobile timeline editor with smooth transitions & captions",
    category: "Photo & Video",
    version: "v2.9.4",
    size: "54.2 MB",
    platform: "Android 10+",
    packageId: "com.xvmods.clipflow",
    updated: "2026-12-23",
    downloads: 14110,
    rating: 4.7,
    featured: false,
    verified: true,
    gradient: "linear-gradient(135deg, #22D3A6 0%, #00B4D8 100%)",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="#061614" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m10 9 5 3-5 3V9Z"/></svg>`,
    tags: ["Photo", "No Watermark", "60fps"],
    features: [
      "1080p & 4K 60fps export preset support",
      "Keyframe curve editor for smooth motion",
      "Auto beat-marker snapping for music clips",
      "Clean preview mode with zero popups"
    ],
    changelog: [
      { version: "v2.9.4", date: "2026-12-23", note: "Improved hardware encoding speed by ~22% on Snapdragon chips." }
    ],
    sha256: "4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a",
    downloadUrl: "#demo-download",
    mirrors: [
      { name: "XV Fast Mirror (Asia)", speed: "High Speed", url: "#demo-mirror-1" },
      { name: "Cloud Mirror (Global)", speed: "Backup CDN", url: "#demo-mirror-2" }
    ]
  },
  {
    id: "vaultfiles-plus",
    name: "VaultFiles Manager",
    tagline: "Dual-pane file explorer with archive tools & LAN sharing",
    category: "Utilities",
    version: "v5.1.8",
    size: "14.6 MB",
    platform: "Android 8+",
    packageId: "com.xvmods.vaultfiles",
    updated: "2026-12-22",
    downloads: 11350,
    rating: 4.8,
    featured: false,
    verified: true,
    gradient: "linear-gradient(135deg, #3B82F6 0%, #6366F1 100%)",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>`,
    tags: ["Tools", "No Ads", "AMOLED"],
    features: [
      "Dual-pane drag & drop file management",
      "ZIP, RAR & 7Z archive extractor built in",
      "Wi-Fi direct browser transfer tool",
      "Clean storage analyzer & duplicate finder"
    ],
    changelog: [
      { version: "v5.1.8", date: "2026-12-22", note: "Added instant SHA-256 hash viewer inside file properties." }
    ],
    sha256: "ef2d127de37b942baad06145e54b0c619a1f22327b2ebbcfbec78f5564afe39d",
    downloadUrl: "#demo-download",
    mirrors: [
      { name: "XV Fast Mirror (Asia)", speed: "High Speed", url: "#demo-mirror-1" },
      { name: "Cloud Mirror (Global)", speed: "Backup CDN", url: "#demo-mirror-2" }
    ]
  },
  {
    id: "noteflow-md",
    name: "NoteFlow Markdown",
    tagline: "Offline-first notes & task board with encrypted local sync",
    category: "Productivity",
    version: "v2.4.0",
    size: "16.3 MB",
    platform: "Android 9+",
    packageId: "com.xvmods.noteflow",
    updated: "2026-12-20",
    downloads: 8640,
    rating: 4.8,
    featured: false,
    verified: true,
    gradient: "linear-gradient(135deg, #10B981 0%, #34D399 100%)",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="#052017" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
    tags: ["Tools", "AMOLED", "Offline"],
    features: [
      "Clean Markdown editor with live preview",
      "Folders, tags & instant full-text search",
      "Biometric note lock for private drafts",
      "Export directly to PDF or plain text"
    ],
    changelog: [
      { version: "v2.4.0", date: "2026-12-20", note: "Introduced checklist progress bars and compact widget theme." }
    ],
    sha256: "e7f6c011776e8db7cd330b54174fd76f7d0216b612387a5ffcfb81e6f0919683",
    downloadUrl: "#demo-download",
    mirrors: [
      { name: "XV Fast Mirror (Asia)", speed: "High Speed", url: "#demo-mirror-1" }
    ]
  },
  {
    id: "soundboost-eq",
    name: "SoundBoost EQ",
    tagline: "System-wide audio tuner, spatial profile & headphone presets",
    category: "Media & Audio",
    version: "v1.9.6",
    size: "9.8 MB",
    platform: "Android 9+",
    packageId: "com.xvmods.soundboost",
    updated: "2026-12-19",
    downloads: 9720,
    rating: 4.6,
    featured: false,
    verified: true,
    gradient: "linear-gradient(135deg, #EC4899 0%, #8B5CF6 100%)",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 10v3"/><path d="M6 6v11"/><path d="M10 3v18"/><path d="M14 8v7"/><path d="M18 5v13"/><path d="M22 10v3"/></svg>`,
    tags: ["Audio", "No Ads", "Tools"],
    features: [
      "Per-device Bluetooth EQ auto-switching",
      "Clean 15-band graphic equalizer",
      "Safe volume limiter & loudness enhancer",
      "Low battery background service"
    ],
    changelog: [
      { version: "v1.9.6", date: "2026-12-19", note: "Added 20 new TWS earbud tuning curves." }
    ],
    sha256: "7902699be42c8a8e46fbbb4501726517e86b22c56a189f7625a6da49081b2451",
    downloadUrl: "#demo-download",
    mirrors: [
      { name: "XV Fast Mirror (Asia)", speed: "High Speed", url: "#demo-mirror-1" }
    ]
  },
  {
    id: "wallvault-4k",
    name: "WallVault 4K",
    tagline: "Minimal AMOLED wallpaper showcase with auto-changer",
    category: "Customization",
    version: "v2.2.3",
    size: "18.5 MB",
    platform: "Android 8.1+",
    packageId: "com.xvmods.wallvault",
    updated: "2026-12-18",
    downloads: 10540,
    rating: 4.8,
    featured: false,
    verified: true,
    gradient: "linear-gradient(135deg, #06B6D4 0%, #22D3EE 100%)",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="#06141A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>`,
    tags: ["AMOLED", "UI Tweaks", "No Ads"],
    features: [
      "Color-matched curated dark wallpaper packs",
      "Daily scheduled home & lock screen swap",
      "Instant crop preview for tall displays",
      "Zero annoying interstitial banners"
    ],
    changelog: [
      { version: "v2.2.3", date: "2026-12-18", note: "Added abstract gradient generator for instant custom walls." }
    ],
    sha256: "2c624232cdd221771294dfbb310aca000a0df6ac8b66b696d90ef06fdefb64a3",
    downloadUrl: "#demo-download",
    mirrors: [
      { name: "XV Fast Mirror (Asia)", speed: "High Speed", url: "#demo-mirror-1" }
    ]
  },
  {
    id: "turbodrift-lite",
    name: "TurboDrift Mod",
    tagline: "Arcade drift racer with unlocked camera presets & 120fps",
    category: "Games",
    version: "v1.4.2",
    size: "148.0 MB",
    platform: "Android 10+",
    packageId: "com.xvmods.turbodrift",
    updated: "2026-12-17",
    downloads: 16890,
    rating: 4.7,
    featured: false,
    verified: true,
    gradient: "linear-gradient(135deg, #F43F5E 0%, #FB7185 100%)",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5Z"/></svg>`,
    tags: ["120fps", "Games", "Offline"],
    features: [
      "Unlocked 90/120fps high-refresh toggle",
      "Enhanced chase & hood camera FOV sliders",
      "Gamepad & Bluetooth controller mapping",
      "Offline time-attack tracks pack included"
    ],
    changelog: [
      { version: "v1.4.2", date: "2026-12-17", note: "Tuned tire smoke particles for smoother frame pacing." }
    ],
    sha256: "19581e27de7ced00ff1ce50b2047e7a567c76b1cbaebabe5ef03f7c3017bb5b7",
    downloadUrl: "#demo-download",
    mirrors: [
      { name: "XV Fast Mirror (Asia)", speed: "High Speed", url: "#demo-mirror-1" },
      { name: "Cloud Mirror (Global)", speed: "Backup CDN", url: "#demo-mirror-2" }
    ]
  },
  {
    id: "focusclock-os",
    name: "FocusClock Desk",
    tagline: "Standby flip clock, Pomodoro timer & OLED burn-in guard",
    category: "Productivity",
    version: "v1.7.1",
    size: "8.4 MB",
    platform: "Android 8+",
    packageId: "com.xvmods.focusclock",
    updated: "2026-12-15",
    downloads: 6430,
    rating: 4.9,
    featured: false,
    verified: true,
    gradient: "linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="#1E1403" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    tags: ["AMOLED", "No Ads", "Tools"],
    features: [
      "Full-screen landscape standby desk mode",
      "Pixel-shift protection for OLED screens",
      "Custom ambient rain & white-noise tracks",
      "Pomodoro session stats & streak tracker"
    ],
    changelog: [
      { version: "v1.7.1", date: "2026-12-15", note: "Added retro dot-matrix clock font pack." }
    ],
    sha256: "4a44dc15364204a80fe80e9039455cc1608281820fe2b24f1e5233ade6af1dd5",
    downloadUrl: "#demo-download",
    mirrors: [
      { name: "XV Fast Mirror (Asia)", speed: "High Speed", url: "#demo-mirror-1" }
    ]
  },
  {
    id: "netpulse-tools",
    name: "NetPulse Diagnostics",
    tagline: "Real-time speed meter, ping monitor & Wi-Fi analyzer",
    category: "Utilities",
    version: "v3.0.5",
    size: "11.2 MB",
    platform: "Android 9+",
    packageId: "com.xvmods.netpulse",
    updated: "2026-12-12",
    downloads: 7820,
    rating: 4.7,
    featured: false,
    verified: true,
    gradient: "linear-gradient(135deg, #14B8A6 0%, #0EA5E9 100%)",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="#06171A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`,
    tags: ["Tools", "No Ads", "UI Tweaks"],
    features: [
      "Floating status-bar speed indicator",
      "DNS latency benchmark & channel graph",
      "Exportable CSV ping history logs",
      "Minimal clean material dark interface"
    ],
    changelog: [
      { version: "v3.0.5", date: "2026-12-12", note: "Added 6 GHz Wi-Fi band channel visualization." }
    ],
    sha256: "4fc82b26aecb47d2868c4efbe3581732a3e7cbcc6c2efb32062c08170a05eeb8",
    downloadUrl: "#demo-download",
    mirrors: [
      { name: "XV Fast Mirror (Asia)", speed: "High Speed", url: "#demo-mirror-1" }
    ]
  },
  {
    id: "retrobox-arcade",
    name: "RetroBox Shaders",
    tagline: "Classic homebrew emulator shell with CRT scanline shaders",
    category: "Games",
    version: "v2.1.0",
    size: "36.5 MB",
    platform: "Android 9+",
    packageId: "com.xvmods.retrobox",
    updated: "2026-12-10",
    downloads: 11090,
    rating: 4.8,
    featured: false,
    verified: true,
    gradient: "linear-gradient(135deg, #8B5CF6 0%, #3B82F6 100%)",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 15h0M11 15h0M15 11l2 2-2 2"/></svg>`,
    tags: ["Games", "UI Tweaks", "Offline"],
    features: [
      "Custom CRT & LCD pixel grid shaders",
      "Instant save states & rewind support",
      "Customizable touch overlay opacity",
      "Fast homebrew ROM library scanner"
    ],
    changelog: [
      { version: "v2.1.0", date: "2026-12-10", note: "Added automatic cover art caching and smoother fast-forward." }
    ],
    sha256: "6b51d431df5d7f141cbececcf79edf3dd861c3b4069f0b11661a3eefacbba918",
    downloadUrl: "#demo-download",
    mirrors: [
      { name: "XV Fast Mirror (Asia)", speed: "High Speed", url: "#demo-mirror-1" }
    ]
  }
];
