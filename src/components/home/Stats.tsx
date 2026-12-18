const stats = [
  { value: '70+', label: 'Communities Reached' },
  { value: '1500+', label: 'Individuals Mobilized' },
  { value: '800+', label: 'S4T Groups Formed' },
  { value: '70%', label: 'Women Representation' },
];

export function Stats() {
  return (
    <section className="py-16 bg-birds-cream">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-4xl md:text-5xl font-bold text-birds-green mb-2">{stat.value}</div>
              <div className="text-gray-600 text-sm md:text-base">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
