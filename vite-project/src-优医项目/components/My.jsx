import React, { useEffect, useState } from 'react';
// 若有导航/退出登录相关依赖，保留你原有导入，这里仅展示核心代码

function My() {
  // 定义手机号状态，用于页面渲染
  const [phone, setPhone] = useState('');

  // 页面加载时获取并设置手机号（核心修改）
  useEffect(() => {
    // 方案 A：固定展示指定手机号（推荐，修改后直接生效，无需依赖登录状态）
    const targetPhone = '18532651077'; // 这里替换成你想要展示的手机号
    setPhone(targetPhone);


  }, []);

  // （可选）手机号脱敏处理（若你想展示 138****8000 格式，保留此函数；否则删除）
  const formatPhone = (phoneNum) => {
    if (!phoneNum || phoneNum.length !== 11) return '未绑定手机号';
    return phoneNum.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2');
  };

  return (
    <div className="my-page" style={{ padding: '20px' }}>
      <h3>我的个人中心</h3>
      <div className="user-info" style={{ marginTop: '20px', fontSize: '16px' }}>
        {/* 核心：渲染修改后的手机号（如需完整展示，直接写 {phone}；如需脱敏，写 {formatPhone(phone)}） */}
        <p>绑定手机号：{formatPhone(phone)}</p>
      </div>

      {/* 你原有页面的其他内容（如退出登录、个人设置等），保留不变 */}
      {/* 示例：退出登录按钮（保留你原有代码，无需修改） */}
      <button 
        style={{ marginTop: '30px', padding: '8px 16px', cursor: 'pointer' }}
        onClick={() => {
          localStorage.removeItem('token');
          alert('退出登录成功');
          // 如需跳转登录页，保留你原有导航逻辑
        }}
      >
        退出登录
      </button>
    </div>
  );
}

export default My;