import React, { useEffect, useState } from 'react';
import '../../style/ManagerPost.css';
import ModalAddPost from './ModalAddPost';
import ModalConfirmBlock from './ModalConfirmBlock';
import axios from 'axios';

interface Post {
  id: number;
  title: string;
  image: string;
  content: string;
  status: string;
  createdAt: string;
}

const ManagerPost: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [search, setSearch] = useState('');
  const [searching, setSearching] = useState(false);
  const [searchResult, setSearchResult] = useState<Post[] | null>(null);
  const [openModal, setOpenModal] = useState(false);
  const [openBlockModal, setOpenBlockModal] = useState(false);
  const [selectedBlockId, setSelectedBlockId] = useState<number | null>(null);
  const [editData, setEditData] = useState<Post | null>(null);

  const fetchPosts = () => {
    axios.get('http://localhost:3001/posts')
      .then(res => setPosts(res.data))
      .catch(() => setPosts([]));
  };

  const handleSearch = async (value: string) => {
    setSearch(value);
    if (!value.trim()) {
      setSearchResult(null);
      setSearching(false);
      return;
    }
    setSearching(true);
    try {
      const res = await axios.get(`http://localhost:3001/posts?title_like=${encodeURIComponent(value.trim())}`);
      setSearchResult(res.data);
    } catch {
      setSearchResult([]);
    }
    setSearching(false);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="manager-post-container">
      <div className="header-row">
        <input
          className="search-input"
          placeholder="Nhập từ khóa tìm kiếm"
          value={search}
          onChange={e => handleSearch(e.target.value)}
        />
        <select className="filter-select">
          <option>Lọc theo trạng thái</option>
        </select>
  <button className="add-btn" onClick={() => { setEditData(null); setOpenModal(true); }}>Thêm mới bài viết</button>
      </div>
      <table className="post-table">
        <thead>
          <tr>
            <th>STT</th>
            <th>Tiêu đề</th>
            <th>Hình ảnh</th>
            <th>Ngày viết</th>
            <th>Trạng thái</th>
            <th>Chức năng</th>
          </tr>
        </thead>
        <tbody>
          {searchResult !== null
            ? (
                searchResult.length > 0
                  ? searchResult.map((post, idx) => (
                      <tr key={post.id}>
                        <td>{idx + 1}</td>
                        <td>{post.title}</td>
                        <td><img src={post.image} alt="Hình ảnh" className="post-img" /></td>
                        <td>{post.createdAt}</td>
                        <td>
                          <span className="status success">{post.status}</span>
                        </td>
                        <td>
                          <button className="action-btn block" onClick={() => { setSelectedBlockId(post.id); setOpenBlockModal(true); }}>
                            {post.status === 'Đã xuất bản' ? 'Chặn' : 'Bỏ chặn'}
                          </button>
                          <button className="action-btn edit" onClick={() => { setEditData(post); setOpenModal(true); }}>Sửa</button>
                          <button className="action-btn delete">Xóa</button>
                        </td>
                      </tr>
                    ))
                  : <tr><td colSpan={6} style={{textAlign:'center',color:'#888'}}>Không có kết quả tìm kiếm</td></tr>
              )
            : posts.map((post, idx) => (
                <tr key={post.id}>
                  <td>{idx + 1}</td>
                  <td>{post.title}</td>
                  <td><img src={post.image} alt="Hình ảnh" className="post-img" /></td>
                  <td>{post.createdAt}</td>
                  <td>
                    <span className="status success">{post.status}</span>
                  </td>
                  <td>
                    <button className="action-btn block" onClick={() => { setSelectedBlockId(post.id); setOpenBlockModal(true); }}>
                      {post.status === 'Đã xuất bản' ? 'Chặn' : 'Bỏ chặn'}
                    </button>
                    <button className="action-btn edit" onClick={() => { setEditData(post); setOpenModal(true); }}>Sửa</button>
                    <button className="action-btn delete">Xóa</button>
                  </td>
                </tr>
              ))
          }
        </tbody>
      </table>
  <ModalAddPost open={openModal} onClose={() => setOpenModal(false)} onSuccess={fetchPosts} editData={editData} />
  <ModalConfirmBlock
    open={openBlockModal}
    onClose={() => { setOpenBlockModal(false); setSelectedBlockId(null); }}
    onConfirm={async () => {
      if (selectedBlockId == null) return;
      const post = posts.find(p => p.id === selectedBlockId);
      if (!post) return;
      const newStatus = post.status === 'Đã xuất bản' ? 'Ngừng xuất bản' : 'Đã xuất bản';
      await axios.patch(`http://localhost:3001/posts/${selectedBlockId}`, { status: newStatus });
      setOpenBlockModal(false);
      setSelectedBlockId(null);
      fetchPosts();
    }}
  />
    </div>
  );
};

export default ManagerPost;
