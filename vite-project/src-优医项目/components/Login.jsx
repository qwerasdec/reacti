import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Login = () => {
  // 原有状态保持不变
  const [form, setForm] = useState({ phone: '', code: '' });
  const [error, setError] = useState('');
  const [countdown, setCountdown] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  // 原有方法（手机号验证码登录）保持不变
  const validatePhone = () => {
    if (!/^1[3-9]\d{9}$/.test(form.phone)) {
      setError('手机号格式错误，请输入11位有效手机号');
      return false;
    }
    setError('');
    return true;
  };

  const sendCode = async () => {
    if (!validatePhone()) return;
    try {
      const res = await fetch('http://localhost:3001/send-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: form.phone }),
      });
      const data = await res.json();
      if (data.success) {
        setError('验证码已发送，控制台可查看！');
        setCountdown(60);
        const timer = setInterval(() => {
          setCountdown(prev => (prev <= 1 ? (clearInterval(timer), 0) : prev - 1));
        }, 1000);
      } else {
        setError(data.message || '发送验证码失败');
      }
    } catch (err) {
      setError(`网络错误：${err.message}`);
    }
  };

  const handleLogin = async () => {
    if (!validatePhone()) return;
    if (!form.code) {
      setError('请输入6位验证码');
      return;
    }
    try {
      const res = await fetch('http://localhost:3001/verify-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: form.phone, code: form.code }),
      });
      const data = await res.json();
      if (data.success) {
        localStorage.setItem('token', 'user-token-' + form.phone);
        navigate(from, { replace: true });
      } else {
        setError(data.message || '验证码错误或已过期');
      }
    } catch (err) {
      setError(`登录失败：${err.message}`);
    }
  };

  // 新增：微信登录跳转（前端只需跳转到后端的微信授权接口）
  const handleWechatLogin = () => {
    // 跳转到后端的微信授权接口，后端会重定向到微信扫码页
    window.location.href = 'http://localhost:3001/api/wechat/login';
  };

  return (
    <div style={{ 
      padding: '20px', 
      maxWidth: '350px', 
      margin: '50px auto', 
      border: '1px solid #eee', 
      borderRadius: '8px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ textAlign: 'center', color: '#333' }}>登录</h2>
      
      {/* 错误提示 */}
      {error && (
        <div style={{ 
          color: error.includes('成功') ? '#00bfa5' : 'red', 
          textAlign: 'center', 
          margin: '10px 0',
          padding: '8px',
          backgroundColor: error.includes('成功') ? '#e0f2f1' : '#ffebee',
          borderRadius: '4px'
        }}>
          {error}
        </div>
      )}
      
      {/* 手机号登录表单（原有） */}
      <div style={{ margin: '15px 0' }}>
        <label style={{ display: 'block', marginBottom: '5px', color: '#666' }}>手机号：</label>
        <input
          type="text"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value.trim() })}
          style={{ 
            width: '100%', 
            padding: '10px', 
            boxSizing: 'border-box',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '14px'
          }}
          placeholder="请输入11位手机号"
          maxLength={11}
        />
      </div>
      
      <div style={{ margin: '15px 0', display: 'flex', gap: '10px', alignItems: 'flex-end' }}>
        <div style={{ flex: 1 }}>
          <label style={{ display: 'block', marginBottom: '5px', color: '#666' }}>验证码：</label>
          <input
            type="text"
            value={form.code}
            onChange={(e) => setForm({ ...form, code: e.target.value.trim() })}
            style={{ 
              width: '100%', 
              padding: '10px', 
              boxSizing: 'border-box',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '14px'
            }}
            placeholder="请输入6位验证码"
            maxLength={6}
          />
        </div>
        <button 
          onClick={sendCode}
          disabled={countdown > 0 || !form.phone}
          style={{ 
            width: '120px', 
            padding: '10px 0', 
            background: countdown > 0 || !form.phone ? '#ccc' : '#4096ff', 
            color: '#fff', 
            border: 'none', 
            borderRadius: '4px', 
            cursor: (countdown > 0 || !form.phone) ? 'not-allowed' : 'pointer',
            fontSize: '14px'
          }}
        >
          {countdown > 0 ? `${countdown}秒后重发` : '发送验证码'}
        </button>
      </div>
      
      <button 
        onClick={handleLogin}
        style={{ 
          width: '100%', 
          padding: '12px', 
          background: '#4096ff', 
          color: '#fff', 
          border: 'none', 
          borderRadius: '4px', 
          cursor: 'pointer',
          fontSize: '16px',
          marginTop: '10px'
        }}
      >
        手机号登录
      </button>

      {/* 新增：第三方登录分隔线 */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        margin: '20px 0',
        color: '#999',
        fontSize: '12px'
      }}>
        <div style={{ flex: 1, height: '1px', backgroundColor: '#eee' }}></div>
        <span style={{ margin: '0 10px' }}>其他登录方式</span>
        <div style={{ flex: 1, height: '1px', backgroundColor: '#eee' }}></div>
      </div>

      {/* 新增：微信登录按钮 */}
      <button 
        onClick={handleWechatLogin}
        style={{ 
          width: '100%', 
          padding: '12px', 
          background: '#07c160', // 微信绿
          color: '#fff', 
          border: 'none', 
          borderRadius: '4px', 
          cursor: 'pointer',
          fontSize: '16px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        <span style={{ fontSize: '20px', marginRight: '8px' }}>📱</span>
        微信扫码登录
      </button>
      
      <p style={{ 
        textAlign: 'center', 
        fontSize: '12px', 
        color: '#999', 
        marginTop: '15px'
      }}>
        测试账号：18532651077（验证码在后端控制台查看）
      </p>
    </div>
  );
};

export default Login;