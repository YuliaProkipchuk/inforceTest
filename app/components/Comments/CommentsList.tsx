import React from "react";
import CommentItem from "./CommentItem";
import type { Comment } from "~/types/Comment";
import { deleteComment } from "~/api/productsApi";
import { useRevalidator } from "react-router";
type Props = {
  comments: Comment[];
};
function CommentsList({ comments }: Props) {
  const revalidator = useRevalidator();

  async function handleDeleteComment(id: string, productId: string) {
    try {
      await deleteComment(productId, id);
      revalidator.revalidate();
    } catch (error) {}
  }
  return (
    <div>
      {comments.map((comment) => (
        <CommentItem
          comment={comment}
          key={comment.id}
          onDelete={handleDeleteComment}
        />
      ))}
    </div>
  );
}

export default CommentsList;
