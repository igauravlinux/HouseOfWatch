import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { RiShoppingBagLine } from "react-icons/ri";
import Container from "../components/common/Container";
import EmptyState from "../components/common/EmptyState";
import { getOrders } from "../services/api";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrdersList = async () => {
      setLoading(true);
      try {
        const res = await getOrders();
        setOrders(res.data?.length ? res.data : []);
      } catch {
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };
    fetchOrdersList();
  }, []);

  if (orders.length === 0 && !loading) {
    return (
      <div className="py-16">
        <Container>
          <EmptyState
            icon={RiShoppingBagLine}
            title="No Past Orders"
            description="You haven't placed any timepiece orders yet. Start exploring our luxury catalog."
            actionText="Explore Watches"
            actionLink="/watches"
          />
        </Container>
      </div>
    );
  }

  return (
    <div className="py-16">
      <Container>
        <h1 className="text-3xl sm:text-4xl font-light text-white mb-8">Order History</h1>

        <div className="space-y-6">
          {orders.map((order, i) => (
            <div
              key={order.id || i}
              className="p-6 rounded-2xl bg-neutral-900/50 border border-neutral-800 space-y-4"
            >
              <div className="flex flex-wrap justify-between items-center border-b border-neutral-800 pb-4 text-xs">
                <div>
                  <span className="text-zinc-500">Order ID: </span>
                  <span className="font-mono text-zinc-200">#{order.id || `HOW-${1000 + i}`}</span>
                </div>
                <div>
                  <span className="text-zinc-500">Status: </span>
                  <span className="font-semibold text-emerald-400 uppercase tracking-wider">
                    {order.status || "CONFIRMED"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

export default Orders;
