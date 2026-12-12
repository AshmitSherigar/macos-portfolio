const navLinks = [
  {
    id: 1,
    name: 'Projects',
    type: 'finder',
  },
  {
    id: 3,
    name: 'Contact',
    type: 'contact',
  },
  {
    id: 4,
    name: 'Resume',
    type: 'resume',
  },
];

const navIcons = [
  {
    id: 1,
    img: '/icons/wifi.svg',
  },
  {
    id: 2,
    img: '/icons/search.svg',
  },
  {
    id: 3,
    img: '/icons/user.svg',
  },
  {
    id: 4,
    img: '/icons/mode.svg',
  },
];

const dockApps = [
  {
    id: 'finder',
    name: 'Portfolio', // was "Finder"
    icon: 'finder.png',
    canOpen: true,
  },
  {
    id: 'safari',
    name: 'Safari',
    icon: 'safari.png',
    canOpen: true,
  },
  {
    id: 'photos',
    name: 'Gallery', // was "Photos"
    icon: 'photos.png',
    canOpen: true,
  },
  {
    id: 'camera',
    name: 'Camera', // was "Camera"
    icon: 'camera.png',
    canOpen: true,
  },
  {
    id: 'contact',
    name: 'Contact', // or "Get in touch"
    icon: 'contact.png',
    canOpen: true,
  },
  {
    id: 'terminal',
    name: 'Skills', // was "Terminal"
    icon: 'terminal.png',
    canOpen: true,
  },
  {
    id: 'trash',
    name: 'Archive', // was "Trash"
    icon: 'trash.png',
    canOpen: true,
  },
];

