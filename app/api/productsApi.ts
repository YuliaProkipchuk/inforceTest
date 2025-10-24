const BASE_URL = "http://localhost:3004";

export async function getProducts() {
  const response = await fetch(
    `${BASE_URL}/products?_sort=name,count&_order=asc,asc`
  );
  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }

  return response.json();
}
