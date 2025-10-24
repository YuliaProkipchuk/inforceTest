import AddProductModal from "~/components/AddProduct/AddProductModal";
import type { Route } from "./+types/home";
import { getProducts } from "~/api/productsApi";
import ProductList from "~/components/ProductList/ProductList";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Product List" },
    { name: "description", content: "All Products" },
  ];
}
export async function loader() {
  const products = await getProducts();
  return products;
}
export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <>
      <main className="py-5 px-8">
        <section className="flex justify-between items-center py-5">
          <h1 className="text-4xl">Product List</h1>
          <AddProductModal />
        </section>
        <ProductList products={loaderData} />
      </main>
    </>
  );
}
