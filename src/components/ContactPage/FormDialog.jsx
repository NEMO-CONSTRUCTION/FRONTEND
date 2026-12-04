import { useEffect, useRef } from "react";
import { FiCheck, FiAlertCircle, FiX, FiPhone } from "react-icons/fi";
import "./FormDialog.css";

/**
 * Message shown after the contact form is submitted (replaces the browser alert).
 * type: "success" | "error" | "warning"
 */
export default function FormDialog({ type, title, message, phone, onClose }) {
  const btnRef = useRef(null);

  useEffect(() => {
    btnRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const Icon = type === "success" ? FiCheck : FiAlertCircle;

  return (
    <div className="form-dialog-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`form-dialog form-dialog--${type}`} role="alertdialog" aria-modal="true" aria-labelledby="form-dialog-title">
        <button type="button" className="form-dialog__close" onClick={onClose} aria-label="Close">
          <FiX />
        </button>

        <div className="form-dialog__icon">
          <Icon />
        </div>

        <h3 id="form-dialog-title" className="form-dialog__title">{title}</h3>
        <p className="form-dialog__message">{message}</p>

        <div className="form-dialog__actions">
          {phone && (
            <a className="form-dialog__btn form-dialog__btn--outline" href={`tel:${phone.replace(/\s/g, "")}`}>
              <FiPhone /> Call {phone}
            </a>
          )}
          <button type="button" ref={btnRef} className="form-dialog__btn" onClick={onClose}>
            {type === "success" ? "Done" : "OK"}
          </button>
        </div>
      </div>
    </div>
  );
}
