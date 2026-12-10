// The extra bit that unfolds under a card's "+".
export type Extra = { label: string; text: string };

export type ExperienceV3 = {
  id: string;
  name: string;
  role: string;
  dates: string;
  logo: { src: string; alt: string };
  // The big number on the left, with a short line under it.
  stat?: { value: string; label: string }; // not shown right now; folded into summary
  // One or two sentences, no bullets.
  summary: string;
  stack: string[];
  link?: string;
  linkLabel?: string; // text shown for the link; defaults to the URL
  // Leave out to hide the "+".
  extra?: Extra;
};

// Newest first.
export const experiencesV3: ExperienceV3[] = [
  {
    id: "linkedin",
    name: "LinkedIn",
    role: "SWE Intern",
    dates: "May – Aug 2026",
    logo: { src: "/assets/experiences/LinkedIn_icon.svg.webp", alt: "LinkedIn logo" },
    stat: { value: "21.9%", label: "better account-conversion ranking" },
    summary:
      "Built GNN-based foundation models that power account-level recommendations for LinkedIn's Sales team, improving account-conversion ranking by 21.9%. Served the model on TensorFlow-based production infra and Apache Airflow.",
    stack: ["Graph Neural Networks", "TensorFlow", "Apache Airflow", "Recommender Systems"],
    extra: {
      label: "There’s more!",
      text: "Top-10 intern on the Summer Intern Leaderboard – took home Meta Ray-Bans!",
    },
  },
  {
    id: "innovius",
    name: "Innovius Capital",
    role: "FDE Intern @ $150M VC",
    dates: "Aug – Jan 2026",
    logo: { src: "/assets/experiences/innovius_capital_logo.jpeg", alt: "Innovius Capital logo" },
    stat: { value: "~78%", label: "less time spent on research" },
    summary:
      "Built autonomous research agents that handle intro-call prep, diligence, and memo drafting, cutting time spent on research by ~78%, plus an LLM pipeline that classified 55k startups by product and end market. Also cut core platform latency by 72% (11s → 3s) by moving data to PostgreSQL and caching startup and VC records on the frontend using Zustand.",
    stack: ["LangChain", "Agent Orchestration", "OpenAI GPT-4o", "Beautiful Soup", "PostgreSQL", "React", "Next.js"],
    extra: {
      label: "There’s more!",
      text: "Outside work, I became a SoulCycle warrior, filled my coffee-shop passport (shoutout Caffe Trieste and Sightglass), went hiking with Bay Area Yellow Jackets for Thanksgiving, and watched Fleet Week from a rooftop with my team. 10/10 will do it again 🌉",
    },
  },
  {
    id: "sahey",
    name: "SAHEY",
    role: "Subtle Assistive Hardware for Emergency Yielding",
    dates: "Jan – May 2026",
    logo: { src: "/assets/experiences/gt_coc_icon.jpeg", alt: "Georgia Tech College of Computing logo" },
    stat: { value: "96.49%", label: "accuracy at under 27 ms, on a microcontroller" },
    summary:
      "Built a safety bracelet that lets women in unsafe situations discreetly call for help by saying “Scarlet”. It then sends their contacts a Google Maps link to their location. My first foray into embedded systems: I trained its keyword-detection model to 96.49% accuracy at under 27 ms on a microcontroller using TensorFlow TinyML.",
    stack: ["TinyML", "TensorFlow", "Embedded Systems", "Microcontrollers"],
    extra: {
      label: "There’s more!",
      text: "I had an incredible team that helped with designing the form factor, companion app, and user testing. It made me realize that when you have an aligned team that pulls its weight, you can do anything.",
    },
  },
  {
    id: "yc-ai-sus",
    name: "YC AI SUS Roster",
    role: "Built for YC's AI Startup School",
    dates: "June 2025",
    logo: { src: "/assets/experiences/yc-icon.png", alt: "Y Combinator logo" },
    stat: { value: "75+", label: "sign ups" },
    summary:
      "A semantic search app for finding people attending AI Startup School by describing them in plain language, like “researchers in AI safety”. Went from idea to launch in under 48 hours. Saw 75+ signups, including Stanford PhDs, YC founders, and ex-Uber and Tesla engineers.",
    link: "https://github.com/Muskan149/YC-AI-Startup-School-Roster",
    linkLabel: "YC-AI-Startup-School-Roster",
    stack: ["React", "TypeScript", "FastAPI", "Supabase", "PostgreSQL", "Pinecone", "Semantic Search"],
  },
];
