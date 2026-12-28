const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "electronics", label: "Electronics" },
  { id: "jewelery", label: "Jewelry" },
  { id: "clothing", label: "Clothing" },
];

export default function CategoryFilter({ activeCategory, onSelect }) {
  return (
    <div className="filters" role="group" aria-label="Filter products by category">
      {CATEGORIES.map(({ id, label }) => (
        <button
          key={id}
          className={`filter-btn ${activeCategory === id ? "active" : ""}`}
          onClick={() => onSelect(id)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}