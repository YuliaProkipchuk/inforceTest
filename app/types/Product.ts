type Size = {
  width: number;
  height: number;
};
export type Product = {
  id: string;
  name: string;
  imageUrl: string;
  weight: string;
  size: Size;
  count:number
  comments: Comment[];
};
