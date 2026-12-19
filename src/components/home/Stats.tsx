const stats = [
  { value: '70+', label: 'communities reached' },
  { value: '1500+', label: 'individuals mobilized' },
  { value: '800+', label: 'S4T groups formed' },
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
