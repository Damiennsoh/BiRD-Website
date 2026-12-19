export interface ProjectSection {
  heading: string;
  body: string;
}

export interface Project {
  slug: string;
  title: string;
  focus: string;
  status: 'Executed' | 'Planned';
  /** Short caption shown on the homepage feature card. */
  caption: string;
  /** One or two sentence introduction shown at the top of the project page. */
  summary: string;
  /** Index of the gallery photo used for this project's feature image. */
  imageIndex: number;
  highlights: string[];
  sections: ProjectSection[];
}

export const projects: Project[] = [
  {
    slug: 's4t-group-training',
    title: 'S4T Group Training',
    focus: 'Community Banking & Savings',
    status: 'Executed',
    caption:
      'Village savings groups giving rural women access to capital and financial confidence.',
    summary:
      'Savings for Transformation (S4T) mobilises rural women into village savings and loan groups, turning modest weekly contributions into capital for small businesses, school fees and household resilience.',
    imageIndex: 3,
    highlights: ['500+ individuals mobilized', '70% women representation', '800+ groups formed', 'DreamSave digital tools'],
    sections: [
      {
        heading: 'How it works',
        body: 'Groups of between 15 and 25 members meet weekly to save together, lend from a common fund and share the interest earned. Members set their own rules, elect their own leaders and build a track record of trust that mirrors a community-owned bank.',
      },
      {
        heading: 'Digital tools',
        body: 'DreamSave and other simple digital tools record contributions and loans, bringing transparency and financial literacy to each group. Members can see their savings grow in real time and gain confidence with formal finance.',
      },
      {
        heading: 'Why it matters',
        body: 'With accessible capital, women start and grow small enterprises, pay school fees and cushion their households against shocks. The savings habit spreads, strengthening the wider local economy of Builsa South.',
      },
    ],
  },
  {
    slug: 'youth-impact-yeic',
    title: 'Youth Impact (YEIC)',
    focus: 'Entrepreneurship & Fintech',
    status: 'Executed',
    caption:
      'Equipping young people with entrepreneurship and digital-finance skills to build businesses at home.',
    summary:
      'Youth Impact (YEIC) works with young people in Builsa South on entrepreneurship, financial literacy and fintech so they can start and grow enterprises without leaving their communities.',
    imageIndex: 4,
    highlights: ['Entrepreneurship training', 'Fintech & digital literacy', 'Business mentorship'],
    sections: [
      {
        heading: 'The challenge',
        body: 'Many young people in rural Builsa South see migration as their only route to opportunity. Youth Impact meets that challenge by making the skills and support they need available locally.',
      },
      {
        heading: 'What we do',
        body: 'Participants work through practical entrepreneurship training, learn to use digital and fintech tools for payments and record-keeping, and are matched with mentors who walk with them as their businesses take shape.',
      },
      {
        heading: 'Looking ahead',
        body: 'The goal is a growing cohort of youth-led enterprises that create jobs and keep skills and talent rooted in the district.',
      },
    ],
  },
  {
    slug: 'child-school-clubs',
    title: 'Child/School Clubs',
    focus: 'Reading & Extra-Curricular',
    status: 'Executed',
    caption: 'Child and school clubs that keep children reading, learning and protected.',
    summary:
      'Child/School Clubs bring reading and extra-curricular activities into schools while Community Child Protection Committees (CCPCs) work to prevent dropout and child labour.',
    imageIndex: 5,
    highlights: ['CCPC training', 'Reading & school clubs', 'Dropout advocacy', 'Child rights protection'],
    sections: [
      {
        heading: 'Why clubs',
        body: 'Child and school clubs make reading and extra-curricular activities part of the school week, keeping children engaged and motivated to stay in class.',
      },
      {
        heading: 'Community Child Protection Committees',
        body: 'CCPCs are trained to identify and respond to risks facing children, advocate for school retention and speak up for child rights within their own communities.',
      },
      {
        heading: 'Impact',
        body: 'Together the clubs and committees work to reduce school dropout and child labour, giving children in Builsa South a safer, more consistent path through education.',
      },
    ],
  },
];

/** Projects highlighted on the homepage — the executed interventions. */
export const featuredProjects = projects.filter((project) => project.status === 'Executed');

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
