import Link from 'next/link';

export function CTASection() {
  return (
    <section className="py-20 bg-birds-green-dark text-white">
      <div className="container-custom text-center max-w-3xl">
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">Together for a Resilient Builsa South</h2>
        <p className="text-lg text-gray-200 mb-8">
          When we empower a community to protect its children and care for its land, we secure sustainable development for generations.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/donate" className="btn-secondary">Support Our Work</Link>
          <Link href="/contact" className="bg-white/10 backdrop-blur border-2 border-white text-white hover:bg-white hover:text-birds-green-dark font-semibold px-6 py-3 rounded-lg transition">
            Get in Touch
          </Link>
        </div>
      </div>
    </section>
  );
}
