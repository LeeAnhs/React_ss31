import React from 'react';
import '../../style/ManagerPost.css';

interface ModalConfirmBlockProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const ModalConfirmBlock: React.FC<ModalConfirmBlockProps> = ({ open, onClose, onConfirm }) => {
  if (!open) return null;
  return (
    <div className="modal-overlay">
      <div className="modal-content modal-confirm-block">
        <div className="modal-header">
          <span className="modal-title">Xác nhận</span>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body modal-confirm-body">
          <div className="modal-confirm-text">Bạn có chắc chắn muốn ngừng xuất bản bài viết ?</div>
        </div>
        <div className="modal-footer">
          <button className="footer-btn draft" onClick={onClose}>Hủy</button>
          <button className="footer-btn publish" onClick={onConfirm}>Xác nhận</button>
        </div>
      </div>
    </div>
  );
};

export default ModalConfirmBlock;
