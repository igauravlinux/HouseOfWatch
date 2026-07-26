import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { RiArrowRightLine } from "react-icons/ri";
import Container from "../components/common/Container";
import Loader from "../components/common/Loader";
import { getCollections } from "../services/api";

const COLLECTIONS = [
  {
    id: "luxury",
    name: "Grand Complications",
    description: "The pinnacle of mechanical mastery featuring tourbillons, perpetual calendars, and minute repeaters.",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80",
    itemCount: 24,
  },
  {
    id: "chronograph",
    name: "Racing Chronographs",
    description: "High-precision stopwatches engineered for motor racing legends and speed enthusiasts.",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80",
    itemCount: 18,
  },
  {
    id: "diver",
    name: "Deep Sea Explorers",
    description: "Built to endure extreme hydrostatic pressure with helium escape valves and luminous dials.",
    image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&q=80",
    itemCount: 15,
  },
  {
    id: "classic",
    name: "Heritage Dress Watches",
    description: "Slim, understated elegance designed for formal affairs and timeless everyday sophistication.",
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=800&q=80",
    itemCount: 20,
  },
];

function Collections() {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchColl = async () => {
      setLoading(true);
      try {
        const res = await getCollections();
        setCollections(res.data?.length ? res.data : COLLECTIONS);
      } catch {
        setCollections(COLLECTIONS);
      } finally {
        setLoading(false);
      }
    };
    fetchColl();
  }, []);

  return (
    <div className="py-16">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-amber-500">
            Curated Editions
          </span>
          <h1 className="text-4xl sm:text-6xl font-light text-white tracking-tight">
            Watch Collections
          </h1>
          <p className="text-sm text-zinc-400 font-light leading-relaxed">
            Discover timepieces categorized by horological category, engineering heritage, and design philosophy.
          </p>
        </div>

        {loading ? (
          <Loader text="Loading collections..." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {collections.map((item) => (
              <Link
                key={item.id}
                to={`/watches?category=${item.id}`}
                className="group relative block h-[480px] rounded-3xl overflow-hidden border border-neutral-800 transition-all duration-500 hover:border-amber-500/50 hover:shadow-[0_0_50px_rgba(201,168,76,0.15)]"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-8 space-y-3">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400 bg-neutral-900/80 border border-amber-500/30 px-3 py-1 rounded-full">
                    {item.itemCount || 20} Timepieces
                  </span>
                  <h3 className="text-3xl font-light text-white group-hover:text-amber-300 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs text-zinc-400 font-light max-w-md line-clamp-2">
                    {item.description}
                  </p>
                  <div className="pt-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-500">
                    Browse Collection <RiArrowRightLine className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}

export default Collections;
