export interface ExperienceItem {
  id: string;
  code: string;
  role: string;
  organization: string;
  period: string;
  category: 'Leadership' | 'Media & PR' | 'Convention & Events';
  summary: string;
  focusAreas: string[];
  eventContext?: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'iste-vice-chair',
    code: 'EXP-01',
    role: 'Vice Chairperson',
    organization: 'ISTE Student Chapter MBCET',
    period: 'Current Leadership Role',
    category: 'Leadership',
    summary:
      'Serving in executive student chapter leadership, supporting technical student initiatives, team coordination, and chapter operations at MBCET.',
    focusAreas: ['Executive Leadership', 'Team Coordination', 'Student Chapter Operations'],
  },
  {
    id: 'kombans-deputy-leader',
    code: 'EXP-02',
    role: 'Deputy Leader',
    organization: 'KOMBANS FANATICS',
    period: 'Leadership Role',
    category: 'Leadership',
    summary:
      'Supporting collective leadership, peer coordination, and collaborative organization within KOMBANS FANATICS.',
    focusAreas: ['Collaborative Leadership', 'Team Mobilization', 'Organizational Support'],
  },
  {
    id: 'nss-media-head',
    code: 'EXP-03',
    role: 'Media Team Head',
    organization: 'NSS MBCET',
    period: 'Leadership & Media Role',
    category: 'Media & PR',
    summary:
      'Leading the media team for NSS MBCET, overseeing visual communication, event documentation, and creative media coordination.',
    focusAreas: ['Media Management', 'Visual Communication', 'Event Documentation'],
  },
  {
    id: 'iste-pr-media-head',
    code: 'EXP-04',
    role: 'Former PR & Media Head',
    organization: 'ISTE Student Chapter MBCET',
    period: 'Previous Tenure',
    category: 'Media & PR',
    summary:
      'Managed public relations, promotional creatives, and media outreach for student chapter programs and initiatives at MBCET.',
    focusAreas: ['Public Relations', 'Creative Direction', 'Outreach & Communication'],
  },
  {
    id: 'nexora-core-team',
    code: 'EXP-05',
    role: 'Core Team Member',
    organization: "NEXORA'26",
    period: '2026',
    category: 'Convention & Events',
    eventContext: 'ISTE Annual Student State Convention 2026, hosted by ISTE MBCET Student Chapter',
    summary:
      "Contributed as part of the core organizing team for NEXORA'26 — the ISTE Annual Student State Convention 2026 hosted by the ISTE MBCET Student Chapter.",
    focusAreas: ['Event Coordination', 'Cross-Team Collaboration', 'State Convention Execution'],
  },
];
