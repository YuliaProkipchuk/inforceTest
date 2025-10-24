import type { Product } from "~/types/Product";
import ProductCard from "../ProductCard/ProductCard";

type ProductListProps = {
  products: Product[];
};
function ProductList({ products }: ProductListProps) {
  return (
    <>
      <section className="max-w-[1200px] grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-center">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </section>
    </>
  );
}

export default ProductList;