const techStack = [
  {
    category: 'Frontend',
    items: ['React.js', 'Next.js', 'TypeScript'],
  },
  // {
  //   category: 'Mobile',
  //   items: ['React Native', 'Expo'],
  // },
  {
    category: 'Styling',
    items: ['TailwindCSS', 'CSS'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express', 'SpringBoot'],
  },
  {
    category: 'Database',
    items: ['MongoDB', 'PostgreSQL', 'MySQL'],
  },
  {
    category: 'Dev Tools',
    items: ['Git', 'GitHub', 'Docker'],
  },
];

const socials = [
  {
    id: 1,
    text: 'Github',
    icon: '/icons/github.svg',
    bg: '#24292e',
    link: 'https://github.com/AshmitSherigar',
  },
  // {
  //   id: 2,
  //   text: 'Platform',
  //   icon: '/icons/atom.svg',
  //   bg: '#4bcb63',
  //   link: 'https://jsmastery.com/',
  // },
  {
    id: 3,
    text: 'Twitter/X',
    icon: '/icons/twitter.svg',
    bg: '#ff866b',
    link: 'https://x.com/AshmitSherigar',
  },
  {
    id: 4,
    text: 'LinkedIn',
    icon: '/icons/linkedin.svg',
    bg: '#05b6f6',
    link: 'https://www.linkedin.com/in/ashmitsherigar/',
  },
];

const photosLinks = [
  {
    id: 1,
    icon: '/icons/gicon1.svg',
    title: 'Library',
  },
  {
    id: 2,
    icon: '/icons/gicon2.svg',
    title: 'Memories',
  },
  {
    id: 3,
    icon: '/icons/file.svg',
    title: 'Places',
  },
  {
    id: 4,
    icon: '/icons/gicon4.svg',
    title: 'People',
  },
  {
    id: 5,
    icon: '/icons/gicon5.svg',
    title: 'Favorites',
  },
];

const gallery = [
  {
    id: 1,
    img: '/images/gal1.jpeg',
  },
  {
    id: 2,
    img: '/images/gal2.jpg',
  },
  {
    id: 3,
    img: '/images/gal3.jpeg',
  },
  {
    id: 4,
    img: '/images/gal2.jpg',
  },
];

export {
  navLinks,
  navIcons,
  dockApps,
  // blogPosts,
  techStack,
  socials,
  photosLinks,
  gallery,
};

const WORK_LOCATION = {
  id: 1,
  type: 'work',
  name: 'Work',
  icon: '/icons/work.svg',
  kind: 'folder',
  children: [
    // ▶ Project 1
    {
      id: 5,
      name: 'ATLAS — The Titan Who Carried the Heavens',
      summary: 'A scroll-driven 3D story about the Greek Titan Atlas.',
      icon: '/images/folder.png',
      kind: 'folder',
      position: 'top-10 left-5',
      windowPosition: 'top-[4vh] left-50',
      children: [
        {
          id: 1,
          name: 'Atlas Project.txt',
          icon: '/images/txt.png',
          kind: 'file',
          fileType: 'txt',
          position: 'top-5 left-10',
          description: [
            'ATLAS is an interactive 3D story about the Greek Titan condemned to carry the heavens.',
            'I built a series of scenes that unfold as the visitor scrolls.',
            'Three.js renders the GLTF models and HDR environments. GSAP and ScrollTrigger coordinate transitions and typography with the scroll position.',
            'The lighting also responds to pointer movement.',
          ],
        },
        {
          id: 2,
          name: 'rtj4d.com',
          icon: '/images/safari.png',
          kind: 'file',
          fileType: 'url',
          href: 'https://ashmitsherigar.github.io/rtj4d/',
          position: 'top-10 right-20',
        },
        {
          id: 4,
          name: 'atlas.png',
          icon: '/images/image.png',
          kind: 'file',
          fileType: 'img',
          position: 'top-52 right-80',
          imageUrl: '/images/project-1.png',
        },
        {
          id: 5,
          name: 'Tech Stack.txt',
          icon: '/images/plain.png',
          kind: 'file',
          fileType: 'txt',
          position: 'top-60 right-20',
          description: [
            'Three.js — 3D rendering and scene management',
            'GSAP — Animation engine',
            'GSAP ScrollTrigger — Scroll-based animation',
            'GLTFLoader — 3D model loading',
            'RGBELoader — HDR environment loading',
            'Vite — Development and build tooling',
            'HTML, CSS and JavaScript — Structure, styling and interaction',
          ],
        },
      ],
    },

    // ▶ Project 2
    {
      id: 6,
      name: 'Notakto — Reverse Tic-Tac-Toe',
      summary: 'An open-source take on reverse tic-tac-toe with AI and multiplayer.',
      icon: '/images/folder.png',
      kind: 'folder',
      position: 'top-52 right-80',
      windowPosition: 'top-[40vh] left-17',
      children: [
        {
          id: 1,
          name: 'Notakto Project.txt',
          icon: '/images/txt.png',
          kind: 'file',
          fileType: 'txt',
          position: 'top-5 right-10',
          description: [
            'In Notakto, completing a row, column, or diagonal closes that board. The player who closes the last board loses.',
            'Matches can use one to five boards.',
            'The site offers local multiplayer and five computer difficulty levels, with an 8-bit visual style.',
            'As an open-source maintainer, I build features, fix bugs, refactor code, and review pull requests.',
            'The application is built with Next.js and TypeScript, using Zustand for state management and Firebase for authentication and persistent game data.',
          ],
        },
        {
          id: 2,
          name: 'notakto.com',
          icon: '/images/safari.png',
          kind: 'file',
          fileType: 'url',
          href: 'https://github.com/notakto/notakto-website',
          position: 'top-20 left-20',
        },
        {
          id: 4,
          name: 'notakto.png',
          icon: '/images/image.png',
          kind: 'file',
          fileType: 'img',
          position: 'top-52 left-80',
          imageUrl: '/images/project-2.png',
        },
        {
          id: 5,
          name: 'Tech Stack.txt',
          icon: '/images/plain.png',
          kind: 'file',
          fileType: 'txt',
          position: 'top-60 left-5',
          description: [
            'Next.js — React framework for the web application',
            'TypeScript — Type-safe application development',
            'Zustand — Client-side state management',
            'Firebase Authentication — Google authentication',
            'Cloud Firestore — Persistent user data, coins and XP',
            'Socket.IO — Real-time multiplayer communication',
            'Vitest — Automated testing',
            'Docker — Containerized development and deployment',
          ],
        },
      ],
    }
    ,

    // ▶ Project 3

    {
      id: 7,
      name: 'Solono — Social Dining Platform',
      summary: 'Find people to share a meal with.',
      role: 'Freelance Developer · July 2026–Present',
      featured: true,
      thumbnailStyle: 'solono-mark',
      previewStack: ['Flutter', 'Firebase', 'GitHub Actions'],
      icon: '/images/folder.png',
      kind: 'folder',
      position: 'top-32 left-72',
      windowPosition: 'top-[12vh] left-10',
      children: [
        {
          id: 1,
          name: 'Solono Project.txt',
          icon: '/images/txt.png',
          kind: 'file',
          fileType: 'txt',
          position: 'top-5 left-10',
          description: [
            'Solono helps people find someone to share a meal with.',
            'As a freelance developer, I contributed to the company website, LinkedIn verification for the Flutter app, application security, and Android and iOS release automation.',
            'The company website explains how Solono works and houses its blog, documentation, FAQs, legal resources, and contact form.',
            'The site uses React and TypeScript, with GSAP for animation and React Router for navigation.',
          ],
        },
        {
          id: 2,
          name: 'solono.com',
          icon: '/images/safari.png',
          kind: 'file',
          fileType: 'url',
          href: 'https://www.solonoapp.com/',
          position: 'top-10 right-20',
        },
        {
          id: 4,
          name: 'solono.png',
          icon: '/images/image.png',
          kind: 'file',
          fileType: 'img',
          position: 'top-52 right-80',
          imageUrl: '/images/project-3.png',
        },
        {
          id: 5,
          name: 'Tech Stack.txt',
          icon: '/images/plain.png',
          kind: 'file',
          fileType: 'txt',
          position: 'top-60 right-20',
          description: [
            'React — Frontend UI',
            'TypeScript — Type-safe development',
            'Vite — Build tooling',
            'React Router — Client-side routing',
            'GSAP — Interactive animations',
            'Cloudflare Turnstile — Bot protection',
            'Google Apps Script — Contact API',
            'Google Sheets — Contact submission storage',
            'GitHub Actions — Continuous integration',
            'Cloudflare — Production hosting',
          ],
        },

        {
          id: 6,
          name: 'Release Engineering.txt',
          icon: '/images/txt.png',
          kind: 'file',
          fileType: 'txt',
          position: 'top-28 right-12',
          subtitle: 'Android CI/CD and iOS TestFlight',
          description: [
            'Implemented separate Android development and production workflows in GitHub Actions, automating APK builds and production Android App Bundle (AAB) generation.',
            'Automated Android signing, versioning and release management.',
            'Automated iOS builds, code signing and TestFlight distribution.',
            'Strengthened release security through credential removal, secret management and CI/CD access controls.',
          ],
        },
        {
          id: 8,
          name: 'LinkedIn Integration',
          icon: '/images/folder.png',
          kind: 'folder',
          position: 'top-28 left-5',
          windowPosition: 'top-[8vh] left-12',
          children: [
            {
              id: 1,
              name: 'LinkedIn Integration.txt',
              icon: '/images/txt.png',
              kind: 'file',
              fileType: 'txt',
              position: 'top-5 left-10',
              subtitle: 'LinkedIn authentication and profile verification',
              description: [
                'I worked on LinkedIn profile verification in the Flutter app using OAuth 2.0 and OpenID Connect, alongside the existing Firebase sign-in flow.',
                'I implemented account linking so the app could associate a LinkedIn identity and its verification status with the correct Solono account.',
                'Handled the verification state in the profile flow, including the case where LinkedIn verification was not required for an account.',
                'Reviewed how account verification state is managed and protected.',
              ],
            },
            {
              id: 4,
              name: 'linkedin-integration.png',
              icon: '/images/image.png',
              kind: 'file',
              fileType: 'img',
              position: 'top-20 right-10',
              imageUrl: '/images/project-3.png',
            },
            {
              id: 5,
              name: 'Tech Stack.txt',
              icon: '/images/plain.png',
              kind: 'file',
              fileType: 'txt',
              position: 'top-52 left-10',
              description: [
                'Flutter — Mobile application UI and OAuth flow',
                'Firebase Authentication — Account sign-in and identity management',
                'Cloud Firestore — User profile and verification state',
                'LinkedIn OAuth — External profile authentication',
              ],
            },
          ],
        },
        {
          id: 9,
          name: 'Security Hardening',
          icon: '/images/folder.png',
          kind: 'folder',
          position: 'top-28 left-52',
          windowPosition: 'top-[18vh] left-20',
          children: [
            {
              id: 1,
              name: 'Security Hardening.txt',
              icon: '/images/txt.png',
              kind: 'file',
              fileType: 'txt',
              position: 'top-5 left-10',
              subtitle: 'Security review and completed hardening work',
              description: [
                'Audited the Flutter and Firebase application across authentication, Firestore, Cloud Storage, logging, dependencies, and the Android release artifact.',
                'Completed improvements included removing or sanitising sensitive logs, validating profile image MIME types and the 5 MB upload limit, and restoring Firebase App Check integration in monitor mode.',
                'Hardened notification access so users can read notifications addressed to them while client-side notification creation, updates, and deletion are denied by the rules.',
                'Reviewed ownership and access rules in Firestore and Storage, and evaluated upgrade paths for flagged dependencies.',
                'Performed a static security review of the Android release APK.',
              ],
            },
            {
              id: 4,
              name: 'security-review.png',
              icon: '/images/image.png',
              kind: 'file',
              fileType: 'img',
              position: 'top-20 right-10',
              imageUrl: '/images/project-2.png',
            },
            {
              id: 5,
              name: 'Tech Stack.txt',
              icon: '/images/plain.png',
              kind: 'file',
              fileType: 'txt',
              position: 'top-52 left-10',
              description: [
                'Flutter and Dart — Mobile application and security review',
                'Firebase Authentication — Identity and sign-in flows',
                'Cloud Firestore — Database rules and authorization',
                'Firebase Storage — Profile image validation and access rules',
                'Firebase App Check — Client attestation integration in monitor mode',
                'npm audit — Dependency vulnerability assessment for Cloud Functions',
                'APK static assessment — Android artifact and manifest review',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 10,
      name: 'AntDB',
      summary: 'An ongoing SQLite-inspired database engine in Rust.',
      thumbnailStyle: 'antdb',
      icon: '/images/folder.png',
      kind: 'folder',
      position: 'top-10 right-5',
      windowPosition: 'top-[28vh] left-54',
      children: [
        {
          id: 1,
          name: 'AntDB Project.txt',
          icon: '/images/txt.png',
          kind: 'file',
          fileType: 'txt',
          position: 'top-5 left-10',
          description: [
            'I’m building AntDB as a lightweight relational database engine in Rust, inspired by SQLite.',
            'The design covers SQL parsing and query execution, with page-based storage, disk persistence, and B-tree indexing.',
          ],
        },
        {
          id: 2,
          name: 'Tech Stack.txt',
          icon: '/images/plain.png',
          kind: 'file',
          fileType: 'txt',
          position: 'top-5 right-10',
          description: ['Rust — Database engine development', 'Systems programming — Storage and indexing'],
        },
      ],
    },
  ],
};

const ABOUT_LOCATION = {
  id: 2,
  type: 'about',
  name: 'About me',
  icon: '/icons/info.svg',
  kind: 'folder',
  children: [
    {
      id: 1,
      name: 'me.png',
      icon: '/images/image.png',
      kind: 'file',
      fileType: 'img',
      position: 'top-10 left-5',
      imageUrl: '/images/ashmit.jpeg',
    },
    {
      id: 2,
      name: 'casual-me.png',
      icon: '/images/image.png',
      kind: 'file',
      fileType: 'img',
      position: 'top-18 right-22',
      imageUrl: '/images/casual-me.jpg',
    },
    // {
    //   id: 3,
    //   name: "conference-me.png",
    //   icon: "/images/image.png",
    //   kind: "file",
    //   fileType: "img",
    //   position: "top-52 left-80",
    //   imageUrl: "/images/adrian-3.jpeg",
    // },
    {
      id: 4,
      name: 'about-me.txt',
      icon: '/images/txt.png',
      kind: 'file',
      fileType: 'txt',
      position: 'top-60 left-5',
      subtitle: 'Meet the Developer Behind the Code',
      image: '/images/about-me-ashmit.jpeg',
      description: [
        "Hey! I'm Ashmit 👋, a passionate Computer Science student and full-stack developer driven by curiosity and a love for building meaningful digital experiences.",
        'My interests span frontend development, backend engineering, system design, and artificial intelligence, where I enjoy transforming complex ideas into intuitive products.',
        "I believe great software combines clean architecture, thoughtful design, and seamless user experiences, and that's what I strive for in every project I build.",
        "When I'm not coding, I'm learning new technologies, contributing to personal projects, preparing for hackathons, or exploring the latest innovations in software engineering.",
      ],
    },

  ],
};

const RESUME_LOCATION = {
  id: 3,
  type: 'resume',
  name: 'Resume',
  icon: '/icons/file.svg',
  kind: 'folder',
  children: [
    {
      id: 1,
      name: 'Resume.pdf',
      icon: '/images/pdf.png',
      kind: 'file',
      fileType: 'pdf',
    },
  ],
};

const TRASH_LOCATION = {
  id: 4,
  type: 'trash',
  name: 'Trash',
  icon: '/icons/trash.svg',
  kind: 'folder',
  children: [
    {
      id: 1,
      name: 'trash1.png',
      icon: '/images/image.png',
      kind: 'file',
      fileType: 'img',
      position: 'top-10 left-10',
      imageUrl: '/images/trash-1.png',
    },
    {
      id: 2,
      name: 'trash2.png',
      icon: '/images/image.png',
      kind: 'file',
      fileType: 'img',
      position: 'top-40 left-80',
      imageUrl: '/images/trash-2.png',
    },
  ],
};

export const locations = {
  work: WORK_LOCATION,
  about: ABOUT_LOCATION,
  resume: RESUME_LOCATION,
  trash: TRASH_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
  safari: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  projects: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  projectdetail: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  finder: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  resume: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  photos: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  terminal: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  camera: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  txtfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  imgfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
};

export { INITIAL_Z_INDEX, WINDOW_CONFIG };
