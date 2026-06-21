const CLIENTS = [
  'Northwind Health', 'FinFlex', 'Lumen Labs', 'Studion', 'GrowthSEO',
  'Humain Studios', 'TechCo', 'BuildFast', 'Acme Labs', 'DevHub',
];

export function Clients() {
  const row = [...CLIENTS, ...CLIENTS];
  return (
    <section className="border-y border-border/40 bg-muted/20 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-6 text-center">
        <p className="text-sm text-muted-foreground">Companies, startups, and founders I've worked with</p>
      </div>
      <div className="relative overflow-hidden mask-fade-x">
        <div className="flex w-max animate-marquee items-center gap-14">
          {row.map((client, i) => (
            <span key={`${client}-${i}`} className="whitespace-nowrap font-display text-base font-semibold text-muted-foreground/50 hover:text-muted-foreground/80 transition-colors">
              {client}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
