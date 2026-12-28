function formatCategoryLabel(category) {
  if (category.includes("clothing")) return "Clothing";
  if (category === "jewelery") return "Jewelry";
  return "Electronics";
}

export default function ProductCard({ product, onAddToCart }) {
  const rate = product.rating?.rate ?? 0;
  const count = product.rating?.count ?? 0;
  const rounded = Math.round(rate);
  const stars = "★".repeat(rounded) + "☆".repeat(5 - rounded);
  const isTopRated = rate >= 4.0;

  return (
    <article className="card">
      <div className="badge-row">
        <span className="badge badge-cat">{formatCategoryLabel(product.category)}</span>
        {isTopRated && <span className="badge badge-top">Top Rated</span>}
      </div>

      <div className="card-img">
        <img src={product.image} alt={product.title} loading="lazy" />
      </div>

      <h3 className="card-title" title={product.title}>
        {product.title}
      </h3>

      <div className="rating">
        {stars} <span>{rate.toFixed(1)} ({count})</span>
      </div>

      <div className="card-footer">
        <span className="price">${product.price.toFixed(2)}</span>
        <button className="add-btn" onClick={() => onAddToCart(product)}>
          Add to Cart
        </button>
      </div>
    </article>
  );
}