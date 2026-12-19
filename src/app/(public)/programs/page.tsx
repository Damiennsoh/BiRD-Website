import {
  TrendingUp,
  Heart,
  Leaf,
  Users,
  PiggyBank,
  Scale,
  Droplets,
  Sprout,
  BarChart3,
  HeartHandshake,
  GraduationCap,
  ShieldCheck,
  Brain,
  Briefcase,
  Sparkles,
} from 'lucide-react';

const programs = [
  {
    icon: TrendingUp,
    title: 'Savings for Transformation (S4T)',
    desc: 'Empowering rural women to pool modest savings, access capital, and build sustainable micro-enterprises. Digital tools like DreamSave bring financial literacy and transparency to village savings groups.',
    outcomes: ['500+ individuals mobilized', '70% women representation', '800+ groups formed'],
  },
  {
    icon: Heart,
    title: 'Child Protection & Education',
    desc: 'Mobilizing Community Child Protection Committees (CCPCs) and running Child/School Clubs focused on reading and extra-curricular activities to combat school dropouts and child labor.',
    outcomes: ['CCPC training', 'School retention advocacy', 'Child rights protection'],
  },
  {
    icon: Leaf,
    title: 'Eco-Agriculture & WASH',
    desc: 'Training smallholder farmers in conservation farming and organic compost. Mobilizing communities for CLTS to achieve Open Defecation Free (ODF) status and protect safe water points.',
    outcomes: ['Soil restoration', 'Climate resilience', 'ODF communities'],
  },
  {
    icon: Users,
    title: 'Inclusive Livelihoods (PWD Support)',
    desc: 'Advocating for channeling the 3% DACF and donor resources into structured business support, skills training, and seed capital for Persons with Disabilities.',
    outcomes: ['Skills training', 'Seed capital', 'Market linkage'],
  },
];

const focusAreas = [
  { icon: PiggyBank, label: 'Rural Financial Literacy' },
  { icon: Scale, label: 'Gender Advocacy' },
  { icon: Droplets, label: 'Water and Sanitation' },
  { icon: Sprout, label: 'Agric & Food Security' },
  { icon: BarChart3, label: 'Data Collection & Analysis' },
  { icon: HeartHandshake, label: 'Women Empowerment' },
  { icon: GraduationCap, label: 'Education Needs' },
  { icon: ShieldCheck, label: 'Child Protection & Rights' },
  { icon: Brain, label: 'Mental Health' },
  { icon: Briefcase, label: 'Business Development Training' },
];

export default function ProgramsPage() {
  return (
    <>
      <section className="bg-birds-cream py-16">
        <div className="container-custom">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-birds-green-dark mb-4">Our Programs</h1>
          <p className="text-lg text-gray-700 max-w-2xl">Four strategic pillars driving community-led development across Builsa South.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom grid md:grid-cols-2 gap-8">
          {programs.map((p) => (
            <div key={p.title} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
              <div className="w-14 h-14 bg-birds-green/10 rounded-xl flex items-center justify-center mb-6">
                <p.icon className="text-birds-green" size={28} />
              </div>
              <h3 className="font-display text-2xl font-bold text-birds-green-dark mb-3">{p.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{p.desc}</p>
              <ul className="space-y-2">
                {p.outcomes.map((o) => (
                  <li key={o} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="w-1.5 h-1.5 bg-birds-gold rounded-full" /> {o}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-birds-cream py-16">
        <div className="container-custom">
          <p className="eyebrow"><Sparkles size={14} aria-hidden="true" /> What we focus on</p>
          <h2 className="mt-4 font-display text-3xl md:text-4xl font-bold text-birds-green-dark mb-4">Our Focus Areas</h2>
          <p className="text-lg text-gray-700 max-w-2xl mb-10">
            Ten interconnected focus areas guiding our work across Builsa South and beyond.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {focusAreas.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-birds-green/10 bg-white p-5 text-center shadow-sm transition hover:border-birds-green/30 hover:shadow-md"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-birds-green/10">
                  <Icon className="text-birds-green" size={22} aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold leading-snug text-birds-green-dark">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
