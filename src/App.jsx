import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import AppRoutes from "./routes/AppRoutes";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <div className="min-h-screen bg-neutral-950 text-zinc-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-neutral-950">
            <Toaster
              position="bottom-right"
              toastOptions={{
                style: {
                  background: "#171717",
                  color: "#fff",
                  border: "1px solid #262626",
                  borderRadius: "12px",
                },
              }}
            />
            <Header />
            <main className="flex-1">
              <AppRoutes />
            </main>
            <Footer />
          </div>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
