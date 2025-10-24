"use client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import AddProductForm from "./AddProductForm";

function AddProductModal() {
  return (
    <Dialog>
      <DialogTrigger>
        <button className="rounded px-3 py-1 bg-blue-400 cursor-pointer">
          Add
        </button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New Product</DialogTitle>
          <AddProductForm />
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}

export default AddProductModal;
