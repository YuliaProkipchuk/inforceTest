import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";

type Props = {
  isOpen: boolean;
  closeModal: () => void;
  onConfirm: () => void;
};
function DeleteModal({ isOpen, closeModal, onConfirm }: Props) {
  return (
    <Dialog open={isOpen} onOpenChange={closeModal}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Are you absolutely sure?</DialogTitle>
          <DialogDescription>
            This action cannot be undone. This will permanently delete product
            data from our servers.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex gap-3">
          <button type="button" className="cursor-pointer" onClick={closeModal}>
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="rounded border px-3 py-1 bg-red-500 text-white cursor-pointer"
          >
            Confirm
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default DeleteModal;
