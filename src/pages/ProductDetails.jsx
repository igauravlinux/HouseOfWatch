import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  RiShoppingBagLine,
  RiHeartLine,
  RiHeartFill,
  RiShieldCheckLine,
  RiTruckLine,
  RiRefreshLine,
  RiArrowLeftLine,
} from "react-icons/ri";
import Container from "../components/common/Container";
import StarRating from "../components/common/StarRating";
import Loader from "../components/common/Loader";
import ProductCard from "../components/common/ProductCard";
import useCart from "../hooks/useCart";
import useWishlist from "../hooks/useWishlist";
import { getProductById, getAllProducts } from "../services/api";

const MOCK_WATCH = {
  id: 1,
  name: "Chronograph Royal Oak 41mm",
  brand: "Audemars Piguet",
  price: 450000,
  originalPrice: 480000,
  rating: 4.9,
  reviewsCount: 38,
  description:
    "The Audemars Piguet Royal Oak Chronograph features an integrated stainless steel bracelet, 'Grande Tapisserie' pattern blue dial, and the self-winding Manufacture Calibre 4401. A true icon of luxury sports horology.",
  sku: "AP-RO-41-BLU",
  movement: "Self-Winding Automatic (Calibre 4401)",
  caseMaterial: "Stainless Steel",
  caseDiameter: "41 mm",
  waterResistance: "50 meters / 5 ATM",
  powerReserve: "70 hours",
  images: [
    "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80",
    "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&q=80",
    "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=80",
  ],
};

function ProductDetails() {
  const { id } = useParams();
  const { addItem: addToCart } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await getProductById(id);
        setProduct(res.data);
      } catch {
        setProduct({ ...MOCK_WATCH, id: Number(id) || 1 });
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Loader text="Loading timepiece specifications..." />
      </div>
    );
  }

  if (!product) return null;

  const wishlisted = isInWishlist(product.id);
  const images = product.images || [product.imageUrl || product.image || MOCK_WATCH.images[0]];

  return (
    <div className="py-12">
      <Container>
        {/* Back Button */}
        <Link
          to="/watches"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white mb-8 transition-colors"
        >
          <RiArrowLeftLine className="h-4 w-4" /> Back to Watches
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Gallery */}
          <div className="space-y-4">
            <div className="aspect-square rounded-3xl overflow-hidden bg-neutral-900 border border-neutral-800">
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="h-full w-full object-cover transition-all duration-500"
              />
            </div>
            {images.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-2">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`h-20 w-20 rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImage === i ? "border-cyan-500 scale-105" : "border-neutral-800 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Info */}
          <div className="space-y-6">
            {product.brand && (
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-500">
                {product.brand}
              </span>
            )}
            <h1 className="text-3xl sm:text-4xl font-light text-white leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-4">
              <StarRating rating={product.rating || 4.9} showValue />
              <span className="text-xs text-zinc-500">|</span>
              <span className="text-xs text-zinc-400">{product.reviewsCount || 38} Verified Reviews</span>
            </div>

            <div className="flex items-baseline gap-4 pt-2">
              <span className="text-3xl sm:text-4xl font-bold text-white">
                ₹{(product.price || 0).toLocaleString("en-IN")}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-zinc-500 line-through">
                  ₹{product.originalPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>

            <p className="text-sm text-zinc-400 font-light leading-relaxed">
              {product.description || MOCK_WATCH.description}
            </p>

            {/* Specs Table */}
            <div className="rounded-2xl bg-neutral-900/60 border border-neutral-800 p-5 divide-y divide-neutral-800 text-xs">
              <div className="flex justify-between py-2">
                <span className="text-zinc-500">Movement</span>
                <span className="font-medium text-zinc-200">{product.movement || MOCK_WATCH.movement}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-zinc-500">Case Material</span>
                <span className="font-medium text-zinc-200">{product.caseMaterial || MOCK_WATCH.caseMaterial}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-zinc-500">Case Diameter</span>
                <span className="font-medium text-zinc-200">{product.caseDiameter || MOCK_WATCH.caseDiameter}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-zinc-500">Water Resistance</span>
                <span className="font-medium text-zinc-200">{product.waterResistance || MOCK_WATCH.waterResistance}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4 pt-4">
              <div className="flex items-center rounded-2xl border border-neutral-800 bg-neutral-900 px-3 py-2">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 text-lg font-bold text-zinc-400 hover:text-white"
                >
                  -
                </button>
                <span className="px-4 text-sm font-semibold text-white">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3 text-lg font-bold text-zinc-400 hover:text-white"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => addToCart(product, quantity)}
                className="flex-1 inline-flex items-center justify-center gap-3 rounded-2xl bg-cyan-500 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-neutral-950 transition-all hover:bg-cyan-400 hover:scale-[1.02]"
              >
                <RiShoppingBagLine className="h-5 w-5" /> Add to Bag
              </button>

              <button
                onClick={() => toggleItem(product)}
                className="flex h-14 w-14 items-center justify-center rounded-2xl border border-neutral-800 bg-neutral-900 text-zinc-300 hover:border-cyan-500 hover:text-white transition-all"
              >
                {wishlisted ? (
                  <RiHeartFill className="h-6 w-6 text-red-500" />
                ) : (
                  <RiHeartLine className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default ProductDetails;
