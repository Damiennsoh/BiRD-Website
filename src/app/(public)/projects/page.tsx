import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { getProjects } from '@/lib/projects';

export const dynamic = 'force-dynamic';

export default async function ProjectsPage() {
  const projects = await getProjects();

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
                  {projects.map((project, index) => (
                    <tr key={project.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="p-4 font-medium text-birds-green-dark">
                        <Link href={`/projects/${project.slug}`} className="hover:text-birds-green hover:underline">
                          {project.title}
                        </Link>
                      </td>
                      <td className="p-4 text-gray-600">{project.focus}</td>
                      <td className="p-4">
                        <Badge variant={project.status === 'Executed' ? 'success' : 'warning'}>{project.status}</Badge>
                      </td>
                    </tr>
                  ))}
                  {projects.length === 0 && (
                    <tr>
                      <td colSpan={3} className="p-8 text-center text-gray-600">
                        Projects will appear here once they are added in the admin dashboard.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
