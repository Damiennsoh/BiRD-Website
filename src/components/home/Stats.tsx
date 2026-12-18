const stats = [
  { value: '70+', label: 'communities reached' },
  { value: '70%', label: 'women representation in S4T' },
  { value: '100%', label: 'community-led ownership' },
];

export function Stats() {
  return (
    <section className="bg-birds-teal py-14 text-white">
      <div className="container-custom grid gap-8 text-center sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label}>
            <div className="font-display text-4xl font-bold md:text-5xl">{stat.value}</div>
            <div className="mt-2 text-sm text-white/80 md:text-base">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
