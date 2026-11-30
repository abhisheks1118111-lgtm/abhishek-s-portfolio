export interface CertificateItem {
  id: string;
  code: string;
  title: string;
  category: 'CAD & Engineering' | 'MyGov India';
  issuingOrganization: string;
  issueDate: string;
  credentialId: string;
  description: string;
  previewPlaceholderText: string;
  isPlaceholderAsset: boolean;
}

export const CERTIFICATIONS: CertificateItem[] = [
  {
    id: 'cert-fusion-360',
    code: 'CERT-01',
    title: 'Fusion 360 Certification',
    category: 'CAD & Engineering',
    issuingOrganization: '[Placeholder: Autodesk / Issuing Partner Name]',
    issueDate: '[Placeholder: Issue Date]',
    credentialId: '[Placeholder: Credential / Verification ID]',
    description:
      'Certification validating CAD modeling, assembly design, and engineering drafting fundamentals using Autodesk Fusion 360.',
    previewPlaceholderText: 'Fusion 360 Certificate Scan / PDF Preview Placeholder',
    isPlaceholderAsset: true,
  },
  {
    id: 'cert-vikas-saptah',
    code: 'CERT-02',
    title: 'Vikas Saptah Quiz Certificate',
    category: 'MyGov India',
    issuingOrganization: 'Government of Gujarat & MyGov India',
    issueDate: '[Placeholder: Issue Date]',
    credentialId: '[Placeholder: MyGov Certificate ID]',
    description:
      'Certificate awarded for participating in the Vikas Saptah Quiz organized by the Government of Gujarat in collaboration with MyGov India.',
    previewPlaceholderText: 'MyGov Vikas Saptah Certificate Preview Placeholder',
    isPlaceholderAsset: true,
  },
  {
    id: 'cert-ayurveda-innovation',
    code: 'CERT-03',
    title: 'Ayurveda Innovation for Global Health Quiz Certificate',
    category: 'MyGov India',
    issuingOrganization: 'Ministry of Ayush, All India Institute of Ayurveda & MyGov India',
    issueDate: '[Placeholder: Issue Date]',
    credentialId: '[Placeholder: MyGov Certificate ID]',
    description:
      'Certificate awarded for completing the Ayurveda Innovation for Global Health Quiz hosted on MyGov India.',
    previewPlaceholderText: 'MyGov Ayurveda Innovation Certificate Preview Placeholder',
    isPlaceholderAsset: true,
  },
  {
    id: 'cert-cyber-security',
    code: 'CERT-04',
    title: 'Cyber Security Awareness Quiz Certificate',
    category: 'MyGov India',
    issuingOrganization: 'Data Security Council of India, CyberDost I4C & MeitY',
    issueDate: '[Placeholder: Issue Date]',
    credentialId: '[Placeholder: MyGov Certificate ID]',
    description:
      'Certificate awarded for the Cyber Security Awareness Quiz conducted by DSCI, CyberDost (I4C), and MeitY via MyGov India.',
    previewPlaceholderText: 'MyGov Cyber Security Awareness Certificate Preview Placeholder',
    isPlaceholderAsset: true,
  },
];
