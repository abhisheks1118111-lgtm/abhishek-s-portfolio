export interface AchievementItem {
  id: string;
  type: 'Sports Achievement' | 'Quiz Achievement';
  badge: string;
  title: string;
  issuer: string;
  eventOrContext: string;
  date: string;
  highlight?: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ktu-kabaddi-2026',
    type: 'Sports Achievement',
    badge: '2nd Runner Up',
    title: 'A Zone Inter-Collegiate Kabaddi Tournament 2026–2027',
    issuer: 'APJ Abdul Kalam Technological University',
    eventOrContext: 'Inter-Collegiate University Athletics & Team Competition',
    date: '15 September 2026',
    highlight: '2nd Runner Up',
  },
  {
    id: 'vikas-saptah-quiz',
    type: 'Quiz Achievement',
    badge: 'National Quiz',
    title: 'Vikas Saptah Quiz',
    issuer: 'Government of Gujarat and MyGov India',
    eventOrContext: 'MyGov India National Participation & Awareness Quiz',
    date: 'Verified Participation / Certificate Record',
  },
  {
    id: 'ayurveda-innovation-quiz',
    type: 'Quiz Achievement',
    badge: 'National Quiz',
    title: 'Ayurveda Innovation for Global Health Quiz',
    issuer: 'Ministry of Ayush, All India Institute of Ayurveda and MyGov India',
    eventOrContext: 'MyGov India National Awareness & Innovation Quiz',
    date: 'Verified Participation / Certificate Record',
  },
  {
    id: 'cyber-security-quiz',
    type: 'Quiz Achievement',
    badge: 'Cyber Awareness',
    title: 'Cyber Security Awareness Quiz',
    issuer: 'Data Security Council of India, CyberDost I4C and MeitY',
    eventOrContext: 'National Cyber Safety & Digital Awareness Initiative',
    date: 'Verified Participation / Certificate Record',
  },
];
