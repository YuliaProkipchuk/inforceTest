import { useState } from "react";
import { useRevalidator } from "react-router";
import { createProduct } from "~/api/productsApi";
import { type AddProductErrors } from "~/types/Error";
import type { Product } from "~/types/Product";
import { validateInputData } from "~/utils/validateInput";

type Props = {
  closeForm: () => void;
};
function AddProductForm({ closeForm }: Props) {
  const [errors, setErrors] = useState<AddProductErrors | null>(null);
  const [isPending, setIsPending] = useState(false);
  const revalidator = useRevalidator();
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      setIsPending(true);
      setErrors(null);
      const formData = new FormData(e.currentTarget);
      const data: Omit<Product, "id" | "comments"> = {
        name: formData.get("name") as string,
        imageUrl: formData.get("imageUrl") as string,
        weight: formData.get("weight") as string,
        size: {
          width: Number(formData.get("width") as string),
          height: Number(formData.get("height") as string),
        },
        count: Number(formData.get("count") as string),
      };
      setErrors(validateInputData(data));
      if (!errors) {
        await createProduct(data);
      }
      closeForm();
      revalidator.revalidate();
    } catch (error) {
    } finally {
      setIsPending(false);
    }
  }

  
  return (
    <form className="space-y-3 mt-3 w-full" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-1">
        <label htmlFor="name">Product Name</label>
        <input
          type="text"
          placeholder="phone"
          id="name"
          name="name"
          className="rounded border px-2 py-1"
          required
        />
        {errors?.name && <p className="text-red-500 text-sm">{errors.name}</p>}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="imageUrl">Image url</label>
        <input
          type="url"
          placeholder="https://example.com/image.jpeg"
          className="rounded border px-2 py-1"
          id="imageUrl"
          name="imageUrl"
          required
        />
        {errors?.imageUrl && (
          <p className="text-red-500 text-sm">{errors.imageUrl}</p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="weight">Weight</label>
        <input
          type="text"
          id="weight"
          name="weight"
          placeholder="200g"
          className="rounded border px-2 py-1"
          required
        />
        {errors?.weight && (
          <p className="text-red-500 text-sm">{errors.weight}</p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="weight">Count</label>
        <input
          type="number"
          id="count"
          name="count"
          placeholder="1"
          className="rounded border px-2 py-1"
          required
        />
        {errors?.count && (
          <p className="text-red-500 text-sm">{errors.count}</p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <p>Size</p>
        <div className="flex gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="width">Width</label>
            <input
              type="number"
              placeholder="200"
              id="width"
              name="width"
              className="rounded border px-2 py-1"
              min={0}
              required
            />
            {errors?.width && (
              <p className="text-red-500 text-sm">{errors.width}</p>
            )}
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="height">Height</label>
            <input
              type="number"
              placeholder="200"
              id="height"
              name="height"
              className="rounded border px-2 py-1"
              min={0}
              required
            />
            {errors?.height && (
              <p className="text-red-500 text-sm">{errors.height}</p>
            )}
          </div>
        </div>
      </div>
      <div className="flex gap-3 justify-center">
        <button
          type="reset"
          className="rounded border px-3 py-1 cursor-pointer"
          onClick={closeForm}

        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded border px-3 py-1 bg-green-500 hover:bg-green-700 cursor-pointer"
        >
          {isPending ? "Submitting..." : "Confirm"}
        </button>
      </div>
    </form>
  );
}

export default AddProductForm;
