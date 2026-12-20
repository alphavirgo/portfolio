import { Users, Medal, Home, Mic, HandHeart, Sparkles, PenLine, Camera, Heart, type LucideIcon } from 'lucide-react';

export const EMAIL = 'faizaahmad2000@gmail.com';

// PHOTOS: put images in /public/photos and set paths like '/photos/hero.jpg'. Empty = placeholder frame.
export const PHOTOS = { hero: '/photos/hero.jpeg', g1: '/photos/hg1.jpeg', g2: '/photos/hg2.jpeg', g3: '/photos/hg3.jpeg' };

// SOCIALS: paste the real profile URLs. Empty = "link coming soon".
export const SOCIALS = [
  { name: 'Instagram', url: 'https://www.instagram.com/cortisol_core?cnvx=MTRtOGJwd3h3c3Rkeg==' },
  { name: 'Facebook', url: 'https://www.facebook.com/share/1AHt1GkjDv/' },
];

export const NAV = [
  { label: 'Overview', href: '#hero' }, { label: 'Story', href: '#story' }, { label: 'Journey', href: '#journey' },
  { label: 'Leadership', href: '#leadership' }, { label: 'Skills', href: '#skills' },
  { label: 'Engagement', href: '#engagement' }, { label: 'Reflection', href: '#reflection' },
];

export type Cat = 'lead' | 'host' | 'create';
export const ROLES: { t: string; s: string; d: string; c: Cat; Icon: LucideIcon }[] = [
  { t: 'PBL Group Leader', s: 'Leads her Problem-Based Learning group.', d: 'Coordinates teamwork and discussion within the group during MBBS PBL sessions.', c: 'lead', Icon: Users },
  { t: 'House Captain, Sports Team', s: 'Captain of the house sports team.', d: 'Leads and motivates her house team in sports activities at AJKMC.', c: 'lead', Icon: Medal },
  { t: 'House Baazigar', s: 'Member, 2nd Year.', d: 'Active member of House Baazigar in college house activities.', c: 'lead', Icon: Home },
  { t: 'AJKMC Cultural Night Host', s: 'Hosted alongside 4th Year students.', d: 'Anchored the college cultural night together with 4th Year students.', c: 'host', Icon: Mic },
  { t: 'Charity Program Host', s: "Fundraising program with orphan students' success stories.", d: 'Hosted the program where orphan students shared their educational journeys to inspire support for education.', c: 'host', Icon: HandHeart },
  { t: 'Active Participant', s: 'College and community events.', d: 'Regularly takes part in college and community programs.', c: 'host', Icon: Sparkles },
  { t: 'Poet & Creative Writer', s: 'English poetry and creative writing.', d: 'Writes English poetry and creative pieces as a lifelong passion.', c: 'create', Icon: PenLine },
  { t: 'Content Creator', s: 'Creates content on Instagram.', d: 'Shares her creative content with an online audience on Instagram.', c: 'create', Icon: Camera },
  { t: 'Social Work', s: 'Through her professional Facebook account.', d: 'Carries out social work and awareness activities via her professional Facebook account.', c: 'create', Icon: Heart },
];

export const SKILLS = [
  { t: 'Communication & Leadership', i: ['English & Urdu communication', 'Public speaking', 'Event hosting & anchoring', 'Teamwork', 'Leadership & coordination', 'Presentation skills'] },
  { t: 'Academic & Digital', i: ['Academic presentations', 'Group discussions', 'MS Word', 'PowerPoint', 'Basic internet research'] },
  { t: 'Creative Interests', i: ['English poetry writing', 'Content creation', 'Reading novels', 'Makeup artistry', 'Cooking', 'Gardening'] },
];
