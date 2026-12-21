export interface ProjectCaseStudy {
  problem: string
  approach: string
  architecture: string
  builtWith: string[]
  challenges: { title: string; description: string }[]
  whatILearned: string
  honestMetrics: { label: string; value: string }[]
}

export interface ProjectInfo {
  name: string
  sub: string
  tagline: string
  desc: string
  tech: string[]
  category: string
  color: string
  accent: string
  status: 'BUILT' | 'BUILDING' | 'CONCEPT' | 'EXPERIMENTAL'
  id: string
  route: string
  image: string
  githubUrl?: string
  liveUrl?: string
  highlights: string[]
  stats?: { label: string; value: string }[]
  caseStudy: ProjectCaseStudy
}

export const PROJECTS_DATA: ProjectInfo[] = [
  {
    name: 'CONTROL CENTER',
    sub: 'LINUX KERNEL DRIVER & HARDWARE DAEMON',
    tagline: 'Hardware Control Center for Acer Aspire 7 A715-79G on Linux',
    desc: 'Patched tuxedo-drivers kernel module (clevo_acpi hwmon, 15s in-kernel fan watchdog), systemd root daemon, CLI, and GTK4/libadwaita GUI for RGB keyboard, dual-fan curves, performance profiles, and battery charge limits.',
    tech: ['C', 'Linux Kernel', 'hwmon', 'GTK4', 'systemd', 'Python'],
    category: 'SYSTEMS & KERNEL',
    color: '#ff0000',
    accent: '#ff2626',
    status: 'BUILT',
    id: 'control-center',
    route: '/projects/control-center',
    image: '/projects/vaani_preview.jpg',
    githubUrl: 'https://github.com/phani-kumar-01/control-center',
    highlights: [
      '15-second in-kernel dead-man’s-switch fan watchdog (_DSM 0x69 0x0F)',
      'Custom clevo_acpi hwmon exposing fan RPM, temp, and PWM telemetry',
      'Full stack from ACPI DSDT/SSDT recon down to GTK4 tray & CLI',
      'Verified on Ubuntu 26.04 (kernel 7.0.0) with emergency reset tooling',
    ],
    stats: [
      { label: 'Language', value: 'C / Kernel' },
      { label: 'Watchdog', value: '15s Failsafe' },
      { label: 'Interface', value: 'Daemon + GUI' },
    ],
    caseStudy: {
      problem: 'Linux had no native vendor utility for the Acer Aspire 7 A715-79G (Clevo/Insyde CLV0001 platform), leaving fan curves, performance profiles, RGB keyboard backlight, and battery charge thresholds inaccessible.',
      approach: 'Performed read-only ACPI DSDT/SSDT reconnaissance, patched tuxedo-drivers v4.25.2 with an A715-79G DMI match and clevo_acpi hwmon driver, added an in-kernel 15s fan watchdog, and layered a systemd root daemon, CLI, and GTK4/libadwaita dashboard on top.',
      architecture: 'GTK4 GUI / CLI → D-Bus / Polkit → Systemd Root Daemon (ccd.py) → /dev/tuxedo_io & sysfs (clevo_acpi hwmon) → Embedded Controller (EC)',
      builtWith: ['C', 'DKMS', 'ACPI / DSM', 'systemd', 'D-Bus / Polkit', 'Python', 'GTK4 / libadwaita', 'Shell'],
      challenges: [
        {
          title: 'Safe Manual Fan Control',
          description: 'A crashed userspace daemon could leave fans stuck low under load. Implemented a 15-second in-kernel dead-man’s-switch watchdog that automatically returns control to firmware auto mode, plus an emergency-reset script.',
        },
        {
          title: 'Undocumented EC Telemetry',
          description: 'Reverse-engineered fan RPM decoding from ACPI _DSM 0x0C (PK0C via 2156220 / be16) and mapped performance profiles through _DSM 0x79 subcmd 0x19.',
        },
      ],
      whatILearned: 'Building directly against ACPI tables and kernel hwmon drivers taught me hardware safety boundaries, fail-safe daemon design, and how Linux bridges firmware to userspace GUIs.',
      honestMetrics: [
        { label: 'Kernel Driver', value: 'Patched C Module' },
        { label: 'Safety', value: '15s EC Watchdog' },
        { label: 'Hardware', value: 'A715-79G Verified' },
      ],
    },
  },
  {
    name: 'LINUX MANAGER',
    sub: 'NATIVE SYSTEM & DEV CACHE MANAGER',
    tagline: 'Safety-First C++20 & Qt 6 Control Center for Ubuntu / Debian',
    desc: 'High-performance native desktop app unifying APT and Flatpak package management, security vs. general updates, systemd journal cleanup, developer cache purges, hardware telemetry, and persistent audit logs.',
    tech: ['C++20', 'Qt 6', 'QML', 'CMake', 'Polkit', 'APT / Flatpak'],
    category: 'DESKTOP & SYSTEMS',
    color: '#ff0000',
    accent: '#ff4040',
    status: 'BUILT',
    id: 'linux-manager',
    route: '/projects/linux-manager',
    image: '/assets/projects/beyond_uiux.jpg',
    githubUrl: 'https://github.com/phani-kumar-01/linux-manager',
    highlights: [
      'Allow-listed Polkit execution using absolute binary paths only',
      'Symlink-safe directory deletion protecting /etc, /usr, and /var subtrees',
      'Dedicated developer cache scanner for npm, yarn, pnpm, and node_modules',
      'Persistent audit log tracking reclaimed space in ~/.local/share/linux-manager',
    ],
    stats: [
      { label: 'Language', value: 'C++20' },
      { label: 'UI Framework', value: 'Qt 6 / QML' },
      { label: 'Security', value: 'Polkit Allow-List' },
    ],
    caseStudy: {
      problem: 'Routine Ubuntu/Debian maintenance—APT/Flatpak updates, journal vacuuming, leftover configs, and runaway dev caches—is fragmented across CLI commands, while many cleaner GUIs run overly broad root commands.',
      approach: 'Engineered a native C++20 and Qt 6/QML desktop app with a strict Polkit allow-list wrapper, absolute binary paths, subtree safety boundaries, and real-time thermal, CPU, RAM, and disk telemetry.',
      architecture: 'Qt 6 / QML UI → C++20 Service Layer → Safe Path Validator → Polkit Helper (allow-listed binaries) → APT / Flatpak / systemd',
      builtWith: ['C++20', 'Qt 6', 'QML', 'CMake', 'Polkit', 'APT', 'Flatpak', 'Shell'],
      challenges: [
        {
          title: 'Privilege Escalation Safety',
          description: 'Prevented shell injection and arbitrary deletion by avoiding shell strings entirely, enforcing absolute paths (/usr/bin/apt-get, /usr/bin/journalctl, /usr/bin/pkexec), and blocking symlink traversal.',
        },
        {
          title: 'Fast Cache Scanning',
          description: 'Scanning large project trees for node_modules and caches without stalling the UI required asynchronous worker dispatch cleanly bound back to QML models.',
        },
      ],
      whatILearned: 'Designing desktop tools that touch privileged system paths requires defensive defaults—allow-lists, symlink checks, and audit logs turn a utility into trustworthy software.',
      honestMetrics: [
        { label: 'Build System', value: 'CMake + Qt 6' },
        { label: 'Target', value: 'Ubuntu / Debian' },
        { label: 'Logging', value: 'Local Audit Trail' },
      ],
    },
  },
  {
    name: 'MOCKTEST PORTAL',
    sub: 'NPTEL EXAM PLATFORM',
    tagline: 'Full-Stack Exam Engine Built for 300 Concurrent Students',
    desc: 'Monorepo exam platform built for zero-cost college LAN or cloud deployment. Features server-authoritative shuffling, offline localStorage retry queues, live admin monitoring, automated NPTEL scoring, and PDF/Excel reporting.',
    tech: ['TypeScript', 'React 18', 'Fastify', 'PostgreSQL 16', 'Drizzle', 'Docker'],
    category: 'FULL-STACK & SCALE',
    color: '#ff0000',
    accent: '#ff3333',
    status: 'BUILT',
    id: 'mocktest',
    route: '/projects/mocktest',
    image: '/projects/ai_exam_preview.jpg',
    githubUrl: 'https://github.com/phani-kumar-01/mocktest',
    highlights: [
      'Architected for 300 concurrent students via 2 stateless Fastify API replicas',
      'Strips answer keys & topics from every student API response',
      'Optimistic UI with offline localStorage retry queue for unstable lab Wi-Fi',
      'Automated NPTEL composite scoring (25% assignment + 75% scaled exam)',
    ],
    stats: [
      { label: 'Concurrency', value: '300 Students' },
      { label: 'Database', value: 'PostgreSQL 16' },
      { label: 'Deploy', value: 'Docker Compose' },
    ],
    caseStudy: {
      problem: 'Running timed NPTEL-style mock exams on campus Wi-Fi breaks down when spreadsheets are used manually or when third-party tools fail on dropped connections and single-session integrity.',
      approach: 'Built a pnpm TypeScript monorepo with React 18, Fastify, PostgreSQL 16 (Drizzle ORM), a background worker, and Nginx reverse proxy—with seeded per-student shuffling, live admin controls (+5m/+10m extensions), and automated Excel/PDF scorecard generation.',
      architecture: 'React 18 (Nginx) → 2x Fastify API Replicas → PostgreSQL 16 (200 pool) + Background Worker (Auto-Submit & Mail/PDF)',
      builtWith: ['TypeScript', 'React 18', 'Vite', 'Fastify', 'PostgreSQL 16', 'Drizzle ORM', 'Docker Compose', 'Nginx', 'Vitest', 'Playwright', 'k6'],
      challenges: [
        {
          title: 'Lab Wi-Fi Drops Mid-Exam',
          description: 'Added optimistic state updates backed by an offline localStorage retry queue so student answers persist and sync reliably once connectivity returns.',
        },
        {
          title: 'Live Time Extension & Fairness',
          description: 'Implemented FIXED_END and FULL_DURATION join policies alongside server-authoritative deadlines and single-active-session roll-number enforcement.',
        },
      ],
      whatILearned: 'Designing for 300 concurrent users shifts focus from "does it work locally" to stateless replication, database tuning, strict response shaping, and graceful offline recovery.',
      honestMetrics: [
        { label: 'Replicas', value: '2x Fastify + Worker' },
        { label: 'Exports', value: 'ExcelJS & PDFKit' },
        { label: 'Testing', value: 'Vitest / k6 / PW' },
      ],
    },
  },
  {
    name: 'COMPLAINT MANAGEMENT',
    sub: 'ENTERPRISE TICKET DISPATCH',
    tagline: '3-Tier Java Web App for Campus Issue Tracking',
    desc: 'Full-stack Java grievance portal built with JSP, Servlets, JDBC, MySQL, and Maven—deployed on Apache Tomcat 9 with role-based access for Admin and Department Staff (electricity, internet, hostel).',
    tech: ['Java', 'JSP', 'Servlets', 'JDBC', 'MySQL', 'Tomcat 9', 'Maven'],
    category: 'ENTERPRISE JAVA WEB',
    color: '#ff0000',
    accent: '#ff4d4d',
    status: 'BUILT',
    id: 'complaint-system',
    route: '/projects/complaint-system',
    image: '/projects/complaint_system_preview.jpg',
    githubUrl: 'https://github.com/phani-kumar-01/ComplaintManagementSystem',
    highlights: [
      'Clean MVC separation packaged via Maven WAR for Apache Tomcat 9',
      'Role-based access control across Admin, Department Staff, and Students',
      'Configurable DB credentials via env vars or JVM system properties',
      'Automatic seed provisioning for default departments and staff accounts',
    ],
    stats: [
      { label: 'Architecture', value: '3-Tier MVC' },
      { label: 'Server', value: 'Tomcat 9' },
      { label: 'Build', value: 'Maven WAR' },
    ],
    caseStudy: {
      problem: 'Campus maintenance complaints across hostels, electricity, and internet were handled informally, leaving no status visibility or accountability between students and department staff.',
      approach: 'Built a 3-tier Java web application using JSP views, Servlet controllers, JDBC DAO persistence, and MySQL—with environment-driven database configuration and automatic department seeding.',
      architecture: 'Browser UI (JSP / Bootstrap 5) → Java Servlets → JDBC DAO Layer → MySQL Database (Tomcat 9)',
      builtWith: ['Java', 'JSP', 'Servlets', 'JDBC', 'MySQL', 'Maven', 'Apache Tomcat 9', 'Bootstrap 5'],
      challenges: [
        {
          title: 'Zero-Friction Local Deployment',
          description: 'Hardcoded credentials broke across student machines. Added CMS_DB_URL / CMS_DB_USER / CMS_DB_PASSWORD environment variable and JVM property overrides plus automatic account seeding.',
        },
        {
          title: 'Role Isolation',
          description: 'Enforced server-side session checks so department staff only manage tickets routed to their domain while admins oversee the full queue.',
        },
      ],
      whatILearned: 'Building directly with Servlets, JSP, and raw JDBC gave me clear visibility into HTTP lifecycles, SQL parameterization, and servlet container deployment before layering higher-level frameworks.',
      honestMetrics: [
        { label: 'Packaging', value: 'Maven WAR' },
        { label: 'Database', value: 'MySQL Relational' },
        { label: 'Forks', value: '1 Public Fork' },
      ],
    },
  },
  {
    name: 'RETROBOX',
    sub: 'BROWSER NES EMULATOR',
    tagline: 'Retro Game Console Powered by Angular & JSNES',
    desc: 'A browser-based retro gaming console built with Angular 22, TypeScript, and jsnes—bringing classic NES emulation into a clean modular web app with reactive state and Vitest specs.',
    tech: ['TypeScript', 'Angular 22', 'JSNES', 'RxJS', 'Vitest'],
    category: 'FRONTEND & EMULATION',
    color: '#ff0000',
    accent: '#ff2626',
    status: 'BUILT',
    id: 'retrobox',
    route: '/projects/retrobox',
    image: '/assets/projects/beyond_video.jpg',
    githubUrl: 'https://github.com/phani-kumar-01/RetroBox',
    highlights: [
      'Real-time NES emulation running client-side via JSNES inside Angular 22',
      'Clean core / features / shared modular Angular architecture',
      'Reactive input and session handling powered by RxJS streams',
      'Automated component unit tests configured with Vitest & jsdom',
    ],
    stats: [
      { label: 'Framework', value: 'Angular 22' },
      { label: 'Engine', value: 'JSNES Core' },
      { label: 'Runtime', value: '100% Browser' },
    ],
    caseStudy: {
      problem: 'Playing classic retro titles usually requires platform-specific native emulators and messy local configuration rather than opening a clean, fast interface straight in the browser.',
      approach: 'Structured a modular Angular 22 workspace (core, features, shared) wrapping the jsnes emulator library with RxJS-driven state and responsive canvas controls.',
      architecture: 'ROM Input → JSNES Emulator Core (Canvas Frame Buffer) → Angular Feature Components → Keyboard / Control Binding (RxJS)',
      builtWith: ['TypeScript', 'Angular 22', 'JSNES', 'RxJS', 'Lucide Angular', 'Vitest', 'Prettier'],
      challenges: [
        {
          title: 'Smooth Frame Loop Integration',
          description: 'Coordinating emulator frame ticks cleanly alongside Angular change detection so rendering stays responsive without unnecessary digest overhead.',
        },
        {
          title: 'Modular Architecture',
          description: 'Separated emulator core logic from UI feature routes and shared controls to keep the codebase maintainable and testable with Vitest.',
        },
      ],
      whatILearned: 'Integrating low-level emulation libraries into a modern SPA sharpens your understanding of frame loops, client-side binary handling, and strict architectural separation.',
      honestMetrics: [
        { label: 'Execution', value: '100% Client-Side' },
        { label: 'Architecture', value: 'Core / Features' },
        { label: 'Tests', value: 'Vitest + jsdom' },
      ],
    },
  },
]
