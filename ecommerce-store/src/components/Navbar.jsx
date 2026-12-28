export default function Navbar({ cartCount, onOpenCart }) {
  return (
    <header className="navbar">
      <div className="logo">
        Modern<span>Store</span>
      </div>
      <button className="cart-btn" onClick={onOpenCart} aria-label="Open shopping cart">
        Cart <span className="cart-count">{cartCount}</span>
      </button>
    </header>
  );
}