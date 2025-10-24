import AddProductModal from "~/components/AddProduct/AddProductModal";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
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
