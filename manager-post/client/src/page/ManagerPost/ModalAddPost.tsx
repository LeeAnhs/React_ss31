import React, { useState } from 'react';
import '../../style/ManagerPost.css';
import ReactMarkdown from 'react-markdown';
import AlertModal from './AlertModal';
import axios from 'axios';

interface ModalAddPostProps {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  editData?: {
    id: number;
    title: string;
    image: string;
    content: string;
  } | null;
}

const ModalAddPost: React.FC<ModalAddPostProps> = ({ open, onClose, onSuccess, editData }) => {
  const [title, setTitle] = useState(editData?.title || '');
  const [image, setImage] = useState(editData?.image || '');
  const [markdown, setMarkdown] = useState(editData?.content || '');
  const [alert, setAlert] = useState('');
  const [openAlert, setOpenAlert] = useState(false);

  React.useEffect(() => {
    setTitle(editData?.title || '');
    setImage(editData?.image || '');
    setMarkdown(editData?.content || '');
  }, [editData, open]);

  const handleReset = () => {
    setTitle(editData?.title || '');
    setImage(editData?.image || '');
    setMarkdown(editData?.content || '');
  };

  const handleSubmit = async () => {
    if (!title.trim() || !image.trim() || !markdown.trim()) {
      setAlert('Tên bài viết, hình ảnh và nội dung không được để trống');
      setOpenAlert(true);
      return;
    }
    try {
      const res = await axios.get('http://localhost:3001/posts?title=' + encodeURIComponent(title.trim()));
      if (res.data && res.data.length > 0 && (!editData || res.data[0].id !== editData.id)) {
        setAlert('Tên bài viết không được phép trùng');
        setOpenAlert(true);
        return;
      }
      if (editData) {
        await axios.patch(`http://localhost:3001/posts/${editData.id}`, {
          title: title.trim(),
          image: image.trim(),
          content: markdown,
        });
      } else {
        await axios.post('http://localhost:3001/posts', {
          title: title.trim(),
          image: image.trim(),
          content: markdown,
          status: 'Đã xuất bản',
          createdAt: new Date().toISOString().slice(0, 10).split('-').reverse().join('/'),
        });
      }
      onClose();
      handleReset();
      if (onSuccess) onSuccess();
    } catch (e) {
      setAlert('Có lỗi xảy ra khi lưu bài viết');
      setOpenAlert(true);
    }
  };

  if (!open) return null;
  return (
    <>
      <div className="modal-overlay">
        <div className="modal-content">
          <div className="modal-header">
            <span className="modal-title">{editData ? 'Cập nhật bài viết' : 'Thêm mới bài viết'}</span>
            <button className="modal-close" onClick={onClose}>×</button>
          </div>
          <div className="modal-body">
            <div className="form-group">
              <label>Tên bài viết</label>
              <input className="form-input" placeholder="Nhập tên bài viết" value={title} onChange={e => setTitle(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Hình ảnh</label>
              <input className="form-input" placeholder="Nhập link hình ảnh" value={image} onChange={e => setImage(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Nội dung</label>
              <div className="editor-mock">
                <div className="editor-toolbar">
                  <button>B</button>
                  <button>I</button>
                  <button>U</button>
                  <button>•</button>
                  <button>1.</button>
                  <button>""</button>
                  <button>...</button>
                </div>
                <div style={{display: 'flex', gap: 8}}>
                  <textarea
                    className="editor-area"
                    placeholder="Nhập nội dung"
                    value={markdown}
                    onChange={e => setMarkdown(e.target.value)}
                    style={{width: '50%'}}
                  />
                  <div className="editor-area" style={{width: '50%', background: '#fff'}}>
                    <ReactMarkdown>{markdown}</ReactMarkdown>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-footer">
            <button className="footer-btn draft" onClick={handleReset}>Làm mới</button>
            <button className="footer-btn publish" onClick={handleSubmit}>{editData ? 'Cập nhật' : 'Xuất bản'}</button>
          </div>
        </div>
      </div>
      <AlertModal open={openAlert} message={alert} onClose={() => setOpenAlert(false)} />
    </>
  );
};

export default ModalAddPost;
