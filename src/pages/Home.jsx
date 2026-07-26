import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  RiArrowRightLine,
  RiShieldCheckLine,
  RiTruckLine,
  RiExchangeDollarLine,
  RiCustomerService2Line,
} from "react-icons/ri";
import Container from "../components/common/Container";
import ProductCard from "../components/common/ProductCard";
import { SkeletonGrid } from "../components/common/Loader";
import { getFeaturedProducts, getNewArrivals, getCollections } from "../services/api";

const DEMO_FEATURED = [
  {
    id: 1,
    name: "Chronograph Royal Oak 41mm",
    brand: "Audemars Piguet",
    price: 450000,
    originalPrice: 480000,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600&q=80",
    category: "Luxury",
  },
  {
    id: 2,
    name: "Submariner Date Oystersteel",
    brand: "Rolex",
    price: 950000,
    rating: 5.0,
    imageUrl: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=80",
    category: "Diver",
  },
  {
    id: 3,
    name: "Speedmaster Professional Moonwatch",
    brand: "Omega",
    price: 620000,
    originalPrice: 650000,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&q=80",
    category: "Chronograph",
  },
  {
    id: 4,
    name: "Nautilus Self-Winding Rose Gold",
    brand: "Patek Philippe",
    price: 1850000,
    rating: 5.0,
    imageUrl: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=600&q=80",
    category: "Luxury",
  },
];

const DEMO_COLLECTIONS = [
  {
    id: "luxury",
    name: "Grand Complications",
    subtitle: "High horology masterpieces",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80",
    count: "24 Timepieces",
  },
  {
    id: "chronograph",
    name: "Racing Chronographs",
    subtitle: "Precision timing engineered for performance",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80",
    count: "18 Timepieces",
  },
  {
    id: "diver",
    name: "Deep Sea Divers",
    subtitle: "Water resistance crafted for nautical adventure",
    image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&q=80",
    count: "15 Timepieces",
  },
];

function Home() {
  const [featured, setFeatured] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [featRes, newRes, collRes] = await Promise.allSettled([
          getFeaturedProducts(),
          getNewArrivals(),
          getCollections(),
        ]);

        setFeatured(
          featRes.status === "fulfilled" && featRes.value.data?.length
            ? featRes.value.data
            : DEMO_FEATURED
        );

        setNewArrivals(
          newRes.status === "fulfilled" && newRes.value.data?.length
            ? newRes.value.data
            : DEMO_FEATURED.slice(0, 4)
        );

        setCollections(
          collRes.status === "fulfilled" && collRes.value.data?.length
            ? collRes.value.data
            : DEMO_COLLECTIONS
        );
      } catch {
        setFeatured(DEMO_FEATURED);
        setNewArrivals(DEMO_FEATURED);
        setCollections(DEMO_COLLECTIONS);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden bg-neutral-950">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1600&q=80"
            alt="Luxury Watch Background"
            className="h-full w-full object-cover opacity-25 scale-105 animate-pulse duration-10000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-transparent to-neutral-950/80" />
        </div>

        <Container className="relative z-10 py-20 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 mb-6 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-cyan-500 animate-ping" />
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-cyan-400">
              The 2026 Heritage Collection
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-white max-w-4xl mx-auto leading-[1.15]">
            TIME DEFINED BY <br />
            <span className="font-serif italic font-normal text-cyan-400 bg-gradient-to-r from-cyan-300 via-cyan-400 to-teal-500 bg-clip-text text-transparent">
              Unrivaled Craftsmanship
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed">
            Explore curated horological masterpieces from the world's most prestigious watchmakers. Authenticated, guaranteed, and delivered with distinction.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/watches"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full bg-cyan-500 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-neutral-950 transition-all duration-300 hover:bg-cyan-400 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] hover:scale-105"
            >
              Explore Collection
              <RiArrowRightLine className="h-4 w-4" />
            </Link>
            <Link
              to="/collections"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full border border-neutral-700 bg-neutral-900/60 backdrop-blur-md px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:border-cyan-500/50 hover:bg-neutral-800"
            >
              View Editions
            </Link>
          </div>
        </Container>
      </section>

      {/* Value Proposition Grid */}
      <section>
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: RiShieldCheckLine,
                title: "100% Authenticity Guarantee",
                desc: "Every watch undergoes rigorous inspection by master watchmakers.",
              },
              {
                icon: RiTruckLine,
                title: "Insured Global Express",
                desc: "Fully insured door-to-door courier shipping around the globe.",
              },
              {
                icon: RiExchangeDollarLine,
                title: "Flexible Trade-Ins",
                desc: "Competitive appraisal and trade values for pre-owned luxury pieces.",
              },
              {
                icon: RiCustomerService2Line,
                title: "Private Concierge",
                desc: "Dedicated personal horological advisor available 24/7.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="group p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800/60 backdrop-blur-sm transition-all duration-300 hover:border-cyan-500/30 hover:bg-neutral-900/80"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-500 mb-4 group-hover:scale-110 transition-transform">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="text-base font-semibold text-zinc-200 mb-1.5">{item.title}</h3>
                <p className="text-xs text-zinc-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured Products */}
      <section>
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-500/80 mb-2">
                Handpicked Excellence
              </p>
              <h2 className="text-2xl sm:text-4xl font-light text-white tracking-wide">
                Featured Timepieces
              </h2>
            </div>
            <Link
              to="/watches"
              className="inline-flex items-center gap-2 text-sm font-medium text-cyan-500 hover:text-cyan-400 transition-colors group"
            >
              View All Watches
              <RiArrowRightLine className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {loading ? (
            <SkeletonGrid count={4} />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* Featured Collections Banner */}
      <section>
        <Container>
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-500/80 mb-2">
              Curated Categories
            </p>
            <h2 className="text-2xl sm:text-4xl font-light text-white tracking-wide">
              Exquisite Collections
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {collections.map((coll) => (
              <Link
                key={coll.id}
                to={`/watches?category=${coll.id}`}
                className="group relative block h-[420px] rounded-3xl overflow-hidden border border-neutral-800/80 transition-all duration-500 hover:border-cyan-500/40 hover:shadow-2xl"
              >
                <img
                  src={coll.image}
                  alt={coll.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-8">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-400 bg-neutral-950/80 backdrop-blur-md px-3 py-1 rounded-full border border-cyan-500/30">
                    {coll.count}
                  </span>
                  <h3 className="text-2xl font-light text-white mt-4 group-hover:text-cyan-300 transition-colors">
                    {coll.name}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1 line-clamp-2">{coll.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Brand Heritage Banner */}
      <section className="relative overflow-hidden bg-neutral-900/60 border-y border-neutral-800 py-20">
        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-500">
                The House Legacy
              </span>
              <h2 className="text-3xl sm:text-5xl font-light text-white leading-tight">
                Crafting Timelessness Since 1998
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed font-light">
                House Of Watch brings together decades of horological heritage and contemporary curation. Our passion lies in connecting collectors with rare, iconic, and masterfully crafted watches that transcend generations.
              </p>
              <div className="pt-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-3 rounded-full border border-cyan-500/50 bg-cyan-500/10 px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-cyan-400 transition-all hover:bg-cyan-500 hover:text-neutral-950"
                >
                  Discover Our Story
                  <RiArrowRightLine className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="relative aspect-4/3 rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80"
                alt="Watchmaker working"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* New Arrivals Grid */}
      <section>
        <Container>
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-500/80 mb-2">
              Just Added
            </p>
            <h2 className="text-2xl sm:text-4xl font-light text-white tracking-wide">
              New Arrivals
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}

export default Home;
