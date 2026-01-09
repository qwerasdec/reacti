import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Publish from '../components/Publish';
import List from '../components/List';

function MessageBoard({ currentUser }) {
  // 从localStorage读取留言（模拟持久化）
  const [messages, setMessages] = useState(JSON.parse(localStorage.getItem('messages')) || []);

  // 新增留言（插在最前面）
  const addMessage = (newMsg) => {
    const newMessages = [newMsg, ...messages];
      setMessages(newMessages);
      
  };

  // 删除留言
  const deleteMessage = (id) => {
    const newMessages = messages.filter(msg => msg.id !== id);
    setMessages(newMessages);
  };

  // 更新留言（比如新增回复）
  const updateMessage = (id, key, value) => {
    const newMessages = messages.map(msg => {
      if (msg.id === id) {
        return { ...msg, [key]: value };
      }
      return msg;
    });
    setMessages(newMessages);
  };

  // 同步留言到localStorage（实现刷新/重新登录后保留）
  useEffect(() => {
    localStorage.setItem('messages', JSON.stringify(messages));
  }, [messages]);

  return (
    <div style={{ width: '80%', margin: '20px auto' }}>
      <Header currentUser={currentUser} />
      <Publish currentUser={currentUser} addMessage={addMessage} />
      <List 
        messages={messages} 
        currentUser={currentUser} 
        deleteMessage={deleteMessage} 
        updateMessage={updateMessage} 
      />
    </div>
  );
}

export default MessageBoard;