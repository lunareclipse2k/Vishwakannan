export const profile = {
  initials: "VK",
  firstName: "VISHWA",
  lastName: "KANNAN",
  title: "Vishwa Kannan — Lead Creative Designer (UX/UI & Product)",
  email: "lunareclipse2k@gmail.com",
  phone: "+91 9940435155",
  phoneHref: "tel:+919940435155",
  emailHref: "mailto:lunareclipse2k@gmail.com",
  address: "Jeddah, Saudi Arabia / Chennai, India",
  location: "Jeddah, Saudi Arabia / Chennai, India",
  nationality: "Indian",
  birthDate: "N/A",
  gender: "Male",
  rolePrefix: "Creative",
  rolePrimary: "Designer",
  roleSecondary: "Strategist",
  about: [
    "I am a passionate Creative Designer and UI/UX Professional with over 5+ years of experience in crafting impactful digital experiences. My expertise spans Graphic Design, UI/UX Design, Brand Identity, Website Development, Digital Marketing, and Creative Media Solutions. I specialize in transforming ideas into visually compelling and user-focused solutions that help businesses establish a strong digital presence.",
    "Throughout my career, I have collaborated with businesses across various industries, including education, healthcare, real estate, trading, media, and technology. My approach combines creativity, strategy, and technology to deliver designs and digital products that not only look exceptional but also drive meaningful results.",
    "I am committed to continuous learning, innovation, and creating experiences that connect brands with their audiences. Whether it's designing intuitive user interfaces, building engaging websites, developing brand identities, or creating digital marketing assets, I strive to deliver work that makes a lasting impact."
  ],
  youzme: [
    "As Lead Creative Designer at Youzme Production, I built the agency's brand identity and creative portfolio from the ground up. Within just three months of our January 2026 launch, I led the design and execution of websites, print and digital campaigns, and social media content tailored to resonate with Saudi audiences. I also pioneered a viral AI-powered video campaign featuring \"celebrity visits,\" which increased new client inquiries by 20%.",
    "Under my creative direction, the agency achieved 66+ satisfied clients and helped boost a key client's revenue by 15% through strategic design improvements and targeted visual campaigns. In addition, I mentor junior designers and collaborate closely with development and sales teams to deliver high-quality creative solutions across more than 10 major accounts.",
    "I also support the event management team with photography and videography coverage, ensuring professional visual content for events, campaigns, and brand activations."
  ],
  mapHref: "https://www.google.com/maps/search/?api=1&query=Jeddah+Saudi+Arabia",
  githubHref: "https://www.behance.net/viscomvichu", // Redirect GitHub to Behance
  linkedinHref: "https://www.linkedin.com/in/vishwa-k-8ab53422a",
  linkedinLabel: "linkedin.com/in/vishwa-k-8ab53422a",
  behanceHref: "https://www.behance.net/viscomvichu",
  behanceLabel: "behance.net/viscomvichu",
  youtubeHref: "https://www.behance.net/viscomvichu",
  instagramHref: "https://www.behance.net/viscomvichu",
  instagramLabel: "@viscomvichu",
  udemyHref: "https://www.behance.net/viscomvichu",
  contactNote: "Let's connect for UI/UX, product design, corporate branding, custom WordPress/Wix websites, and AI-assisted creative workflows.",
} as const;

export const careerEntries = [
  {
    role: "Lead Creative Designer",
    company: "Youzme Production",
    meta: "Jeddah, Saudi Arabia",
    period: "2026–NOW",
    description:
      "Leading the agency's creative vision, brand development, website projects, digital campaigns, and AI-powered content production. Designed and launched 10+ client websites, grew client inquiries by 20% via AI campaigns, and managed creative execution for 66+ active client accounts.",
  },
  {
    role: "Senior Creative Designer",
    company: "eGrove Systems",
    meta: "Chennai, India",
    period: "2024–2026",
    description:
      "Responsible for UX/UI design, product experiences, eCommerce campaigns, AI-generated content, and client-winning presentations. Redesigned a B2B software platform (improving user satisfaction by 25%) and was awarded Employee of the Year in 2024 and 2025.",
  },
  {
    role: "Creative Designer",
    company: "eGrove Systems",
    meta: "Chennai, India",
    period: "2022–2024",
    description:
      "Focused on branding, marketing collateral, UI mockups, and building reusable design systems that increased design workflow efficiency by 50% across 20+ clients.",
  },
  {
    role: "Graphic User Interface Designer",
    company: "Al Kubrii Trading Co.",
    meta: "Chennai, India",
    period: "2020–2022",
    description:
      "Designed user-friendly interfaces for eCommerce and business portals, improved website navigation, produced corporate brochures, and produced social media motion graphics and reels.",
  },
  {
    role: "Graphic Design Intern",
    company: "Ad2pro Media Solutions",
    meta: "Chennai, India",
    period: "2020",
    description:
      "Assisted creative and animation teams with promotional graphics, digital advertising campaigns, and motion projects using Adobe Animate and Adobe After Effects.",
  },
] as const;

