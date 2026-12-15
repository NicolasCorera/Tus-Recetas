import { useEffect, useRef } from 'react';
import Button from '../Button/Button.jsx';
import styles from './ConfirmDialog.module.css';

export default function ConfirmDialog({ isOpen, title, confirmLabel, onConfirm, onCancel }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog ref={dialogRef} onClose={onCancel} className={styles.dialog}>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.actions}>
        <Button variant="danger" icon="delete" onClick={onConfirm}>{confirmLabel}</Button>
        <Button variant="ghost" icon="close" onClick={onCancel}>Cancelar</Button>
      </div>
    </dialog>
  );
}
