import { useState, useEffect, useMemo } from "react";
import Navbar from "./components/Navbar";
import CategoryFilter from "./components/CategoryFilter";
import ProductCard from "./components/ProductCard";
import CartDrawer from "./components/CartDrawer";
import { useLocalStorage } from "./hooks/useLocalStorage";

const API_URL = "https://fakestoreapi.com/products";

function matchesCategory(productCategory, filter) {
  if (filter === "all") return true;
  if (filter === "clothing") return productCategory.includes("clothing");
  return productCategory === filter;
}

export default function App() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");
   // loading | ready | error
  const [activeCategory, setActiveCategory] = useState("all");
  const [cart, setCart] = useLocalStorage("modernstore_react_cart", []);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const res = await fetch(API_URL, { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setProducts(data);
        setStatus("ready");
      } catch (err) {
        if (err.name !== "AbortError") {
          setStatus("error");
        }
      }
    }

    loadProducts();
    return () => controller.abort();
  }, []);

  const filteredProducts = useMemo(
    () => products.filter((p) => matchesCategory(p.category, activeCategory)),
    [products, activeCategory]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  function handleAddToCart(product) {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          qty: 1,
        },
      ];
    });
    setIsDrawerOpen(true);
  }

  function handleUpdateQty(productId, delta) {
    setCart((prev) =>
      prev
        .map((item) => (item.id === productId ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  }

  function handleRemoveItem(productId) {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  }

  function handleCheckout(total) {
    alert(`Order placed! Total: $${total.toFixed(2)}`);
    setCart([]);
    setIsDrawerOpen(false);
  }

  return (
    <>
      <Navbar cartCount={cartCount} onOpenCart={() => setIsDrawerOpen(true)} />

      <main className="container">
        <CategoryFilter activeCategory={activeCategory} onSelect={setActiveCategory} />

        {status === "loading" && <p className="status">Loading products...</p>}
        {status === "error" && (
          <p className="status">Unable to load products. Please refresh to try again.</p>
        )}

        {status === "ready" && (
          <section className="grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </section>
        )}
      </main>

      <CartDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />
    </>
  );
}