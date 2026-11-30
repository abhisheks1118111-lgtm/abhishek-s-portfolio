export interface ProjectItem {
  id: string;
  slug: string;
  code: string;
  title: string;
  category: 'Software & Planning' | 'Engineering & Systems';
  status: string;
  shortSummary: string;
  overview: string;
  problemStatement: string;
  objectives: string[];
  features: string[];
  technologies: string[];
  myContribution: string;
  visualPlaceholderLabel: string;
  visualPlaceholderHint: string;
  githubUrl: string | null;
  githubPlaceholderNote: string;
  liveDemoUrl: string | null;
  liveDemoPlaceholderNote: string;
  hasPlaceholders: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'smart-grocery-planner',
    slug: 'smart-grocery-planner',
    code: 'PRJ-01',
    title: 'SMART GROCERY PLANNER',
    category: 'Software & Planning',
    status: 'Documentation in Progress (Placeholder Details)',
    shortSummary:
      'A structured grocery planning project. Full technical architecture, feature breakdown, and repository links are prepared as replaceable placeholders below.',
    overview:
      '[Placeholder: Provide a concise 2–3 sentence overview describing the purpose, target users, and engineering/software scope of Smart Grocery Planner.]',
    problemStatement:
      '[Placeholder: Describe the specific household or retail planning inefficiency that Smart Grocery Planner addresses.]',
    objectives: [
      '[Placeholder: Objective 1 — e.g., streamline item organization and shopping list preparation]',
      '[Placeholder: Objective 2 — e.g., reduce food waste or redundant purchases through structured tracking]',
      '[Placeholder: Objective 3 — e.g., deliver an accessible, intuitive planning workflow]',
    ],
    features: [
      '[Placeholder: Feature 1 — Add verified core application feature]',
      '[Placeholder: Feature 2 — Add verified inventory / budgeting / categorization capability]',
      '[Placeholder: Feature 3 — Add verified user workflow or automation detail]',
    ],
    technologies: [
      '[Placeholder: Frontend / UI Technology]',
      '[Placeholder: Backend / Programming Language]',
      '[Placeholder: Database / Storage / Tools]',
    ],
    myContribution:
      '[Placeholder: Specify your exact individual role — e.g., UI design in Figma, core logic implementation, testing, or documentation.]',
    visualPlaceholderLabel: 'SMART GROCERY PLANNER — VISUAL DEMONSTRATION SLOT',
    visualPlaceholderHint:
      'Replaceable placeholder for UI screens, architecture diagram, or workflow screenshots in src/data/projects.ts.',
    githubUrl: null,
    githubPlaceholderNote:
      '[Placeholder: GitHub repository URL for Smart Grocery Planner — GitHub profile: github.com/abhisheks1118111-lgtm]',
    liveDemoUrl: null,
    liveDemoPlaceholderNote:
      '[Placeholder: Live demo URL — add deployed link once hosted]',
    hasPlaceholders: true,
  },
  {
    id: 'smart-parking-assistant-system',
    slug: 'smart-parking-assistant-system',
    code: 'PRJ-02',
    title: 'SMART PARKING ASSISTANT SYSTEM',
    category: 'Engineering & Systems',
    status: 'Documentation in Progress (Placeholder Details)',
    shortSummary:
      'An engineering-oriented smart parking assistant project. Technical specifications, hardware/software stack, and contribution details use clearly marked placeholders.',
    overview:
      '[Placeholder: Provide a concise 2–3 sentence overview explaining how Smart Parking Assistant System assists drivers or facility operators.]',
    problemStatement:
      '[Placeholder: Describe the parking congestion, slot detection, or vehicle guidance challenge solved by this system.]',
    objectives: [
      '[Placeholder: Objective 1 — e.g., detect or indicate parking slot availability accurately]',
      '[Placeholder: Objective 2 — e.g., improve vehicle entry/positioning assistance and space utilization]',
      '[Placeholder: Objective 3 — e.g., build a reliable, cost-effective prototype]',
    ],
    features: [
      '[Placeholder: Feature 1 — Add verified sensing / detection / guidance feature]',
      '[Placeholder: Feature 2 — Add verified indicator / dashboard / alert mechanism]',
      '[Placeholder: Feature 3 — Add verified hardware or software integration detail]',
    ],
    technologies: [
      '[Placeholder: Microcontroller / Hardware Platform]',
      '[Placeholder: Sensors / Circuit Simulation / CAD Tools]',
      '[Placeholder: Programming Language / Software Stack]',
    ],
    myContribution:
      '[Placeholder: Specify your exact individual contribution — e.g., circuit design, simulation, CAD enclosure in Fusion 360, embedded logic, or testing.]',
    visualPlaceholderLabel: 'SMART PARKING ASSISTANT SYSTEM — SCHEMATIC / DEMO SLOT',
    visualPlaceholderHint:
      'Replaceable placeholder for hardware prototype photos, circuit schematic, or Fusion 360 CAD renders.',
    githubUrl: null,
    githubPlaceholderNote:
      '[Placeholder: GitHub repository URL for Smart Parking Assistant System — GitHub profile: github.com/abhisheks1118111-lgtm]',
    liveDemoUrl: null,
    liveDemoPlaceholderNote:
      '[Placeholder: Live demo / video walkthrough URL — add once available]',
    hasPlaceholders: true,
  },
];
