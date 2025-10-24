"use client";
import React, { useState } from "react";
import type { Product } from "~/types/Product";
import DeleteModal from "./DeleteModal";
import { deleteProduct } from "~/api/productsApi";
import { Link, useRevalidator } from "react-router";

type ProductProps = {
  product: Product;
};
function ProductCard({ product }: ProductProps) {
  const [open, setIsOpen] = useState(false);
  const revalidator = useRevalidator();

  const closeModal = () => {
    setIsOpen(false);
  };
  const handleConfirmDelete = async () => {
    try {
      await deleteProduct(product.id);
      revalidator.revalidate();
    } catch (error) {
      console.error("Failed to delete:", error);
    } finally {
      setIsOpen(false);
    }
  };

  return (
    <>
      <DeleteModal
        isOpen={open}
        closeModal={closeModal}
        onConfirm={handleConfirmDelete}
      />
      <article className="w-[300px] min-h-[300px] p-4 rounded border">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-[150px] object-cover object-center"
        />
        <div className="my-2">
          <Link to={`/products/${product.id}`}>
            <h4 className="font-semibold text-xl">{product.name}</h4>
          </Link>
          <div>
            <p>
              Weight: <span>{product.weight}</span>
            </p>
            <p>
              Width: <span>{product.size.width}</span>
            </p>

            <p>{product.count} items</p>
          </div>
        </div>
        <div>
          <button
            className="bg-red-500 text-white px-3 py-1 rounded cursor-pointer"
            onClick={() => setIsOpen(true)}
          >
            Delete
          </button>
        </div>
      </article>
    </>
  );
}

export default ProductCard;
