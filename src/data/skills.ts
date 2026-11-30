export interface SkillItem {
  id: string;
  name: string;
  focusTag: string;
  description: string;
  iconName: 'box' | 'figma' | 'terminal' | 'cpu' | 'zap' | 'activity' | 'wrench';
}

export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'design-cad',
    code: 'CAT-01',
    title: 'Design & CAD',
    subtitle: '3D product modeling, drafting precision, and digital interface systems.',
    skills: [
      {
        id: 'fusion-360',
        name: 'Autodesk Fusion 360',
        focusTag: 'CAD & 3D Modeling',
        description:
          'Parametric component modeling, enclosure conceptualization, and engineering design workflows.',
        iconName: 'box',
      },
      {
        id: 'figma',
        name: 'Figma',
        focusTag: 'UI & Visual Design',
        description:
          'Interface layouts, event creative templates, posters, ID card systems, and structured visual assets.',
        iconName: 'figma',
      },
    ],
  },
  {
    id: 'programming',
    code: 'CAT-02',
    title: 'Programming',
    subtitle: 'Structured logic, scripting, and foundational systems programming.',
    skills: [
      {
        id: 'python',
        name: 'Python',
        focusTag: 'Scripting & Problem-Solving',
        description:
          'Algorithmic logic, utility scripting, and software prototyping for engineering and planning tasks.',
        iconName: 'terminal',
      },
      {
        id: 'c-lang',
        name: 'C',
        focusTag: 'Procedural & Embedded Logic',
        description:
          'Structured programming fundamentals, memory-aware logic, and foundational engineering computation.',
        iconName: 'cpu',
      },
    ],
  },
  {
    id: 'engineering',
    code: 'CAT-03',
    title: 'Engineering',
    subtitle: 'Core electrical principles, simulation analysis, and systematic troubleshooting.',
    skills: [
      {
        id: 'eee-core',
        name: 'Electrical and Electronics Engineering',
        focusTag: 'Core Discipline',
        description:
          'Undergraduate foundation in electrical networks, electronics, power concepts, and system fundamentals.',
        iconName: 'zap',
      },
      {
        id: 'circuit-simulation',
        name: 'Circuit simulation',
        focusTag: 'Modeling & Verification',
        description:
          'Analyzing circuit behavior, validating schematic assumptions, and testing electrical configurations.',
        iconName: 'activity',
      },
      {
        id: 'technical-problem-solving',
        name: 'Technical problem-solving',
        focusTag: 'Applied Methodology',
        description:
          'Breaking down practical engineering and operational challenges into structured, testable solutions.',
        iconName: 'wrench',
      },
    ],
  },
];
