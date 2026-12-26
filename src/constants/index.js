export const ABOUT_TEXT = `I'm Abdul Salam, a full-stack developer from Karachi. I build web apps from the first screen to the database, and add AI where it saves people time, such as chat assistants, faster lead replies and connected CRMs. I work directly with businesses, or behind the scenes for agencies under their own brand. I'm also a Level 2 Seller on Fiverr, with clients in the US, UK and Europe.`;

export const HERO = {
  role: "Full-Stack Developer · AI & Automation",
  tagline:
    "I build web apps and AI automations for businesses, and for agencies under their own brand.",
};

export const HERO_STATS = [
  { value: "2+", label: "Years Exp." },
  { value: "20+", label: "Projects" },
  { value: "112", label: "5★ Reviews" },
];

export const FIVERR = {
  url: "https://www.fiverr.com/abdulsalam430",
  linkLabel: "See all on Fiverr",
  stats: [
    { value: "117", label: "Reviews" },
    { value: "4.9★", label: "Rating" },
  ],
};

export const SERVICES_HEADING = {
  eyebrow: "Services",
  title: "What I can build for you",
};

export const SERVICES = [
  {
    icon: "chat",
    title: "AI chat & lead replies",
    description:
      "Website assistants that answer visitors, ask the right questions and pass each lead to your team.",
  },
  {
    icon: "workflow",
    title: "Workflow automation",
    description:
      "Forms, CRMs, email and calendars connected, so follow-ups go out without copy and paste.",
  },
  {
    icon: "agency",
    title: "White-label for agencies",
    description:
      "I build to your brief and under your brand, while you keep the relationship with your client.",
  },
  {
    icon: "code",
    title: "Full-stack web apps",
    description:
      "React, Next.js and Node.js apps with dashboards, user accounts, payments and APIs.",
  },
];

export const EXPERIENCES = [
   {
    year: "Apr 2025 - Present",
    role: "Full Stack Developer",
    company: "Sapphire Consulting Services",
    description: `Working and developing full-stack web applications using MERN.`,
    technologies: ["React", "JavaScript", "MongoDB", "Nodejs"],
  },
    {
    year: "Jan 2025 - Present",
    role: "Full-Stack Developer | Level 2 Seller",
    company: "Fiverr",
    description: `Providing professional full-stack web development services using the MERN stack, collaborating with international clients to deliver responsive and high-quality web applications.`,
    technologies: ["React", "JavaScript", "MongoDB", "Nodejs", "PHP"],
  },
  {
    year: "Dec 2024 - Jan 2025",
    role: "Full Stack Developer Internship",
    company: "ANB Tech Solution",
    description: `Worked on full-stack web development, designing user-friendly interfaces, developing and integrating APIs, and optimizing databases for efficient data management.`,
    technologies: ["React", "JavaScript", "Express.js", "MongoDB", "Nodejs", "TailwindCSS"],
  },
  {
    year: "Jan 2022 - Apr 2022",
    role: "Creative Design Intern",
    company: "National Freelance Training Program",
    description: `Collaborated on various design projects, creating visually appealing graphics for digital platforms. Focused on brand consistency, delivering designs that enhanced user engagement and supported marketing initiatives.`,
    technologies: ["Adobe Photoshop", "Adobe Illustrator", "Figma"],
  },
];

