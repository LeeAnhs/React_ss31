import React from 'react';
import '../../style/ManagerPost.css';

interface AlertModalProps {
  open: boolean;
  message: string;
  onClose: () => void;
}

const AlertModal: React.FC<AlertModalProps> = ({ open, message, onClose }) => {
  if (!open) return null;
  return (
    <div className="modal-overlay">
      <div className="modal-content modal-alert-modal">
        <div className="modal-header">
          <span className="modal-title">Cảnh báo</span>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body modal-alert-body">
          <div className="modal-confirm-text">{message}</div>
        </div>
        <div className="modal-footer">
          <button className="footer-btn draft" onClick={onClose}>Hủy</button>
        </div>
      </div>
    </div>
  );
};

export default AlertModal;
