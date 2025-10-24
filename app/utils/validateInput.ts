import { ValidationErrors, type AddProductErrors } from "~/types/Error";
import type { Product } from "~/types/Product";

export function validateInputData(data: Omit<Product, "id" | "comments">) {
  const errors: AddProductErrors = {};
  const imageUrlRegex = /^https?:\/\/.+\.(jpg|jpeg|png|gif|webp|svg)(\?.*)?$/i;

  if (!data.name || !data.name.trim()) {
    errors.name = ValidationErrors.Name;
  }
  if (!data.imageUrl || !imageUrlRegex.test(data.imageUrl)) {
    errors.imageUrl = ValidationErrors.ImageUrl;
  }
  if (!data.weight || !data.weight.trim()) {
    errors.weight = ValidationErrors.Weight;
  }
  if (!data.size || data.size.height < 1) {
    errors.height = ValidationErrors.Height;
  }
  if (!data.size || data.size.width < 1) {
    errors.width = ValidationErrors.Width;
  }
  if (!data.count || data.count < 1) {
    errors.count = ValidationErrors.Count;
  }
  if (!Object.keys(errors).length) {
    return null;
  }
  return errors;
}
