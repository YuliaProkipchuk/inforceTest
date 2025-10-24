import AddProductModal from "~/components/AddProduct/AddProductModal";
import type { Route } from "./+types/home";
import { getProducts } from "~/api/productsApi";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}
export async function loader() {
  const product = await getProducts();
  return product;
}
export default function Home({ loaderData }: Route.ComponentProps) {
  console.log(loaderData);
  return (
    <>
      <main className="py-5 px-8">
        <section className="flex justify-between items-center">
          <h1 className="text-4xl">Product List</h1>
          <AddProductModal />
        </section>
      </main>
    </>
  );
}
