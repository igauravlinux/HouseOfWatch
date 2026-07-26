import { RiHeartLine } from "react-icons/ri";
import Container from "../components/common/Container";
import ProductCard from "../components/common/ProductCard";
import EmptyState from "../components/common/EmptyState";
import useWishlist from "../hooks/useWishlist";

function Wishlist() {
  const { wishlistItems } = useWishlist();

  if (wishlistItems.length === 0) {
    return (
      <div className="py-16">
        <Container>
          <EmptyState
            icon={RiHeartLine}
            title="Your Wishlist is Empty"
            description="Save timepieces you admire by clicking the heart icon while exploring our collections."
            actionText="Discover Timepieces"
            actionLink="/watches"
          />
        </Container>
      </div>
    );
  }

  return (
    <div className="py-12">
      <Container>
        <h1 className="text-3xl sm:text-5xl font-light text-white mb-10 tracking-tight">
          Saved Wishlist ({wishlistItems.length})
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistItems.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </div>
  );
}

export default Wishlist;
