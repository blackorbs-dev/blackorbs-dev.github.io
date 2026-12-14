/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation
import mobileResume from "./assets/resume/Jamiu_Akinyemi_Resume.pdf";
import fullStackResume from "./assets/resume/Jamiu_Akinyemi_Resume_FullStack.pdf";

const playStoreUrl = packageId =>
  `https://play.google.com/store/apps/details?id=${packageId}`;

// Splash Screen

const splashScreen = {
  enabled: false, // set true to show the splash animation before the page loads
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Jamiu Akinyemi",
  title: "Hi, I'm Jamiu",
  role: "Senior Mobile Engineer",
  subTitle:
    "I build and ship production apps with native Android, Kotlin Multiplatform and Flutter, and the backends behind them. 5+ years across fintech, social and real-time products.",
  // The first resume is the main button, any others show as text links below it
  resumes: [
    {
      label: "Download my resume",
      file: mobileResume,
      fileName: "Jamiu_Akinyemi_Resume.pdf"
    },
    {
      label: "Hiring for full-stack? Get that resume instead",
      file: fullStackResume,
      fileName: "Jamiu_Akinyemi_Resume_FullStack.pdf"
    }
  ],
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/blackorbs-dev",
  linkedin: "https://www.linkedin.com/in/blackorbs",
  gmail: "blackorbs.dev@gmail.com",
  stackoverflow: "https://stackoverflow.com/users/7904082/akinyemi-jamiu",
  blog: "https://foxxytech.blogspot.com/",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle:
    "I take mobile products from architecture to store release, and build the APIs and real-time features they depend on.",
  skills: [
    emoji(
      "⚡ Native Android and cross-platform apps with Jetpack Compose, Compose Multiplatform and Flutter"
    ),
    emoji(
      "⚡ Fintech flows: secure authentication, tiered KYC, wallets and payment links"
    ),
    emoji(
      "⚡ Real-time features: audio/video calls and live streaming with LiveKit, chat and live tracking over WebSocket and GraphQL"
    ),
    emoji(
      "⚡ Python and FastAPI backends with Redis caching, deployed on Render"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {skillName: "android", fontAwesomeClassname: "fab fa-android"},
    {skillName: "flutter", fontAwesomeClassname: "fab fa-flutter"},
    {skillName: "dart", fontAwesomeClassname: "fab fa-dart-lang"},
    {skillName: "java", fontAwesomeClassname: "fab fa-java"},
    {skillName: "python", fontAwesomeClassname: "fab fa-python"},
    {skillName: "aws", fontAwesomeClassname: "fab fa-aws"},
    {skillName: "google play", fontAwesomeClassname: "fab fa-google-play"},
    {skillName: "app store", fontAwesomeClassname: "fab fa-app-store-ios"},
    {skillName: "github", fontAwesomeClassname: "fab fa-github"},
    {skillName: "figma", fontAwesomeClassname: "fab fa-figma"}
  ],

  // Full toolset, shown as grouped tags below the intro
  skillGroups: [
    {
      name: "Mobile",
      items: [
        "Kotlin",
        "Jetpack Compose",
        "Kotlin Multiplatform",
        "Compose Multiplatform",
        "Flutter",
        "Dart",
        "Java",
        "Android SDK"
      ]
    },
    {
      name: "Architecture & state",
      items: [
        "Clean Architecture",
        "MVVM",
        "MVI",
        "BLoC",
        "Riverpod",
        "Provider",
        "Coroutines",
        "Flow"
      ]
    },
    {
      name: "Backend & real-time",
      items: [
        "Python",
        "FastAPI",
        "Redis",
        "REST",
        "GraphQL",
        "WebSocket",
        "LiveKit (WebRTC)",
        "AWS AppSync & Cognito",
        "Firebase"
      ]
    },
    {
      name: "Device & connectivity",
      items: [
        "BLE",
        "NFC",
        "GPS / Location",
        "CameraX",
        "ML Kit",
        "Room",
        "WorkManager"
      ]
    },
    {
      name: "Testing & delivery",
      items: [
        "JUnit",
        "Espresso",
        "Mockito",
        "Robolectric",
        "GitHub Actions",
        "Firebase App Distribution",
        "Play Console",
        "App Store Connect"
      ]
    },
    {
      name: "Web",
      items: ["HTML", "CSS", "JavaScript", "jQuery"]
    },
    {
      name: "AI-assisted development",
      items: [
        "Claude Code",
        "Codex",
        "Gemini",
        "GitHub Copilot",
        "MCP servers",
        "Agentic workflows"
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "First Technical University, Ibadan",
      logo: require("./assets/images/techuLogo.jpg"),
      subHeader: "B.Eng, Petroleum Engineering",
      duration: "2019 – 2024",
      desc: "GPA 4.62 / 5.0"
    },
    {
      schoolName: "Federal Polytechnic, Ede",
      logo: require("./assets/images/fpeLogo.png"),
      subHeader: "National Diploma, Computer Engineering",
      duration: "2016 – 2018",
      desc: "GPA 3.65 / 4.0"
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: false, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Native Android Development", //Insert stack or technology you have experience in
      progressPercentage: "95%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Cross-platform Development",
      progressPercentage: "90%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section
// companylogo is optional: without it the card shows the company's initial

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Mobile Engineer",
      company: "WayaLinks",
      date: "Mar 2026 – Nov 2026",
      descBullets: [
        "Led the full-scale revamp of the WayaQuick payment app with a scalable architecture and design system, improving stability, performance and UX.",
        "Built across core fintech modules: secure authentication, tiered KYC onboarding, wallet management and payment links.",
        "Integrated LiveKit (WebRTC) for audio/video calls and live streaming on WayaGram, including co-hosting, in-stream product promotion and virtual gifting.",
        "Fixed critical bugs across account creation, PIN security, Groups, Posts and Moments, and shipped releases to Google Play and the App Store."
      ]
    },
    {
      role: "Mobile Engineer (Flutter)",
      company: "Jadara Innovations Ltd",
      descBullets: [
        "Built 1of8Billion, a Flutter social app with real-time chat and BLE discovery of nearby users.",
        "Architected the data layer on GraphQL with AWS AppSync and Cognito for real-time sync and authentication."
      ]
    },
    {
      role: "Flutter Developer",
      company: "Yiino",
      date: "Aug 2025 – Feb 2026",
      descBullets: [
        "Implemented real-time order updates over WebSocket and integrated REST backends.",
        "Built Google Maps live tracking, route optimization and navigation, with Riverpod managing state across complex data flows."
      ]
    },
    {
      role: "Android Developer",
      company: "Neonwave",
      companylogo: require("./assets/images/neonwave.png"),
      date: "Dec 2024 – Jul 2025",
      descBullets: [
        "Built CHATS, an offline-first NGO field-agent app with liveness detection (ML Kit + CameraX), Bluetooth fingerprint capture, OpenCV iris scanning and secure NFC transfer.",
        "Used Room and WorkManager for offline storage and background sync, and automated builds and distribution with GitHub Actions and Firebase App Distribution."
      ]
    },
    {
      role: "Android Developer",
      company: "GiftCard8",
      companylogo: require("./assets/images/giftcard8.png"),
      date: "Nov 2024 – Apr 2025",
      descBullets: [
        "Built CardHive, a gift-card trading app, and maintained ValueSwap, growing installs from 50K to 100K+ while reducing ANRs.",
        "Built Compose UIs from Figma, integrated REST APIs and shipped crash fixes from Play Console monitoring."
      ]
    },
    {
      role: "Lead Mobile Developer (Flutter)",
      company: "Premium Pips Limited",
      companylogo: require("./assets/images/premium_pips.png"),
      date: "Sep 2024 – Nov 2024",
      descBullets: [
        "Led development of the Pepoz social platform app and contributed to technical decisions and planning."
      ]
    },
    {
      role: "Android Developer",
      company: "Freelance",
      companylogo: require("./assets/images/upworkLogo.jpg"),
      date: "Apr 2022 – Aug 2024",
      descBullets: [
        "Published multiple Play Store apps, reaching 20K+ installs and 500+ daily active users in the first month.",
        "Earned $1K+ a month through AdMob without compromising UX, and integrated Firebase (FCM, Firestore, Cloud Storage)."
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on
// A project needs either `images` (screenshot carousel) or `icon` (Font Awesome class)

const bigProjects = {
  title: "Projects",
  subtitle:
    "Products I built end to end, open source work and apps on Google Play",
  featured: [
    {
      icon: "fas fa-tags",
      projectName: "Shop All-in-One: Compare Price",
      projectDesc:
        "Price comparison app I built end to end. The FastAPI backend runs on Render, using asyncio for concurrent requests, background fetching to keep data fresh and Redis caching for faster responses.",
      tags: ["Kotlin Multiplatform", "Compose", "FastAPI", "Redis"],
      footerLink: [
        {
          name: "Get it on Google Play",
          url: playStoreUrl("qalbit.shopallinone")
        }
      ]
    },
    {
      icon: "fas fa-comments",
      projectName: "PayTok",
      projectDesc:
        "Social platform with mobile and web clients, an admin dashboard and a backend on Render. Covers authentication, posts, reactions, comments, profiles, notifications and admin moderation.",
      tags: ["Mobile", "Web", "Admin dashboard", "Backend"]
    },
    {
      icon: "fas fa-code-branch",
      projectName: "Flutter Camera Plugin",
      projectDesc:
        "Open source contribution to the official Flutter plugin: switching cameras during an active video recording on Android, across the native implementation and the Flutter API.",
      tags: ["Open source", "Flutter", "Android"],
      footerLink: [
        {
          name: "View plugin on GitHub",
          url: "https://github.com/flutter/packages/tree/main/packages/camera"
        }
      ]
    },
    {
      icon: "fas fa-closed-captioning",
      projectName: "AI Subtitle Video Player",
      projectDesc:
        "Video player app published on Google Play, built with a shared Kotlin codebase and Compose UI.",
      tags: ["Kotlin Multiplatform", "Compose Multiplatform"],
      footerLink: [
        {
          name: "Get it on Google Play",
          url: playStoreUrl("code.bot.aisubvideoplayer")
        }
      ]
    },
    {
      icon: "fas fa-book-open",
      projectName: "Daily Qur'an and Hadith",
      projectDesc:
        "Qur'an and Hadith app published on Google Play, built with a shared Kotlin codebase and Compose UI.",
      tags: ["Kotlin Multiplatform", "Compose Multiplatform"],
      footerLink: [
        {
          name: "Get it on Google Play",
          url: playStoreUrl("code.bot.dailyquran")
        }
      ]
    },
    {
      icon: "fas fa-box-open",
      projectName: "Split APK Installer & Manager",
      projectDesc:
        "Native Android app for installing and managing split APKs, published on Google Play.",
      tags: ["Native Android"],
      footerLink: [
        {
          name: "Get it on Google Play",
          url: playStoreUrl("code.bot.apkinstaller")
        }
      ]
    }
  ],
  projects: [
    {
      images: [
        require("./assets/images/chat1.png"),
        require("./assets/images/chat2.png"),
        require("./assets/images/chat3.png"),
        require("./assets/images/chat4.png"),
        require("./assets/images/chat5.png"),
        require("./assets/images/chat6.png")
      ],
      projectName: "CHATS Field Agent App",
      projectDesc:
        "Offline-first app for NGO field agents to onboard and manage beneficiaries, with fingerprint capture, face liveness detection, OpenCV iris scanning and encrypted NFC transfer.",
      tags: ["Kotlin", "CameraX", "ML Kit", "NFC"],
      footerLink: [
        {
          name: "View project",
          url: "https://appdistribution.firebase.dev/i/60525e52d96110a7"
        }
      ]
    },
    {
      images: [
        require("./assets/images/card1.png"),
        require("./assets/images/card2.png"),
        require("./assets/images/card3.png"),
        require("./assets/images/card4.png"),
        require("./assets/images/card5.png")
      ],
      projectName: "CardHive",
      projectDesc:
        "Gift-card trading app with an explore-first experience. I also maintained its sister app, ValueSwap.",
      tags: ["Kotlin", "Jetpack Compose", "REST"],
      footerLink: [
        {
          name: "Get it on Google Play",
          url: playStoreUrl("com.maaz.cardhive")
        },
        {
          name: "ValueSwap",
          url: playStoreUrl("com.valueswap.app")
        }
      ]
    },
    {
      images: [
        require("./assets/images/dua1.png"),
        require("./assets/images/dua2.png"),
        require("./assets/images/dua3.png"),
        require("./assets/images/dua4.png"),
        require("./assets/images/dua5.png")
      ],
      projectName: "Citadel of the Believer",
      projectDesc:
        "App for reading daily duas and checking prayer times, with 1K+ downloads on Google Play.",
      tags: ["Native Android"],
      footerLink: [
        {
          name: "Get it on Google Play",
          url: playStoreUrl("code.bot.citadelofbeliever")
        }
      ]
    },
    {
      images: [
        require("./assets/images/web1.png"),
        require("./assets/images/web2.png"),
        require("./assets/images/web3.png"),
        require("./assets/images/web4.png")
      ],
      projectName: "Jet Browser and File Downloader",
      projectDesc:
        "Browser with a built-in download manager, using OkHttp for network calls.",
      tags: ["Kotlin", "Jetpack Compose", "OkHttp"],
      footerLink: [
        {
          name: "View on GitHub",
          url: "https://github.com/blackorbs-dev/JetFileDownloader"
        }
      ]
    },
    {
      images: [
        require("./assets/images/movie1.png"),
        require("./assets/images/movie2.png")
      ],
      projectName: "Movies Finder",
      projectDesc: "Movie search app with a tested, Jetpack-based codebase.",
      tags: ["Kotlin", "Coroutines", "Retrofit", "Hilt", "JUnit"],
      footerLink: [
        {
          name: "View on GitHub",
          url: "https://github.com/blackorbs-dev/MovieFinder"
        }
      ]
    },
    {
      images: [
        require("./assets/images/gpa1.png"),
        require("./assets/images/gpa2.png"),
        require("./assets/images/gpa3.png"),
        require("./assets/images/gpa4.png")
      ],
      projectName: "GPA Calculator",
      projectDesc: "Grade calculator for Android and iOS from one codebase.",
      tags: ["Flutter"],
      footerLink: [
        {
          name: "View video",
          url: "https://www.youtube.com/@blackorbs"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc
// A card needs either `image` or `icon` (Font Awesome class)

const achievementSection = {
  title: "Certifications and Community",
  subtitle: "Certificates I've earned and communities I've led or taught in",

  achievementsCards: [
    {
      title: "Google Play Store Listing Certificate",
      subtitle:
        "Google Play Academy certification in building effective store listings: metadata, visuals and conversion.",
      image: require("./assets/images/google_play_cert.jpeg"),
      roundImage: true, // crops to a circle
      imageAlt: "Google Play Academy Store Listing Certificate badge",
      footerLink: [
        {
          name: "View certificate",
          url: "https://www.credential.net/1f76a4dd-4b8c-4b1e-8d87-e11840892dc0#acc.sj0NoRTQ"
        }
      ]
    },
    {
      title: "Android Developer Lead, GDSC",
      subtitle:
        "Led Android development for the Google Developer Student Club, Nov 2022 – Mar 2023.",
      icon: "fab fa-android",
      footerLink: []
    },
    {
      title: "Python Bootcamp Instructor, SPE",
      subtitle:
        "Taught the Python bootcamp for the Society of Petroleum Engineers Tech-U Chapter, May – Jun 2024. Also recognised as a valued member and program advisor.",
      image: require("./assets/images/speLogo.png"),
      imageAlt: "SPE International logo",
      footerLink: []
    },
    {
      title: "Sololearn Programming Certificates",
      subtitle: "Completed courses in Java, Python and Kotlin.",
      image: require("./assets/images/sololearn.png"),
      imageAlt: "Sololearn logo",
      footerLink: [
        {
          name: "Java",
          url: "https://api2.sololearn.com/v2/certificates/CT-FF67R1OH/image/png"
        },
        {
          name: "Python",
          url: "https://api2.sololearn.com/v2/certificates/CT-UGLLOU55/image/png"
        },
        {
          name: "Kotlin",
          url: "https://api2.sololearn.com/v2/certificates/CT-3VHPMS23/image/png"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blog",
  subtitle: "Where I write about tech",
  displayMediumBlogs: "false", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://foxxytech.blogspot.com/",
      title: "FoxxyTech",
      description:
        'My tech blog. I customized the source with HTML, CSS, JavaScript and jQuery: automatic "Read Also" links, Disqus comments and an email-subscribe popup I built myself.'
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "Talks",
  subtitle: "",
  talks: [],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: "Podcast",
  subtitle: "",
  podcast: [], // Podcast embed links
  display: false // Set false to hide this section, defaults to true
};

// Resume Section (header link to the download button)
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: "Let's work together",
  subtitle:
    "Have a mobile or full-stack role, or a product that needs building? Send me an email and tell me about it.",
  headline: "Senior Mobile Engineer: Android, Kotlin Multiplatform and Flutter",
  number: "+2348168156922",
  email_address: "blackorbs.dev@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
