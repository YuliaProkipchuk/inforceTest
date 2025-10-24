import type { Comment } from "~/types/Comment";

type Props = {
  comment: Comment;
  onDelete: (id: string, productId: string) => void;
};
function CommentItem({ comment, onDelete }: Props) {
  return (
    <div key={comment.id} className="border rounded p-3 my-3">
      <p>{comment.description}</p>
      <div className="flex justify-between items-center mt-2">
        <span className="text-sm text-gray-500">{comment.date}</span>
        <button
          onClick={() => onDelete(comment.id, comment.productId)}
          className="text-red-500 text-sm hover:underline"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default CommentItem;
