import React from "react";
import { Link, Routes, Route, useLocation } from 'react-router-dom';
import HomePage from './components/HomePage';
import Jiankang from './components/jiankang';
import My from './components/My';
import Xi from './components/xi';

const HomeModule = () => {
  // 获取当前路由，用于高亮选中的导航项（替代原isActive写法，更稳定）
  const location = useLocation();
  
  // 导航项配置（统一管理，更易维护）
  const navItems = [
    { path: '/', label: '首页' },
    { path: '/health-wiki', label: '健康百科'},
    { path: '/message-center', label: '消息中心'},
    { path: '/my', label: '我的'},
  ];

  // 导航容器样式
  const navContainer = {
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: '60px',
    borderTop: '1px solid #e5e5e5',
    backgroundColor: '#ffffff',
  };

  // 导航项基础样式
  const navItemBase = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textDecoration: 'none',
    color: '#666666',
    fontSize: '12px',
    gap: '4px',
    flex: 1,
    height: '100%',
  };

  // 导航项选中样式
  const navItemActive = {
    color: '#00b38a',
    fontWeight: 'bold',
  };

  // 页面内容容器（避免被底部导航遮挡）
  const contentContainer = {
    paddingBottom: '70px',
    minHeight: 'calc(100vh - 70px)',
    padding: '20px',
  };

  return (
    <div>
      {/* 页面内容区域 */}
      <div style={contentContainer}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/health-wiki" element={<Jiankang />} />
          <Route path="/message-center" element={<Xi />} />
          <Route path="/my" element={<My />} />
        </Routes>
      </div>

      {/* 底部导航栏 */}
      <nav style={navContainer}>
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            style={{
              ...navItemBase,
              ...(location.pathname === item.path ? navItemActive : {}),
            }}
          >
            <span style={{ fontSize: '16px' }}>{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default HomeModule;