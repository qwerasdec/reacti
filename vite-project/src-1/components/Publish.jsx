import { useState } from 'react';

// 模拟发布留言接口
const mockPublishApi = (content, username) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        code: 200,
        data: {
          id: Date.now(), // 用时间戳当唯一ID
          username,
          content,
          time: new Date().toLocaleString(),
          replies: []
        }
      });
    }, 300);
  });
};

function Publish({ currentUser, addMessage }) {
  const [content, setContent] = useState('');

  const handlePublish = async () => {
    if (!content.trim()) return;
    const res = await mockPublishApi(content, currentUser);
    addMessadge(res.data); // 传递新留言到父组件
    setContent(''); // 清空输入框
  };

  return (
    <div style={{  padding: '10px', margin: '10px 0' }}>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        style={{   marginBottom: '10px' }}
      />
      <button onClick={handlePublish} >发布</button>
      <div ></div>
    </div>
  );
}

export default Publish;