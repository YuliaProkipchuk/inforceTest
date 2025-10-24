type Size = {
  width: number;
  height: number;
};
export type Product = {
  id: number;
  name: string;
  imageUrl: string;
  weight: string;
  size: Size;
  comments: Comment[];
};
