import { useEffect } from 'react';
import { X } from 'lucide-react';

const Toast = ({ show, message, type, onClose }) => {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onClose();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!show) return null;

  const getToastClass = () => {
    switch (type) {
      case 'success':
        return 'toast-success';
      case 'error':
        return 'toast-error';
      case 'info':
        return 'toast-info';
      default:
        return 'toast-info';
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'success':
        return '✓';
      case 'error':
        return '✕';
      case 'info':
        return 'ℹ';
      default:
        return 'ℹ';
    }
  };

  return (
    <div className="toast-container">
      <div className={`toast show align-items-center ${getToastClass()} fade-in`}>
        <div className="d-flex align-items-center">
          <div className="me-2 fs-5">
            {getIcon()}
          </div>
          <div className="toast-body flex-grow-1">
            {message}
          </div>
          <button 
            type="button" 
            className="btn-close btn-sm ms-2" 
            onClick={onClose}
            aria-label="Close"
          >
            <X size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Toast;