import { getSiteSettings } from '@/lib/settings';

export const dynamic = 'force-dynamic';

export default async function AboutPage() {
  const s = await getSiteSettings();

  return (
    <>
      <section className="bg-birds-cream py-16">
        <div className="container-custom max-w-3xl">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-birds-green-dark mb-4">About BiRDS</h1>
          <p className="text-lg text-gray-700">Building Lives for a Changed Living since 2018.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Rooted in Fumbisi and serving rural settlements across the Builsa South Traditional Area, BiRDS bridges community trust with structured technical partnership. We work directly with traditional leaders, women's groups, youth, smallholder farmers, and Persons with Disabilities (PWDs).
            </p>

            <div className="grid md:grid-cols-2 gap-8 my-12">
              <div className="bg-birds-green/5 p-8 rounded-2xl border-l-4 border-birds-green">
                <h3 className="font-display text-2xl font-bold text-birds-green-dark mb-3">Our Vision</h3>
                <p className="text-gray-700">
                  {s.vision_statement ||
                    'To foster sustainable, resilient communities empowered by knowledge, social innovation, and active civic engagement—where every child thrives in a peaceful, safe, and economically empowered environment.'}
                </p>
              </div>
              <div className="bg-birds-gold/10 p-8 rounded-2xl border-l-4 border-birds-gold">
                <h3 className="font-display text-2xl font-bold text-birds-green-dark mb-3">Our Mission</h3>
                <p className="text-gray-700">
                  {s.mission_statement ||
                    'To drive meaningful social change through grassroots outreach, evidence-based programs, and community-centered social work—empowering communities today while expanding our impact nationwide.'}
                </p>
              </div>
            </div>

            <h2 className="font-display text-3xl font-bold text-birds-green-dark mt-12 mb-6">Core Values</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { title: 'Honesty & Respect', desc: 'Dealing openly and truthfully, treating every person with dignity and fairness.' },
                { title: 'Transparency & Accountability', desc: 'Managing resources prudently and reporting openly on how funds are used.' },
                { title: 'Creativity', desc: 'Seeking innovative, practical, and context-appropriate solutions to rural challenges.' },
                { title: 'Gender Sensitiveness', desc: 'Ensuring equitable access for women, men, and persons with disabilities.' },
                { title: 'Participation & Sustainability', desc: 'Involving communities as active partners to build local ownership.' },
                { title: 'Child Rights', desc: 'Protecting and promoting the safety and wellbeing of children in all programs.' },
              ].map((v) => (
                <div key={v.title} className="flex gap-4">
                  <div className="w-2 bg-birds-green rounded-full shrink-0" />
                  <div>
                    <h4 className="font-semibold text-birds-green-dark mb-1">{v.title}</h4>
                    <p className="text-gray-600 text-sm">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
