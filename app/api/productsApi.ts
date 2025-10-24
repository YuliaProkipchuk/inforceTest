import type { Comment } from "~/types/Comment";
import type { Product } from "~/types/Product";

const BASE_URL = "http://localhost:3004";

export async function getProducts() {
  const response = await fetch(
    `${BASE_URL}/products`
  );
  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }

    const products = (await response.json()) as Product[];
    products.sort((item1, item2) => {
      const item1Name = item1.name.toLowerCase();
      const item2Name = item2.name.toLowerCase();
      const item1Count = item1.count;
      const item2Count = item2.count;
      if (item1Name !== item2Name) {
        return item1Name.localeCompare(item2Name);
      }

      return item1Count - item2Count;
    });
    return products;
}
export async function getProductById(id: string) {
  const response = await fetch(`${BASE_URL}/products/${id}`);
  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }

  return response.json();
}
export async function createProduct(data: Omit<Product, "id" | "comments">) {
  const product = {
    ...data,
    comments: [],
  };
  await fetch(`${BASE_URL}/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });
}
export async function updateProduct(id: string, data: Product) {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error(`Failed to update Product: ${response.status}`);
    }
  } catch (error) {
    throw error;
  }
}
export async function deleteComment(id: string, commentId: string) {
  try {
    const product = await getProductById(id);

    if (!product) {
      throw new Error("Product not found");
    }

    const comments = product.comments.filter(
      (comment: Comment) => comment.id !== commentId
    );
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ comments }),
    });

    if (!response.ok) {
      throw new Error(`Failed to delete comment: ${response.status}`);
    }
  
  } catch (error) {
    console.error("Error deleting comment:", error);
    throw error;
  }
}
export async function addComment(id: string, data: string) {
  try {
    const product = await getProductById(id);

    if (!product) {
      throw new Error("Product not found");
    }

    const comments: Comment[] = [
      ...product.comments,
      {
        id: Date.now(),
        productId: id,
        description: data,
        date: new Date()
          .toLocaleString("uk-UA", {
            hour: "2-digit",
            minute: "2-digit",
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
          })
          .replace(",", ""),
      },
    ];
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ comments }),
    });

    if (!response.ok) {
      throw new Error(`Failed to add comment: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error adding comment:", error);
    throw error;
  }
}
export async function deleteProduct(id: string) {
  try {
    await fetch(`${BASE_URL}/products/${id}`, {
      method: "DELETE",
    });
  } catch (error) {
    throw error
  }
}
