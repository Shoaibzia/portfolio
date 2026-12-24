export const profile = {
  name: "Muhammad Shoaib Zia",
  role: "Next.js Developer",
  location: "Gujrat, Pakistan",
  phone: "+92 331-5090094",
  email: "shoaibzia42@gmail.com",
  linkedin: "linkedin.com/in/muhammad-shoaib-zia-5992b820b",
  linkedinUrl: "https://www.linkedin.com/in/muhammad-shoaib-zia-5992b820b/",
  summary:
    "Next.js developer with 4 years at a web development agency. I built Next.js frontends for clients in the US and Europe, pulling content from custom WordPress backends in PHP through GraphQL. I also built standalone Next.js apps with TypeScript and Redux Toolkit. I studied electrical engineering, and I still treat every interface like a structure that has to hold weight.",
  stack: ["Next.js", "React.js", "TypeScript", "GraphQL", "WordPress", "PHP"],
  github: "github.com/Shoaibzia",
  githubUrl: "https://github.com/Shoaibzia",
};

export const skillGroups = [
  {
    code: "01",
    title: "Next.js & React",
    items: [
      "Next.js",
      "React.js",
      "Redux Toolkit",
      "Apollo Client",
      "i18next",
      "Storybook",
      "Gatsby.js",
    ],
  },
  {
    code: "02",
    title: "Headless CMS & Backend",
    items: [
      "Headless WordPress",
      "GraphQL (WPGraphQL)",
      "REST APIs",
      "PHP",
      "WordPress (Themes & Plugins)",
      "ACF Pro",
      "MySQL",
      "Typesense",
      "Node.js",
    ],
  },
  {
    code: "03",
    title: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "PHP", "HTML5", "CSS3"],
  },
  {
    code: "04",
    title: "Styling",
    items: ["Tailwind CSS", "SCSS", "Chakra UI", "MUI", "Emotion"],
  },
  {
    code: "05",
    title: "Tools",
    items: ["Git", "GitHub", "Vercel", "Webpack", "Alpine.js"],
  },
  {
    code: "06",
    title: "Specialties",
    items: [
      "WCAG Accessibility",
      "Responsive Design",
      "Lighthouse Optimisation",
      "Code Review",
      "Agile",
    ],
  },
];

export const experience = [
  {
    rev: "R1",
    date: "Jul 2022 to Jul 2026",
    role: "Full-Stack Developer",
    org: "QA Interpriser",
    location: "Pakistan",
    description: [
      "Built Next.js frontends for clients in the US and Europe, using custom WordPress backends (PHP) as a headless CMS and fetching content with WPGraphQL, or REST where it made more sense.",
      "Built reusable components for a Next.js and TypeScript alumni platform, using Redux Toolkit for state.",
      "Built Typesense search and filtered listing pages (events, news, webinars) for a nonprofit WordPress site.",
      "Wrote custom WordPress themes and plugins in PHP, with custom post types and ACF fields.",
      "Built Gatsby marketing sites for SaaS clients.",
      "Worked in existing codebases, fixing bugs and adding features.",
      "Reviewed code and helped junior developers with WordPress and React issues.",
    ],
  },
];

export const projects = [
  {
    sheet: "A-101",
    name: "Monarch-R (360Alumni)",
    category: "Alumni Engagement Platform",
    featured: true,
    url: "https://monarch-r.uat.360alumni.com/",
    stack: [
      "Next.js",
      "TypeScript",
      "Redux Toolkit",
      "Chakra UI",
      "i18next",
      "Storybook",
      "Typesense",
    ],
    description:
      "An alumni engagement platform I worked on from the early stages. I built the reusable component library, the Event and Campaign modules, and an events calendar with Typesense filtering.",
  },
  {
    sheet: "A-102",
    name: "Michigan Learning Channel",
    category: "Education Content Site",
    url: "https://michiganlearning.org",
    stack: ["Next.js", "PHP", "WPGraphQL", "ACF"],
    description:
      "Custom taxonomies and ACF content models, fetched through typed GraphQL queries.",
  },
  {
    sheet: "A-103",
    name: "MACAN",
    category: "Education Content Site",
    url: "https://midacan.org/",
    stack: ["Next.js", "PHP", "WPGraphQL", "ACF"],
    description:
      "Built on the same headless WordPress setup, with custom taxonomies and ACF content.",
  },
  {
    sheet: "A-104",
    name: "BPA",
    category: "Nonprofit Site",
    url: "https://bpa.org",
    stack: ["Next.js", "PHP", "WPGraphQL", "Typesense", "ACF"],
    description:
      "Custom ACF blocks for campaigns, news and event listings, Typesense search, and accessibility fixes.",
  },
  {
    sheet: "A-105",
    name: "CPEX",
    category: "Nonprofit Site",
    url: "https://www.cpex.org",
    stack: ["Next.js", "PHP", "WPGraphQL", "Typesense"],
    description: "Headless WordPress site on the same setup as BPA.",
  },
  {
    sheet: "A-106",
    name: "PopStack",
    category: "SaaS Site",
    url: "https://popstack.ai",
    stack: ["WordPress", "PHP", "Tailwind CSS", "Swiper.js"],
    description: "Productivity SaaS site, tuned for Lighthouse performance.",
  },
  {
    sheet: "A-107",
    name: "Tracksite",
    category: "SaaS Site",
    url: "https://tracksite.dk",
    stack: ["WordPress", "PHP", "Tailwind CSS", "Swiper.js"],
    description: "Time-tracking SaaS site, tuned for Lighthouse performance.",
  },
  {
    sheet: "A-108",
    name: "Cyscale",
    category: "Marketing Site",
    url: "https://cyscale.com",
    stack: ["Gatsby.js", "React.js", "Emotion", "MUI"],
  },
  {
    sheet: "A-109",
    name: "Octue",
    category: "Marketing Site",
    url: "https://octue.com",
    stack: ["Gatsby.js", "React.js", "Emotion", "MUI"],
  },
  {
    sheet: "A-110",
    name: "Atlas One",
    category: "Marketing Site",
    url: "https://atlas.one",
    stack: ["Gatsby.js", "React.js", "Emotion", "MUI"],
  },
  {
    sheet: "A-111",
    name: "WeNote",
    category: "Marketing Site",
    url: "https://wenote.io",
    stack: ["Gatsby.js", "React.js", "Emotion", "MUI"],
  },
];

export const education = {
  degree: "BSc Electrical Engineering",
  school: "University of Gujrat",
  location: "Gujrat, Pakistan",
  years: "2018 to 2022",
};

export const languages = [
  { name: "Urdu", level: "Native" },
  { name: "English", level: "Fluent" },
  { name: "Punjabi", level: "Advanced" },
];

export const certifications = [
  {
    name: "CCNAv7: Cisco Networking",
    issuer: "Coursera",
    date: "2024",
    description:
      "Completed 8 hands-on labs covering VLAN configuration, IP addressing, routing, switching, and network troubleshooting.",
  },
  {
    name: "Final Year Project — TraceFake (Python)",
    issuer: "Virtual University of Pakistan",
    date: "2026",
    description:
      "Deepfake and misinformation detection tool leveraging machine learning techniques for media authenticity analysis.",
  },
];
