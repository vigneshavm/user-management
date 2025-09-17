
const Modal = ({ show, title, onClose, children, size = "modal-lg" }) => {
  if (!show) return null;

  return (
    <div className="modal fade show d-block modal-backdrop-custom">
      <div className={`modal-dialog modal-dialog-centered ${size}`}>
        <div className="modal-content fade-in">
          <div className="modal-header">
            <h5 className="modal-title">{title}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>

          <div className="modal-body">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
