import { useState } from "react";
import { ValidationErrors, type AddProductErrors } from "~/types/Error";
import type { Product } from "~/types/Product";

function AddProductForm() {
  const [errors, setErrors] = useState<AddProductErrors | null>(null);
  const [isPending, setIsPending] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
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
    };
    console.log(data);
    validateInputData(data);
    setIsPending(false);
    if (!errors) {
      console.log("eeeee");
    }
  }

  function validateInputData(data: Omit<Product, "id" | "comments">) {
    const imageUrlRegex =
      /^https?:\/\/.+\.(jpg|jpeg|png|gif|webp|svg)(\?.*)?$/i;

    if (!data.name || !data.name.trim()) {
      setErrors((prev) => ({
        ...prev,
        name: ValidationErrors.Name,
      }));
    }
    if (!data.imageUrl || !imageUrlRegex.test(data.imageUrl)) {
      setErrors((prev) => ({
        ...prev,
        imageUrl: ValidationErrors.ImageUrl,
      }));
    }
    if (!data.weight || !data.weight.trim()) {
      setErrors((prev) => ({
        ...prev,
        weight: ValidationErrors.Weight,
      }));
    }
    if (!data.size || data.size.height < 1) {
      setErrors((prev) => ({
        ...prev,
        height: ValidationErrors.Height,
      }));
    }
    if (!data.size || data.size.width < 1) {
      setErrors((prev) => ({
        ...prev,
        width: ValidationErrors.Width,
      }));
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
