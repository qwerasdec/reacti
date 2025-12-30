import { useState } from 'react';
import Login from './Login';
import Quiz from './Quiz';

// 模拟题目数据
const questions = [
  {
    id: 1,
    title: 'p标签是干什么用的?',
    options: [
      '实现换行的',
      '显示图片的',
      '制作按钮的',
      '实现分段的'
    ],
    correctAnswer: '实现分段的'
  },
  // 可添加更多题目...
];

export default function App() {
  const [isLogin, setIsLogin] = useState(false);
  const [username, setUsername] = useState('');

  return (
    <div>
      {!isLogin ? (
        <Login setIsLogin={setIsLogin} setUsername={setUsername} />
      ) : (
        <Quiz 
          username={username} 
          questions={questions} 
          setIsLogin={setIsLogin} 
        />
      )}
    </div>
  );
}