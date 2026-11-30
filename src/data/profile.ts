export interface EducationEntry {
  id: string;
  institution: string;
  program: string;
  department?: string;
  status: string;
  location: string;
  notes: string;
  isPlaceholder?: boolean;
}

export const PROFILE = {
  name: 'ABHISHEK S',
  displayName: 'Abhishek S',
  logoMark: 'ABHISHEK S.',
  title: 'Electrical & Electronics Engineering Student',
  headline: 'Engineering Ideas. Building Impact.',
  intro:
    'I’m Abhishek S, an Electrical & Electronics Engineering student at MBCET, passionate about technology, creative problem-solving, engineering innovation, and collaborative leadership.',
  pillars: ['ENGINEERING', 'TECHNOLOGY', 'DESIGN', 'LEADERSHIP', 'INNOVATION'],
  institution: 'Mar Baselios College of Engineering and Technology',
  institutionShort: 'MBCET',
  department: 'Electrical & Electronics Engineering',
  academicYear: '3rd Year',
  location: 'Kerala, India',
  email: 'abhishek.s1118111@gmail.com',
  github: 'https://github.com/abhisheks1118111-lgtm',
  linkedin: 'https://www.linkedin.com/in/-abhishek-s-/',
  resumePath: '/Abhishek_S_Resume.pdf',
  heroHighlights: [
    {
      role: 'Vice Chairperson',
      organization: 'ISTE Student Chapter MBCET',
    },
    {
      role: 'Deputy Leader',
      organization: 'KOMBANS FANATICS',
    },
    {
      role: 'Media Team Head',
      organization: 'NSS MBCET',
    },
  ],
  bioParagraphs: [
    'Currently in my 3rd year pursuing Electrical & Electronics Engineering at Mar Baselios College of Engineering and Technology (MBCET) in Kerala, India, I combine foundational engineering study with practical problem-solving, circuit simulation, and software exploration using Python and C.',
    'Beyond technical coursework, I am actively engaged in CAD modeling with Autodesk Fusion 360 and digital visual communication in Figma. I enjoy bridging engineering discipline with clear, structured design across technical projects, student initiatives, and event creatives.',
    'Through key leadership and media responsibilities across the ISTE Student Chapter MBCET, NSS MBCET, NEXORA’26, and KOMBANS FANATICS, I have developed hands-on experience in team coordination, event execution, communication, and collaborative leadership.',
  ],
  educationTimeline: [
    {
      id: 'mbcet-eee',
      institution: 'Mar Baselios College of Engineering and Technology (MBCET)',
      program: 'B.Tech — Electrical & Electronics Engineering',
      department: 'Department of Electrical & Electronics Engineering',
      status: '3rd Year (Currently Pursuing)',
      location: 'Kerala, India',
      notes:
        'Core focus on Electrical & Electronics Engineering, circuit simulation, technical problem-solving, and student chapter leadership.',
      isPlaceholder: false,
    },
    {
      id: 'prior-education-placeholder',
      institution: '[Placeholder: Higher Secondary / Previous Institution]',
      program: '[Placeholder: Academic Stream & Board]',
      status: '[Placeholder: Completion Year]',
      location: 'Kerala, India',
      notes:
        '[Placeholder: Add verified prior education details here when ready — no CGPA or grades assumed.]',
      isPlaceholder: true,
    },
  ] as EducationEntry[],
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];
