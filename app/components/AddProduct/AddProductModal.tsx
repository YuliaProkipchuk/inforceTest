"use client";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import AddProductForm from "./AddProductForm";

function AddProductModal() {
  const [open, setIsOpen] = useState(false);
  const closeModal = () => {
    setIsOpen(false);
  };
  return (
    <Dialog open={open} onOpenChange={setIsOpen}>
      <DialogTrigger className="rounded px-3 py-1 bg-blue-400 cursor-pointer">
        Add
      </DialogTrigger>
      <DialogContent className="p-[15px]">
        <DialogHeader>
          <DialogTitle>New Product</DialogTitle>
        </DialogHeader>
        <AddProductForm closeForm={closeModal}/>
      </DialogContent>
    </Dialog>
  );
}

export default AddProductModal;
