import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// 模拟登录接口
const mockLoginApi = (username, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username === '张三' && password === '123456') {
        resolve({ code: 200, token: 'mock-token-123', msg: '登录成功' });
      } else {
        reject({ code: 400, msg: '用户名或密码错误' });
      }
    }, 500);
  });
};

function Login({ setToken, setCurrentUser }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isDisabled, setIsDisabled] = useState(true);
  const navigate = useNavigate();

  // 校验输入，控制登录按钮禁用状态
  const checkInput = () => {
    setIsDisabled(!(username.trim() && password.trim()));
  };

  const handleLogin = async () => {
    try {
      const res = await mockLoginApi(username, password);
      setToken(res.token);
      setCurrentUser(username);
      // 清空输入框
      setUsername('');
      setPassword('');
      // 跳转到留言页
      navigate('/message-board');
    } catch (err) {
      alert(err.msg);
    }
  };

  return (
    <div style={{ width: '300px', margin: '50px auto', padding: '20px', border: '1px solid #ccc' }}>
      <h2 style={{ textAlign: 'center' }}>登录</h2>
      <div style={{ margin: '15px 0' }}>
        <label>用户名：</label>
        <input
          type="text"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
            checkInput();
          }}
          style={{ marginLeft: '8px', width: '180px' }}
        />
      </div>
      <div style={{ margin: '15px 0' }}>
        <label>密码：</label>
        <input
          type="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            checkInput();
          }}
          style={{ marginLeft: '15px', width: '180px' }}
        />
      </div>
      <button
        onClick={handleLogin}
        disabled={isDisabled}
        style={{
          width: '100%',
          padding: '8px',
          backgroundColor: isDisabled ? '#eee' : '#ddd',
          border: 'none',
          cursor: isDisabled ? 'not-allowed' : 'pointer'
        }}
      >
        登录
      </button>
    </div>
  );
}

export default Login; 5