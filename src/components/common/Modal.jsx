import '../../styles/components/Common.css';

export default function Modal({
  open,
  onClose,
  title,
  children
}) {
  if (!open) return null;
  return <div className="modal-backdrop"
    onMouseDown={event => {
    if (event.target === event.currentTarget) onClose();
  }}>
    <section className="modal"
      role="dialog"
      aria-modal="true"
      aria-label={title}>
      <button className="modal-close"
        aria-label="Close dialog"
        onClick={onClose}>
        ×
      </button>
      <h2>
        {title}
      </h2>
      {children}
    </section>
  </div>;
}

