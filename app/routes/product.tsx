import { Link } from "react-router";
import type { Route } from "./+types/product";
import { getProductById } from "~/api/productsApi";
import EditProductModal from "~/components/EditProduct/EditProductModal";
import CommentsList from "~/components/Comments/CommentsList";
import AddCommentForm from "~/components/Comments/AddCommentForm";
import type { Product } from "~/types/Product";

export function meta({ params }: Route.MetaArgs) {
  return [
    { title: "Product Details " + params.productId },
    { name: "description", content: "View product details" },
  ];
}

export async function loader({ params }: Route.LoaderArgs) {
  const product = await getProductById(params.productId);
  return product;
}

export default function ProductPage({ loaderData }: Route.ComponentProps) {
  if (!loaderData) {
    return <div>Loading...</div>;
  }
  return (
    <main className="py-5 px-8 max-w-4xl mx-auto">
      <Link to="/" className="text-blue-500 hover:underline mb-4 inline-block">
        ← Back to Home
      </Link>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <img
              src={loaderData.imageUrl}
              alt={loaderData.name}
              className="w-full h-auto rounded-lg"
            />
          </div>

          <div>
            <h1 className="text-3xl font-bold mb-4">{loaderData.name}</h1>

            <div className="space-y-2 mb-4">
              <p>
                <span className="font-semibold">Count:</span> {loaderData.count}
              </p>
              <p>
                <span className="font-semibold">Weight:</span>{" "}
                {loaderData.weight}
              </p>
              <p>
                <span className="font-semibold">Size:</span>{" "}
                {loaderData.size.width} x {loaderData.size.height}
              </p>
            </div>

            <EditProductModal product={loaderData} />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 relative">
        <h2 className="text-2xl font-bold mb-4">Comments</h2>

        <AddCommentForm productId={loaderData.id} />

        <CommentsList comments={loaderData.comments} />
      </div>
    </main>
  );
}
