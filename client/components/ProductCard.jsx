import { ownSize, sizeLabel } from "../data/sizes";
export default function ProductCard({ product }) {
  const price = (n) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(n);
  return (
    <article className="product-card">
      <a href={`/product/${product.id}`} className="product-image-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.badge && (
          <span className={`badge badge-${product.badge.toLowerCase()}`}>{product.badge}</span>
        )}
        {product.unique && <span className="badge badge-unique">Unique</span>}
      </a>
      <div className="product-info">
        <p className="product-meta">
          {product.weave} · {sizeLabel(ownSize(product))}
        </p>
        <h3 className="product-name">
          <a href={`/product/${product.id}`}>{product.name}</a>
        </h3>
        {product.artisan && (
          <p className="product-artisan">
            By {product.artisan.name} · {product.artisan.village}
          </p>
        )}
        <div className="product-price">
          <span className="price-current">{price(product.price)}</span>
          {product.originalPrice > product.price && (
            <span className="price-original">{price(product.originalPrice)}</span>
          )}
        </div>
        <div className="product-card-actions">
          <a className="btn-quick" href={`/product/${product.id}`}>
            View Details
          </a>
          {product.sampleAvailable && (
            <a className="btn-sample" href={`/contact?subject=Sample%20for%20${encodeURIComponent(product.name)}`}>
              Sample
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
