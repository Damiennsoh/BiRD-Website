import { TrendingUp, Heart, Leaf } from 'lucide-react';

const pillars = [
  {
    icon: TrendingUp,
    title: 'Economic Resilience',
    description: 'Empowering women and youth through Savings for Transformation (S4T), DreamSave digital ledgers, and micro-enterprises in shea, rice, and local raw materials.',
  },
  {
    icon: Heart,
    title: 'Child Well-Being',
    description: 'Mobilizing Community Child Protection Committees (CCPCs) to combat early marriage, school dropout, and child labor in rural areas.',
  },
  {
    icon: Leaf,
    title: 'Climate & WASH',
    description: 'Promoting conservation farming, landscape restoration, bushfire control, and safe drinking water access in Open Defecation Free environments.',
  },
];

export function Pillars() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-birds-green-dark mb-4">Our Strategic Pillars</h2>
          <p className="text-gray-600">Driving community-led development through sustainable programs and interventions.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="bg-white p-8 rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="w-14 h-14 bg-birds-green/10 rounded-xl flex items-center justify-center mb-6">
                <pillar.icon className="text-birds-green" size={28} />
              </div>
              <h3 className="font-display text-xl font-bold mb-3 text-birds-green-dark">{pillar.title}</h3>
              <p className="text-gray-600 leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
