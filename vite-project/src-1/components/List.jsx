import { useState } from 'react';
import ReplyItem from './ReplyItem';

// 模拟删除留言接口
const mockDeleteMessageApi = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ code: 200, msg: '删除成功' });
    }, 300);
  });
};

// 模拟回复留言接口
const mockReplyApi = (messageId, content, username) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        code: 200,
        data: {
          id: Date.now(),
          username,
          content,
          time: new Date().toLocaleString()
        }
      });
    }, 300);
  });
};

function List({ messages, currentUser, deleteMessage, updateMessage }) {
  const [replyContent, setReplyContent] = useState('');
  const [activeMessageId, setActiveMessageId] = useState(null);

  // 回复留言
  const handleReply = async (messageId) => {
    if (!replyContent.trim()) return;
    const res = await mockReplyApi(messageId, replyContent, currentUser);
    updateMessage(messageId, 'replies', [...messages.find(item => item.id === messageId).replies, res.data]);
    setReplyContent('');
    setActiveMessageId(null);
  };

  // 删除回复
  const handleDeleteReply = (messageId, replyId) => {
    const newMessages = messages.map(msg => {
      if (msg.id === messageId) {
        return { ...msg, replies: msg.replies.filter(r => r.id !== replyId) };
      }
      return msg;
    });
    updateMessage(messageId, 'replies', newMessages.find(item => item.id === messageId).replies);
  };

  return (
    <div style={{  padding: '10px', margin: '10px 0' }}>
      {messages.map((msg) => (
        <div key={msg.id} style={{ margin: '15px 0', paddingBottom: '10px', borderBottom: '1px dashed #eee' }}>
          <div>• {msg.username}</div>
          <div>{msg.content}</div>
          <div style={{ fontSize: '12px', color: '#999' }}>{msg.time}</div>
          <div style={{ marginTop: '5px' }}>
            <button 
              onClick={() => setActiveMessageId(activeMessageId === msg.id ? null : msg.id)}
              style={{ fontSize: '12px', marginRight: '5px' }}
            >
              回复
            </button>
            <button 
              onClick={async () => {
                await mockDeleteMessageApi(msg.id);
                deleteMessage(msg.id);
              }}
              style={{ fontSize: '12px' }}
            >
              删除
            </button>
          </div>

          {/* 回复输入框 */}
          {activeMessageId === msg.id && (
            <div style={{ marginTop: '10px' }}>
              <textarea
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                style={{ marginBottom: '5px' }}
              />
              <button onClick={() => handleReply(msg.id)} style={{ fontSize: '12px' }}>提交回复</button>
            </div>
          )}

          {/* 回复列表 */}
          {msg.replies.map(reply => (
            <ReplyItem 
              key={reply.id} 
              reply={reply} 
              messageId={msg.id} 
              deleteReply={handleDeleteReply} 
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default List;