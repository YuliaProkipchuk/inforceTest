import React, { useState } from "react";
import { useRevalidator } from "react-router";
import { addComment } from "~/api/productsApi";

type Props = {
  productId: string;
};
function AddCommentForm({ productId }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [validationError, setValidationError] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const revalidator = useRevalidator();
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      setIsPending(true);
      setValidationError("");
      setErrorMessage("");
      const formData = new FormData(e.currentTarget);
      const comment = formData.get("comment") as string;

      if (!comment || !comment.trim()) {
        setValidationError("Comment cannot be empty");
        setIsPending(false);
        return;
      }

      await addComment(productId, comment);
      setIsOpen(false);
      revalidator.revalidate();
    } catch (error) {
      setErrorMessage("Something went wrong");
    } finally {
      setIsPending(false);
    }
  }
  return (
    <>
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="absolute right-5 top-[30px] px-3 py-1 rounded border cursor-pointer"
      >
        New Comment
      </button>
      {isOpen && (
        <form onSubmit={handleSubmit} className="mb-2">
          <textarea
            placeholder="Add a comment..."
            className="w-full border rounded p-2 mb-2"
            name="comment"
            rows={3}
            required
          />
          {validationError && (
            <p className="text-red-500 text-sm">{validationError}</p>
          )}
          {errorMessage && (
            <p className="text-red-500 text-sm">{errorMessage}</p>
          )}
          <button
            type="submit"
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            {isPending ? "Loading" : "Add Comment"}
          </button>
        </form>
      )}
    </>
  );
}

export default AddCommentForm;
