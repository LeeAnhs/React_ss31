

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ManagerPost from './page/ManagerPost/ManagerPost';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/list-post" element={<ManagerPost />} />
        <Route path="*" element={<Navigate to="/list-post" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