export const PROJECTS = [
  {
    title: "AI Lead Reply",
    image: "/assets/projects/aileadreply.jpg",
    description:
      "An AI assistant for service businesses, shown on a made-up plumbing company's website. It answers customers straight away in their own language, asks for the missing details and shows the owner a finished lead beside the chat.",
    technologies: ["Next.js", "React", "Groq", "Tailwind"],
    github: "",
    livedemo: "https://ai-lead-reply-gamma.vercel.app",
  },
  {
    title: "CallitDNS",
    image: "/assets/projects/callitdns.jpg",
    description:
      "A DNS platform with an AI assistant called Dotty. Users type what they want in plain English, such as setting up Google email, and Dotty turns it into DNS changes. It also includes domain health scans, Stripe subscriptions and a support system.",
    technologies: ["React", "Firebase", "Gemini", "Cloudflare", "Stripe"],
    github: "",
    livedemo: "https://callitdns.com",
  },
  {
    title: "ThisBanana",
    image: "/assets/projects/thisbanana.jpg",
    description:
      "An AI product that shows businesses how AI tools talk about their brand. It scans a website, compares it with a competitor and writes blog content to improve visibility. Built with paid plans, scheduled scans and an admin dashboard.",
    technologies: ["React", "Node.js", "OpenAI", "Supabase", "Stripe"],
    github: "",
    livedemo: "",
  },
  {
    title: "ResumeIQ RAG",
    image: "/assets/projects/resumeiq.png",
    description:
      "An AI resume screener that scores and ranks candidates for a role, and answers plain-English questions about them. It finds the most relevant resumes first and writes answers only from those, so results stay tied to real candidate data.",
    technologies: ["Next.js", "Groq", "Hugging Face", "Tesseract.js"],
    github: "",
    livedemo: "",
  },
  {
    title: "Listenn",
    image: "/assets/projects/listenn.jpg",
    description:
      "A marketplace where artists pay to have their songs reviewed by playlist curators, who earn for each review. It has separate dashboards for artists, curators and admins, with Stripe payments, referral rewards and automatic emails.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "Stripe"],
    github: "",
    livedemo: "",
  },
  {
    title: "Review Analytics Platform",
    image: "/assets/projects/reviewanalytics.png",
    description:
      "A web-based system designed to process and analyze customer reviews for fast delivery agents. The platform provides automated and manual tagging of reviews, a React-based dashboard for analytics visualization, and role-based access control (RBAC) to manage user permissions.",
      technologies: ["React", "Express.js", "Socket.io", "MongoDB", "Tailwind"],
    github: "https://github.com/salamjillani/review-analytics",
  },
  {
    title: "PeerConnect",
    image: "/assets/projects/project-2.jpg",
    description:
      "Real-time peer-to-peer video chat application using WebRTC for high-quality audio and video streaming. Leveraged Socket.io for room-based connections and dynamic stream negotiation. Features include secure room creation, live video/audio streaming, and adaptive stream quality, ensuring a seamless and user-friendly communication experience.",
    technologies: ["React", "Express.js", "Socket.io", "WebRTC", "CSS"],
    github: "https://github.com/salamjillani/react-videochat-webrtc",
    livedemo: "",
  },
  {
    title: "ShopVille",
    image: "/assets/projects/project-5.jpg",
    description:
      "An eCommerce platform with a clean and user-friendly UI/UX for seamless product browsing and shopping. Includes advanced search, filtering options, and dynamic product displays with detailed descriptions and images. The cart management system supports easy updates and real-time price calculations, ensuring a smooth user experience across all devices.",
    technologies: [
      "React",
      "MongoDB",
      "Node.js",
      "Express.js",
      "Tailwind",
      "Framer Motion",
    ],
    github: "https://github.com/salamjillani/shopville",
    livedemo: "https://shopville.vercel.app/",
  },
  {
    title: "Object Detection-TensorFlow.js",
    image: "/assets/projects/project-1.png",
    description:
      "An object detection app using React.js and TensorFlow.js, enabling image identification with object names and confidence levels.",
    technologies: ["React", "Tensorflow.js", "Tailwind"],
    github: "https://github.com/salamjillani/objectdetection-tensorflowjs",
    livedemo: "",
  },
  {
    title: "SalamChat",
    image: "/assets/projects/project-3.jpg",
    description:
      "Real-time chat application using Socket.io for seamless communication between users. The application includes user authentication, ensuring secure access, and features such as live updates and chat room functionality for real-time message delivery and synchronization. It provides a smooth and interactive user experience, demonstrating expertise in real-time data handling",
    technologies: ["React", "Express.js", "Socket.io", "MongoDB", "Tailwind"],
    github: "https://github.com/salamjillani/salamchat-chatapp",
    livedemo: "https://salamchat.vercel.app/",
  },
  {
    title: "Saucy Spicy",
    image: "/assets/projects/project-10.jpg",
    description:
      "Saucy Spicy is a vibrant and user-friendly food ordering app designed to make discovering and enjoying meals effortless. With intuitive navigation, menu updates, and detailed meal descriptions, it ensures a smooth and engaging ordering experience. The app brings your favorite flavors right to your fingertips, making every meal an easy and enjoyable choice.",
    technologies: ["React", "Framer Motion", "Tailwind"],
    github: "https://github.com/salamjillani/saucyspicy",
    livedemo: "https://saucyspicy.vercel.app/",
  },
  {
    title: "Galaxium-Next Gen Staffing Platform",
    image: "/assets/projects/project-4.jpg",
    description:
      "Web platform designed to optimize workforce management using AI and blockchain. It aims to address challenges like skill shortages and inefficient manual processes by providing real-time workforce matching, forecasting, and data-driven insights. The platform targets industries needing scalable, automated staffing solutions.",
    technologies: ["React", "Tailwind", "Framer Motion"],
    github: "https://github.com/salamjillani/galaxium",
    livedemo: "https://galaxium.vercel.app/",
  },
  {
    title: "Squid Game",
    image: "/assets/projects/squidgame.jpg",
    description:
      "Squid Game is a web-based game that uses modern web technologies to create an interactive and visually appealing experience. The game involves players trying to reach the finish line without being detected during the 'Red Light' phases.",
    technologies: ["React", "Three.js", "Tailwind"],
    github: "https://github.com/salamjillani/squidgame",
    livedemo: "https://salamsquidgame.vercel.app/",
  },
];

export const CONTACT = {
  address: "Karachi",
  phoneNo: "+923302488872",
  email: "salamjillani@gmail.com",
};
