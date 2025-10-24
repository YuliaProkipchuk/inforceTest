"use client";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import EditProductForm from "./EditProductForm";
import type { Product } from "~/types/Product";

type Props = {
    product:Product
}
function EditProductModal({product}:Props) {
  const [open, setIsOpen] = useState(false);
  const closeModal = () => {
    setIsOpen(false);
  };
  return (
    <Dialog open={open} onOpenChange={setIsOpen}>
      <DialogTrigger className="rounded px-3 py-1 bg-blue-400 cursor-pointer">
        Edit Product
      </DialogTrigger>
      <DialogContent className="p-[15px]">
        <DialogHeader>
          <DialogTitle>Edit Product</DialogTitle>
        </DialogHeader>
        <EditProductForm closeForm={closeModal} product={product}/>
      </DialogContent>
    </Dialog>
  );
}

export default EditProductModal;
