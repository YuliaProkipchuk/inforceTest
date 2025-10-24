import React from "react";
import type { Product } from "~/types/Product";

type ProductProps = {
  product: Product;
};
function ProductCard({ product }: ProductProps) {
  return (
    <article>
      <img src={product.imageUrl} alt={product.name} />
      <div>
        <h4>{product.name}</h4>
        <div>
          <p>
            Weight: <span>{product.weight}</span>
          </p>
          <p>
            Width: <span>{product.size.width}</span>
          </p>
          <p>
            Height: <span>{product.size.height}</span>
          </p>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
