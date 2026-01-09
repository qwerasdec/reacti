import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import HomeModule from './HomeModule'; // 底部导航首页组件
import Login from './components/Login'; // 你的登录组件

// 路由保护组件：验证token
const RequireAuth = ({ children }) => {
  const location = useLocation();
  const isLogin = !!localStorage.getItem('token'); 

  return isLogin ? children : <Navigate to="/login" state={{ from: location }} replace />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 登录页 */}
        <Route path="/login" element={<Login />} />

        {/* 受保护的首页（底部导航）：匹配/及所有子路由 */}
        <Route 
          path="/*" 
          element={
            <RequireAuth>
              <HomeModule />
            </RequireAuth>
          } 
        />

        {/* 兜底路由：所有未匹配的路由跳登录 */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;