export enum ValidationErrors {
  Name = "The name is required",
  ImageUrl = "The link is invalid",
  Weight = "The weight is required",
  Width = "The width is invalid",
  Height = "The height is invalid",
}

export type AddProductErrors = {
  name?: string;
  imageUrl?: string;
  weight?: string;
  width?: string;
  height?: string;
};
