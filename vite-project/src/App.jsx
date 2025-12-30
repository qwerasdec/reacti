import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Login from './components/Login';
import WriteArticle from './components/WriteArticle';

// 鉴权组件
const RequireAuth = ({ children }) => {
  const isLogin = !!localStorage.getItem('token');
  const location = useLocation();
  return isLogin ? children : <Navigate to="/login" state={{ from: location }} replace />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route 
          path="/write" 
          element={
            <RequireAuth>
              <WriteArticle />
            </RequireAuth>
          } 
        />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;