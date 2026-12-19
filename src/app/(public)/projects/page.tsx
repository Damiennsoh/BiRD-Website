import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { projects as projectDetails } from '@/lib/projects';

const projects = [
  { title: 'S4T Group Training', focus: 'Community Banking & Savings', status: 'Executed' },
  { title: 'Youth Impact (YEIC)', focus: 'Entrepreneurship & Fintech', status: 'Executed' },
  { title: 'Child/School Clubs', focus: 'Reading & Extra-Curricular', status: 'Executed' },
  { title: 'Community Dialogue', focus: 'Environment & Land Equity', status: 'Planned' },
  { title: 'Green Flame Builsa', focus: 'Energy Efficient Stoves', status: 'Planned' },
  { title: 'Vocational Excellence', focus: 'Certified TVET Skills', status: 'Planned' },
];

export default function ProjectsPage() {
  return (
    <>
      <section className="bg-birds-cream py-16">
        <div className="container-custom">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-birds-green-dark mb-4">Projects & Impact</h1>
          <p className="text-lg text-gray-700 max-w-2xl">Our portfolio of executed and planned interventions.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-custom">
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-birds-green-dark text-white">
                  <tr>
                    <th className="text-left p-4 font-semibold">Project</th>
                    <th className="text-left p-4 font-semibold">Focus Area</th>
                    <th className="text-left p-4 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((p, i) => {
                    const detail = projectDetails.find((project) => project.title === p.title);
                    return (
                      <tr key={p.title} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="p-4 font-medium text-birds-green-dark">
                          {detail ? (
                            <Link href={`/projects/${detail.slug}`} className="hover:text-birds-green hover:underline">
                              {p.title}
                            </Link>
                          ) : (
                            p.title
                          )}
                        </td>
                        <td className="p-4 text-gray-600">{p.focus}</td>
                        <td className="p-4">
                          <Badge variant={p.status === 'Executed' ? 'success' : 'warning'}>{p.status}</Badge>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
