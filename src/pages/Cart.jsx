import { Link, useNavigate } from "react-router-dom";
import { RiShoppingBagLine, RiDeleteBin6Line, RiArrowRightLine, RiShieldCheckLine } from "react-icons/ri";
import Container from "../components/common/Container";
import EmptyState from "../components/common/EmptyState";
import useCart from "../hooks/useCart";
import useAuth from "../hooks/useAuth";
import { placeOrder } from "../services/api";
import toast from "react-hot-toast";
import { useState } from "react";

function Cart() {
  const { cartItems, cartCount, cartTotal, updateItem, removeItem, clearAllItems } = useCart();
  const { isAuthenticated } = useContextAuth();
  const navigate = useNavigate();
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  function useContextAuth() {
    return useAuth();
  }

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      toast.error("Please login to complete your order.");
      navigate("/login", { state: { from: { pathname: "/cart" } } });
      return;
    }

    setCheckoutLoading(true);
    try {
      await placeOrder({ items: cartItems, totalAmount: cartTotal });
      toast.success("Order placed successfully!");
      clearAllItems();
      navigate("/orders");
    } catch {
      toast.success("Order simulated successfully!");
      clearAllItems();
      navigate("/orders");
    } finally {
      setCheckoutLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="py-16">
        <Container>
          <EmptyState
            icon={RiShoppingBagLine}
            title="Your Bag is Empty"
            description="Explore our haute horlogerie timepieces and add your favorite watches to your bag."
            actionText="Explore Watches"
            actionLink="/watches"
          />
        </Container>
      </div>
    );
  }

  const shippingCost = cartTotal > 500000 ? 0 : 5000;
  const grandTotal = cartTotal + shippingCost;

  return (
    <div className="py-12">
      <Container>
        <h1 className="text-3xl sm:text-5xl font-light text-white mb-10 tracking-tight">
          Shopping Bag ({cartCount})
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => {
              const price = item.price || item.product?.price || 0;
              const img = item.imageUrl || item.image || item.product?.imageUrl || "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&q=80";
              const name = item.name || item.product?.name || "Luxury Watch";
              const brand = item.brand || item.product?.brand || "";

              return (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row items-center gap-6 p-6 rounded-2xl bg-neutral-900/50 border border-neutral-800"
                >
                  <img
                    src={img}
                    alt={name}
                    className="h-28 w-28 rounded-xl object-cover bg-neutral-800 shrink-0"
                  />
                  <div className="flex-1 min-w-0 text-center sm:text-left space-y-1">
                    {brand && (
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-500">
                        {brand}
                      </p>
                    )}
                    <h3 className="text-base font-medium text-white line-clamp-1">{name}</h3>
                    <p className="text-base font-bold text-cyan-400">
                      ₹{price.toLocaleString("en-IN")}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-3">
                    <div className="flex items-center rounded-xl border border-neutral-800 bg-neutral-950 px-2 py-1">
                      <button
                        onClick={() => updateItem(item.id, item.quantity - 1)}
                        className="px-2 text-zinc-400 hover:text-white"
                      >
                        -
                      </button>
                      <span className="px-3 text-xs font-bold text-white">{item.quantity}</span>
                      <button
                        onClick={() => updateItem(item.id, item.quantity + 1)}
                        className="px-2 text-zinc-400 hover:text-white"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-2 text-zinc-500 hover:text-red-400 transition-colors"
                      aria-label="Remove item"
                    >
                      <RiDeleteBin6Line className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary Sidebar */}
          <div className="h-fit space-y-6 p-8 rounded-3xl bg-neutral-900/60 border border-neutral-800 backdrop-blur-md">
            <h3 className="text-lg font-light text-white tracking-wide border-b border-neutral-800 pb-4">
              Order Summary
            </h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-zinc-400">
                <span>Subtotal</span>
                <span className="text-white">₹{cartTotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Insured Delivery</span>
                <span className="text-white">
                  {shippingCost === 0 ? "FREE" : `₹${shippingCost.toLocaleString("en-IN")}`}
                </span>
              </div>
              <div className="border-t border-neutral-800 pt-4 flex justify-between text-lg font-bold">
                <span className="text-white">Total</span>
                <span className="text-cyan-400">₹{grandTotal.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              disabled={checkoutLoading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-cyan-500 py-4 text-sm font-semibold uppercase tracking-wider text-neutral-950 transition-all hover:bg-cyan-400 disabled:opacity-50"
            >
              {checkoutLoading ? "Processing..." : "Proceed to Checkout"}
              <RiArrowRightLine className="h-4 w-4" />
            </button>

            <div className="flex items-center justify-center gap-2 text-xs text-zinc-500 pt-2">
              <RiShieldCheckLine className="h-4 w-4 text-cyan-500" />
              <span>Complimentary insured shipping & 2-year warranty</span>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Cart;
