import { ReactNode, useEffect, useRef, useState } from "react";

type DialogProps = {
  open: boolean;
  title: string;
  children: ReactNode;
  onClose: () => void;
};

function Dialog({ open, title, children, onClose }: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <h3>{title}</h3>
      {children}
      <button type="button" onClick={onClose}>Close</button>
    </dialog>
  );
}

export function Modal() {
  const [open, setOpen] = useState(false);
  return (
    <section className="panel">
      <button type="button" onClick={() => setOpen(true)}>Open modal</button>
      <Dialog open={open} title="Confirmation" onClose={() => setOpen(false)}>
        <p>Changes have been saved.</p>
      </Dialog>
    </section>
  );
}
