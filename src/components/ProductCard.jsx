export default function ProductCard({ product }) {
  const formatPrice = (n) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(n);

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.badge && (
          <span className={`badge badge-${product.badge.toLowerCase()}`}>
            {product.badge}
          </span>
        )}
        <div className="product-overlay">
          <button className="btn-quick">Quick View</button>
          <button className="btn-cart">Add to Cart</button>
        </div>
      </div>
      <div className="product-info">
        <p className="product-meta">
          {product.weave} · {product.size}
        </p>
        <h3 className="product-name">{product.name}</h3>
        <div className="product-price">
          <span className="price-current">{formatPrice(product.price)}</span>
          {product.originalPrice > product.price && (
            <span className="price-original">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
