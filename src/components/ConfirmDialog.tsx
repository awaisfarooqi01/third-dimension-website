import React from "react";

interface ConfirmationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  message: string;
  deleteBtnDisability: boolean
}

const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  message,
  deleteBtnDisability
}) => {
  return (
    <dialog id="confirmation-modal" className={`modal ${isOpen ? "modal-open" : ""}`}>
      <div className="modal-box">
        <h3 className="font-bold text-lg">Confirmation</h3>
        <p className="py-4">{message}</p>
        <div className="modal-action">
          <button className="btn" disabled={deleteBtnDisability} onClick={onClose}>Cancel</button>
          <button className="btn btn-error" disabled={deleteBtnDisability} onClick={onConfirm}>Delete</button>
        </div>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button onClick={onClose}>close</button>
      </form>
    </dialog>
  );
};

export default ConfirmationDialog;
