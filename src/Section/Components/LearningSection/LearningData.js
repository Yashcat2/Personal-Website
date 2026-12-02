import cisco from '../../../Assests/Learning/cisco.png'
import p2 from '../../../Assests/Learning/p2.png'
import p1 from '../../../Assests/Learning/p1.png'
import c2 from '../../../Assests/Learning/c2.png'
import ml from '../../../Assests/Learning/ml.png'
import m1 from '../../../Assests/Learning/m1.png'
import is2 from '../../../Assests/Learning/is2.png'

export const thmProfile = {
  username: 'YashCat',
  url: 'https://tryhackme.com/p/YashCat',
  stats: [
    { label: 'Rank', value: 'TODO' },     // e.g. Top 5%
    { label: 'Rooms', value: 'TODO' },
    { label: 'Badges', value: 'TODO' },
    { label: 'Streak', value: 'TODO' },
  ],
};

export const thmBadges = [
  // { name: 'Badge name', image: thmBadge1 },
];

export const certificates = [
  {
  title: 'Domain 2: Incident Response, Business Continuity and Disaster Recovery Concepts',
  issuer: 'ISC2',
  category: 'ISC2',
  date: 'May 2024',
  credentialUrl: '',
  image: is2,
  skills: ['Incident Response', 'Business Continuity', 'Disaster Recovery'],
},
  {
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco',
    category: 'Cybersecurity',
    date: 'July 2026',
    credentialUrl: 'https://www.credly.com/badges/1194d6da-1aed-445a-951f-59e4c2b1d60b/linked_in_profile',
    image: cisco,
    skills: ["Cyber Best Practices", "Cybersecurity", "Network Vulnerabilities", "Privacy And Data Confidentiality", "Threat Detection"],
  },
  {
    title: ' Introduction to Cybersecurity Foundations',
    issuer: 'Coursera',
    category: 'Coursera',
    date: '2023',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/verify/3GXXFP67QGQ4?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=pdf_header_button&utm_product=course',
    image: c2,
    skills: ["Network Monitoring", "Linux Commands", "General Networking", "Virtual Machines", "Cybersecurity", "Cloud Computing"],
  },
  {
  title: 'Machine Learning',
  issuer: 'Simplilearn SkillUP',
  category: 'AI & ML',
  date: 'Oct 2024',
  credentialUrl: '',
  image: ml,
  skills: ['Machine Learning'],
},
  {
    title: 'Python Basics',
    issuer: 'Coursera',
    category: 'Coursera',
    date: '2023',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/certificate/BWKQR7WQBXWY8',
    image: p1,
    skills: [],
  },
  {
    title: 'Python Functions, Files, and Dictionaries',
    issuer: 'Coursera',
    category: 'Coursera',
    date: '2023',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/certificate/WRTWBMCDTGYA',
    image: p2,
    skills: ['Python Functions', 'Files', 'and Dictionaries'],
  },

  {
    title: 'TODO: course title',
    issuer: 'University of Moratuwa',
    category: 'Other',
    date: 'TODO',
    credentialUrl: '', // see note below
    image: m1,       // use a screenshot of the certificate instead
    skills: ['Python'],
  },
  {
    title: 'Lead Yourself',            // check the exact title on the PDF
    issuer: 'Sasnaka',
    category: 'Other',
    date: 'TODO',
    credentialUrl: 'https://infrastructure.sasnaka.org/leadyourself/sp/LY_241.pdf',
    image: null,
    skills: [],
  },
  
];