export interface NavLinkItem {
  label: string;
  href: string;
}

export type HeroPillarKey = 'explore' | 'connect' | 'create';

export interface HeroPillarConfig {
  label: string;
  summary: string;
  primaryTilt: number;
  secondaryTilt: number;
}

export interface LearningPrinciple {
  index: string;
  title: string;
  body: string;
}

export interface ThemeItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  whatItLooksLike: readonly string[];
}

export interface TrendingTrack {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  exampleBuild: string;
  span: 'wide' | 'narrow';
}

export interface AudienceGroup {
  role: string;
  note: string;
}

export const NAV_LINKS: readonly NavLinkItem[] = [
  { label: 'What is it', href: '#what-is-dev-orbit' },
  { label: 'Themes', href: '#themes' },
  { label: 'Tracks', href: '#whats-trending' },
  { label: 'Who joins', href: '#who-should-join' },
] as const;

export const FOOTER_LINKS: readonly NavLinkItem[] = [
  ...NAV_LINKS,
  { label: 'Waitlist', href: '#waitlist' },
] as const;

export const HERO_PILLARS: Record<HeroPillarKey, HeroPillarConfig> = {
  explore: {
    label: 'Explore',
    summary: 'Live model teardowns & honest AI conversations across Pakistan',
    primaryTilt: -28,
    secondaryTilt: 32,
  },
  connect: {
    label: 'Connect',
    summary: 'University & entrance students in one room—zero gatekeeping',
    primaryTilt: -14,
    secondaryTilt: 46,
  },
  create: {
    label: 'Create',
    summary: 'Weekend builds, campus prototypes & open student demos',
    primaryTilt: -38,
    secondaryTilt: 22,
  },
};

export const TRENDING_TOPICS: readonly string[] = [
  'AI Agents & Tool Use',
  'Open-Weight Models',
  'Multimodal Systems',
  'Design × Engineering',
  'Weekend Micro-Builds',
  'Local Inference on Laptops',
  'AI Policy & Ethics',
  'Pakistani Campus Tools',
  'Reasoning & Evaluation',
  'Creative Coding',
] as const;

export const CURIOSITY_STARTERS = [
  'AI agents & workflows',
  'Building my first app',
  'Open-source models',
  'Design & UX for AI',
  'AI in my major',
  'Weekend builds',
  'Entrance / Pre-uni prep',
] as const;

export type CuriosityStarter = (typeof CURIOSITY_STARTERS)[number];

export const LEARNING_PRINCIPLES: readonly LearningPrinciple[] = [
  {
    index: '01',
    title: 'Drop the solo grind',
    body: 'Watching tutorials alone in a hostel room creates the illusion of progress. Explaining a rough idea to another student in five minutes is what makes it actually click.',
  },
  {
    index: '02',
    title: 'Cross-campus perspective',
    body: 'A CS student at FAST, a designer at NCA or LUMS, an engineer at NUST, and an A-Level student preparing for entrance tests each notice different breakthroughs in the same tool.',
  },
  {
    index: '03',
    title: 'Momentum beats perfection',
    body: 'Imposter syndrome thrives in silence. Low-stakes demos and weekly curiosity loops turn “I don’t know where to start” into real confidence before graduation.',
  },
] as const;

export const THEMES: readonly ThemeItem[] = [
  {
    id: 'explore',
    index: '01',
    title: 'Explore',
    subtitle: 'AI and emerging tech',
    description:
      'Break down how new models, tools, and systems actually work—what they do well, where they fail, and what’s worth paying attention to beyond headlines.',
    whatItLooksLike: [
      'Live tool teardowns: testing new releases together instead of skimming hype threads',
      'Plain-English paper read-throughs anyone can follow',
      'Honest discussions about limits, bias, and real problems worth solving in Pakistan',
    ],
  },
  {
    id: 'connect',
    index: '02',
    title: 'Connect',
    subtitle: 'Students across campuses, majors, and entrance tracks',
    description:
      'Meet undergrads and incoming entrance students across Islamabad, Lahore, Karachi, Peshawar, and beyond. Good technical conversations get sharper when different backgrounds are in the room.',
    whatItLooksLike: [
      'Cross-university curiosity mixers with zero resume flexing',
      'Study and build partners matched by what you want to learn next',
      'A welcoming bridge for FSc, A-Levels, and gap-year students heading into university',
    ],
  },
  {
    id: 'create',
    index: '03',
    title: 'Create',
    subtitle: 'Ideas, experiments, and projects',
    description:
      'Turn questions into small prototypes, weekend builds, and shared studies. You don’t need a startup pitch—just something you want to test with other people.',
    whatItLooksLike: [
      'Low-pressure weekend micro-builds focused on shipping one real idea',
      'Open demo nights where half-finished experiments are celebrated',
      'Small student teams collaborating across code, design, and research',
    ],
  },
] as const;

export const TRENDING_TRACKS: readonly TrendingTrack[] = [
  {
    id: 'agents',
    index: '01',
    title: 'AI Agents & Tool Use',
    tagline: 'Move past single prompts into software that plans and acts.',
    description:
      'Break down how modern agents call APIs, inspect files, verify outputs, and fail in real environments—then build small, reliable workflows together.',
    exampleBuild: 'Example session: Live teardown of a multi-step study & research assistant',
    span: 'wide',
  },
  {
    id: 'open-models',
    index: '02',
    title: 'Open-Weight & Local Models',
    tagline: 'Understand what happens under the hood on your own laptop.',
    description:
      'Run quantized models locally without expensive API bills, compare reasoning traces, and see how fine-tuning and retrieval actually behave.',
    exampleBuild: 'Example session: Running fast open models on student hardware',
    span: 'narrow',
  },
  {
    id: 'interfaces',
    index: '03',
    title: 'Human-Centered AI Design',
    tagline: 'Not every product should be a chat window.',
    description:
      'Pair designers and engineers to rethink interfaces, Urdu & multilingual workflows, latency, and trust—exploring how tools feel when real people use them.',
    exampleBuild: 'Example session: Redesigning a clunky prompt box into a tactile canvas',
    span: 'narrow',
  },
  {
    id: 'cross-major',
    index: '04',
    title: 'AI Across Every Discipline',
    tagline: 'Where technology meets healthcare, finance, policy, and campus life.',
    description:
      'The most interesting problems live outside CS departments. Explore real applications across Pakistani industries alongside students from every major.',
    exampleBuild: 'Example session: Cross-major roundtable on AI in science, business, and law',
    span: 'wide',
  },
] as const;

export const AUDIENCE_GROUPS: readonly AudienceGroup[] = [
  {
    role: 'Beginners',
    note: 'You’ve tried a few AI tools or read a few articles and want a clear, welcoming place to learn the fundamentals—no coding background required.',
  },
  {
    role: 'Entrance & pre-university students',
    note: 'Preparing for NET, ECAT, MDCAT, SAT, FSc, or A-Levels? Join early, meet current university seniors, and start exploring real technology before semester one.',
  },
  {
    role: 'Builders',
    note: 'You like shipping side projects, testing APIs, or writing code, and want sharp peers across Pakistani campuses to trade feedback and build with.',
  },
  {
    role: 'Designers',
    note: 'You think about interfaces, workflows, and how people actually interact with new technology—not just what runs under the hood.',
  },
  {
    role: 'Researchers & curious majors',
    note: 'Studying humanities, business, medicine, law, or sciences—and curious how fast-moving AI touches your field and research.',
  },
] as const;
