import { useState } from 'react';
import PositionList from './PositionList';
import './index.css';

// 直接在App里写登录表单组件
function LoginForm({ onLogin }) {
  const [form, setForm] = useState({ phone: '', password: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (error) setError('');
  };

  const handleLogin = () => {
    const { phone, password } = form;
    if (!phone || !password) {
      setError('手机号/密码不能为空');
      return;
    }
    if (phone.length !== 11) {
      setError('手机号必须是11位');
      return;
    }
    if (password.length < 6 || password.length > 15) {
      setError('密码长度为6-15位');
      return;
    }

    setTimeout(() => {
      const isSuccess = phone === '13800138000' && password === '123456';
      if (isSuccess) {
        onLogin();
        setError('');
      } else {
        setError('登录失败：账号或密码错误');
      }
    }, 500);
  };

  return (
    <div style={{ width: 300, margin: '50px auto' }}>
      <div style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' }}>
        系统登录
      </div>
      <div className="login-tabs">
        <span>密码登录</span>/
        <span>验证码登录</span>
      </div>
      <div className="form-item">
        <label>手机号/账号</label>
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="请输入手机号"
          maxLength={11}
        />
      </div>
      <div className="form-item">
        <label>密码</label>
        <div style={{ position: 'relative' }}>
          <input
            name="password"
            type={showPwd ? 'text' : 'password'}
            value={form.password}
            onChange={handleChange}
            placeholder="请输入密码"
          />
          <button
            type="button"
            style={{ 
              position: 'absolute', 
              right: '8px', 
              top: '50%', 
              transform: 'translateY(-50%)',
              border: 'none', 
              background: 'transparent',
              fontSize: 12,
              color: '#666'
            }}
            onClick={() => setShowPwd(!showPwd)}
          >
            {showPwd ? '隐藏' : '显示'}
          </button>
        </div>
      </div>
      {error && <div className="error-tip">{error}</div>}
      <button className="btn btn-primary" onClick={handleLogin}>
        登录
      </button>
      <div className="register-tip">
        没有账号？<a href="#">立即注册</a>
      </div>
    </div>
  );
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  return (
    <div className="App">
      {!isLoggedIn ? (
        <LoginForm onLogin={handleLoginSuccess} />
      ) : (
        <PositionList />
      )}
    </div>
  );
}

export default App;