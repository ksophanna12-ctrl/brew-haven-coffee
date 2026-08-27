import { FiCheck, FiPlus } from "react-icons/fi"
import { formatPrice } from "../utils/formatPrice"

function ProductCard({
  name,
  price,
  image,
  description,
  category,
  featured,
  onAdd,
  added,
}) {
  return (
    <div className="product-card">
      <div className="product-card-image-wrap">
        <img src={image} alt={name} className="product-card-image" />
        {featured && <span className="product-card-featured">Featured</span>}
      </div>

      <div className="product-card-body">
        {category && (
          <span className="product-card-category">{category}</span>
        )}

        <div className="product-card-top">
          <h3>{name}</h3>
          <span className="product-card-price">{formatPrice(price)}</span>
        </div>

        {description && <p>{description}</p>}

        <button
          type="button"
          className={`product-card-add ${added ? "is-added" : ""}`}
          onClick={onAdd}
        >
          {added ? (
            <>
              <FiCheck /> Added
            </>
          ) : (
            <>
              <FiPlus /> Add to Cart
            </>
          )}
        </button>
      </div>
    </div>
  )
}

export default ProductCard
