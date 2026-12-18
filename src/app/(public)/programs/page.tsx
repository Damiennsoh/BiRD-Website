import { TrendingUp, Heart, Leaf, Users } from 'lucide-react';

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
    </>
  );
}