export const serviceCards = [
  {
    title: "UI/UX & PRODUCT DESIGN",
    subtitle: "User Interfaces, Experience, Prototyping & Web Solutions",
    description:
      "I design and build intuitive, user-centered digital products and web solutions. My work spans mobile apps, SaaS platforms, design systems, and custom layouts built on WordPress, Shopify, and Wix.",
    tags: [
      "Figma",
      "Adobe XD",
      "Wireframing",
      "Prototyping",
      "Design Systems",
      "Responsive Web",
      "WordPress",
      "Shopify",
      "Wix",
      "E-Commerce",
    ],
  },
  {
    title: "BRANDING, MOTION & AI",
    subtitle: "Visual Identity, Video Production & AI Creative Workflows",
    description:
      "I craft memorable brand identities and high-performing digital marketing content. I integrate modern motion graphics, video editing, and AI-powered tools like Midjourney and After Effects to drive engagement.",
    tags: [
      "Brand Identity",
      "Logo Design",
      "After Effects",
      "Premiere Pro",
      "Motion Graphics",
      "Midjourney",
      "DaVinci Resolve",
      "Video Editing",
      "GenAI Production",
    ],
  },
] as const;

type ProjectCard = {
  title: string;
  category: string;
  features: readonly string[];
  tools: readonly string[];
  image: string;
  link?: string;
};

export const projectCards: readonly ProjectCard[] = [
  {
    title: "AI Viral Video Campaigns",
    category: "Motion & AI Production",
    features: [
      "AI Video Generation",
      "Viral Content Strategy",
      "Short-Form Content Creation",
      "Automated Script Writing",
      "Social Media Optimization",
      "Performance Analytics"
    ],
    tools: [
      "ChatGPT",
      "Veo",
      "Runway",
      "Kling AI",
      "CapCut",
      "ElevenLabs",
      "Midjourney"
    ],
    image: "/images/ai_video_campaigns.png",
    link: "https://www.behance.net/viscomvichu",
  },
  {
    title: "UX/UI Website Creation",
    category: "UI/UX & Product Design",
    features: [
      "User Experience Design",
      "User Interface Design",
      "Wireframing",
      "Design Systems",
      "Interactive Prototyping",
      "Responsive Design"
    ],
    tools: [
      "Figma",
      "Framer",
      "Webflow",
      "Adobe XD",
      "Maze",
      "Miro",
      "Notion"
    ],
    image: "/images/ux_ui_website.png",
    link: "https://www.behance.net/viscomvichu",
  },
  {
    title: "Company Branding",
    category: "Branding & Web Solutions",
    features: [
      "Brand Strategy",
      "Visual Identity Design",
      "Logo Systems",
      "Brand Guidelines",
      "Marketing Assets",
      "Social Media Branding"
    ],
    tools: [
      "Adobe Illustrator",
      "Photoshop",
      "Figma",
      "Canva",
      "Midjourney",
      "ChatGPT",
      "Notion"
    ],
    image: "/images/company_branding.png",
    link: "https://www.behance.net/viscomvichu",
  },
  {
    title: "Mobile App Development",
    category: "App Development & Design",
    features: [
      "Cross-Platform Development",
      "Native App Design",
      "API Integration",
      "UI/UX Optimization",
      "Performance Enhancement",
      "App Deployment"
    ],
    tools: [
      "Flutter",
      "React Native",
      "Firebase",
      "Supabase",
      "Expo",
      "Android Studio",
      "Xcode"
    ],
    image: "/images/mobile_app_dev.png",
    link: "https://www.behance.net/viscomvichu",
  },
  {
    title: "SEO Web Application",
    category: "SEO & Web Performance",
    features: [
      "Technical SEO",
      "Keyword Research",
      "Competitor Analysis",
      "Content Optimization",
      "Performance Tracking",
      "Search Visibility Enhancement"
    ],
    tools: [
      "Ahrefs",
      "SEMrush",
      "Google Search Console",
      "Google Analytics",
      "Screaming Frog",
      "Surfer SEO",
      "ChatGPT"
    ],
    image: "/images/seo_web_app.png",
    link: "https://www.behance.net/viscomvichu",
  },
] as const;

export const education = [
  "B.Sc. Visual Communication — APOLLO Arts & Science College, Chennai, India",
] as const;

export const publications = [
  "Employee of the Year — 2024 & 2025 (eGrove Systems)",
  "Designed branding and digital solutions for 66+ active client accounts",
  "Improved user satisfaction by 25% and reduced usability issues by 40% through B2B UX redesigns",
  "Built scalable design systems that improved creative team workflow efficiency by 50%",
] as const;

export const certifications = [
  "Advanced UI/UX & Prototyping (Figma & Adobe Creative Suite)",
  "Branding & Creative Direction Specialist",
  "WordPress, Shopify & Wix E-Commerce Development Certificate",
  "Video Editing & Motion Graphics Specialist (Premiere, After Effects, DaVinci)",
  "AI-Powered Creative Workflows & Productivity Specialist",
] as const;

export const socialLinks = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/vishwa-k-8ab53422a", label: "LinkedIn" },
  { name: "Behance", href: "https://www.behance.net/viscomvichu", label: "Behance" },
  { name: "Gmail", href: "mailto:lunareclipse2k@gmail.com", label: "Gmail" },
  { name: "WhatsApp", href: "http://wa.link/arp760", label: "WhatsApp" },
] as const;