import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Login = () => {
  const [form, setForm] = useState({ phone: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/write';

  // 表单校验
  const validate = () => {
    if (!/^1[3-9]\d{9}$/.test(form.phone)) {
      setError('手机号格式错误（11位，以13/14/15开头）');
      return false;
    }
    if (form.password.length < 6) {
      setError('密码不少于6位');
      return false;
    }
    setError('');
    return true;
  };

  // 纯前端登录（无需后端）
  const handleLogin = () => {
    if (!validate()) return;
    // 测试账号：13812345678 / 123456
    if (form.phone === '13812345678' && form.password === '123456') {
      localStorage.setItem('token', 'fake-token-123'); // 存token
      navigate(from, { replace: true });
    } else {
      setError('账号或密码错误（测试账号：13812345678/123456）');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '350px', margin: '50px auto', border: '1px solid #eee', borderRadius: '8px' }}>
      <h2 style={{ textAlign: 'center' }}>用户登录</h2>
      {error && <div style={{ color: 'red', textAlign: 'center' }}>{error}</div>}
      
      <div style={{ margin: '15px 0' }}>
        <label>手机号：</label>
        <input
          type="text"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          placeholder="测试账号：13812345678"
        />
      </div>
      
      <div style={{ margin: '15px 0' }}>
        <label>密码：</label>
        <input
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          placeholder="测试密码：123456"
        />
      </div>
      
      <button 
        onClick={handleLogin}
        style={{ width: '100%', padding: '10px', background: '#4096ff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
      >
        登录
      </button>
    </div>
  );
};

export default Login;