import { useState } from 'react';

export default function Login({ setIsLogin, setUsername }) {
  const [inputName, setInputName] = useState('');
  const [error, setError] = useState('');

  // 登录验证
  const handleLogin = () => {
    // 用户名长度验证（6~18位）
    if (inputName.length < 6 || inputName.length > 18) {
      setError('用户名长度必须是6~18位');
      return;
    }
    // 模拟JWT登录（实际需调用后端接口）
    setUsername(inputName);
    setIsLogin(true);
    setError('');
  };

  return (
    <div>
      <h2>登录</h2>
      <input
        type="text"
        value={inputName}
        onChange={(e) => setInputName(e.target.value)}
        placeholder="输入用户名"
      />
      <button onClick={handleLogin}>登录</button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}