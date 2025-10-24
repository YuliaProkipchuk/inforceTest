import type { Product } from "~/types/Product";
import ProductCard from "../Product/Product";

type ProductListProps = {
  products: Product[];
};
function ProductList({ products }: ProductListProps) {
  return (
    <>
      <section className="grid gap-4">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </section>
    </>
  );
}

export default ProductList;
