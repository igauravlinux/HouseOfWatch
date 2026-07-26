import Container from "../components/common/Container";

function About() {
  return (
    <div className="py-16 space-y-20">
      <Container>
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-amber-500">
            Our Story & Heritage
          </span>
          <h1 className="text-4xl sm:text-6xl font-light text-white tracking-tight">
            About House Of Watch
          </h1>
          <p className="text-sm text-zinc-400 font-light leading-relaxed">
            Founded on a passion for fine horology, House Of Watch is India's premier destination for authenticated luxury timepieces.
          </p>
        </div>

        {/* Story Section */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-light text-white">
              Curating Time Since 1998
            </h2>
            <p className="text-sm text-zinc-400 font-light leading-relaxed">
              Every timepiece tells a story of human ingenuity, artistic mastery, and engineering perfection. At House Of Watch, we curate watches from iconic Swiss manufacture houses including Audemars Piguet, Rolex, Patek Philippe, and Omega.
            </p>
            <p className="text-sm text-zinc-400 font-light leading-relaxed">
              Our team of certified master watchmakers carefully inspects and authenticates every single watch before it enters our catalog, guaranteeing absolute confidence for collectors and enthusiasts worldwide.
            </p>
          </div>

          <div className="aspect-4/3 rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80"
              alt="Watchmaking craftsmanship"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center p-8 rounded-3xl bg-neutral-900/40 border border-neutral-800">
          {[
            { label: "Authenticated Timepieces", value: "5,000+" },
            { label: "Satisfied Collectors", value: "12,000+" },
            { label: "Global Brand Partners", value: "35+" },
            { label: "Years of Excellence", value: "28" },
          ].map((stat, i) => (
            <div key={i} className="space-y-2">
              <p className="text-3xl sm:text-5xl font-extralight text-amber-400">{stat.value}</p>
              <p className="text-xs uppercase tracking-wider text-zinc-500 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

export default About;
