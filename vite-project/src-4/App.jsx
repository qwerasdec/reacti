import { useState, useEffect, useRef } from 'react';

// 真实后端接口地址（替换为你的后端地址）
const API_URL = '/api/memos';

const MemoApp = () => {
  const [memos, setMemos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false); // 重命名loading为isLoading避免混淆
  const editInputRef = useRef(null);
  const [editingId, setEditingId] = useState(null);

  // 初始化获取备忘录
  useEffect(() => {
    const fetchMemos = async () => {
      setIsLoading(true);
      try {
        // 真实接口请求：
        // const res = await axios.get(API_URL);

        // setMemos(res.data);
        
        // 本地存储模拟（测试用）
        const localMemos = JSON.parse(localStorage.getItem('memos') || '[]');
        setMemos(localMemos);
      } catch (err) {
        console.error('获取备忘录失败:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchMemos();
  }, []);

  // 输入框回车新增
  const handleAddMemo = async (e) => {
    if (e.key !== 'Enter' || !inputValue.trim()) return;
    setIsLoading(true);
    try {
      // 真实接口：
      // const res = await axios.post(API_URL, { content: inputValue.trim(), completed: false });
      // setMemos(prev => [...prev, res.data]);

      // 本地存储模拟
      const newMemo = { id: Date.now(), content: inputValue.trim(), completed: false };
      const newMemos = [...memos, newMemo];
      setMemos(newMemos);
      localStorage.setItem('memos', JSON.stringify(newMemos));
      setInputValue('');
    } catch (err) {
      console.error('新增备忘录失败:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // 切换完成状态
  const toggleComplete = async (id) => {
    setIsLoading(true);
    try {
      const targetMemo = memos.find(item => item.id === id);
      const updatedMemo = { ...targetMemo, completed: !targetMemo.completed };
      
      // 真实接口：
      // await axios.put(`${API_URL}/${id}`, updatedMemo);
      
      // 本地存储模拟
      const newMemos = memos.map(item => item.id === id ? updatedMemo : item);
      setMemos(newMemos);
      localStorage.setItem('memos', JSON.stringify(newMemos));
    } catch (err) {
      console.error('更新状态失败:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // 删除单条
  const handleDelete = async (id) => {
    setIsLoading(true);
    try {
      // 真实接口：
      // await axios.delete(`${API_URL}/${id}`);
      
      // 本地存储模拟
      const newMemos = memos.filter(item => item.id !== id);
      setMemos(newMemos);
      localStorage.setItem('memos', JSON.stringify(newMemos));
    } catch (err) {
      console.error('删除备忘录失败:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // 编辑相关
  const startEditing = (id, content) => {
    setEditingId(id);
    setInputValue(content);
    setTimeout(() => editInputRef.current?.focus(), 0);
  };
  const finishEditing = async (e) => {
    if ((e.type === 'keydown' && e.key !== 'Enter') || !inputValue.trim() || !editingId) return;
    setIsLoading(true);
    try {
      const updatedMemo = { id: editingId, content: inputValue.trim(), completed: memos.find(item => item.id === editingId).completed };
      
      // 真实接口：
      // await axios.put(`${API_URL}/${editingId}`, updatedMemo);
      
      // 本地存储模拟
      const newMemos = memos.map(item => item.id === editingId ? updatedMemo : item);
      setMemos(newMemos);
      localStorage.setItem('memos', JSON.stringify(newMemos));
      setEditingId(null);
      setInputValue('');
    } catch (err) {
      console.error('编辑备忘录失败:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // 清空所有
  const handleClearAll = async () => {
    setIsLoading(true);
    try {
      // 真实接口：
      // await axios.delete(API_URL);
      
      // 本地存储模拟
      setMemos([]);
      localStorage.setItem('memos', '[]');
    } catch (err) {
      console.error('清空失败:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // 统计数量
  const ongoingCount = memos.filter(item => !item.completed).length;
  const completedCount = memos.filter(item => item.completed).length;

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
      <div style={{ display:'flex'}}>
      <h2>备忘录</h2>

      {/* 输入框（修复异常显示） */}
      <input
        type="text"
        placeholder="请添加一条备忘信息"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={editingId ? finishEditing : handleAddMemo}
        onBlur={finishEditing}
        ref={editInputRef}
        style={{ width: '350px', padding: '8px', marginBottom: '40px', margin:"20px" }}
        disabled={isLoading} // 加载时禁用输入
      />
      </div>
      

      {/* Loading效果（优化：只在请求时显示，且不遮挡输入框） */}
      {isLoading && (
        <div style={{ color: '#666', marginBottom: '10px' }}>加载中...</div>
        
      )}

      {/* 正在进行中 */}
      <div>
        <h3>正在进行中 ({ongoingCount})</h3>
        {ongoingCount > 0 ? (
          memos.filter(item => !item.completed).map(item => (
            <div key={item.id} style={{ display: 'flex', alignItems: 'center', margin: '5px 0', padding: '8px', border: '1px solid #eee' }}>
              <input
                type="checkbox"
                checked={item.completed}
                onChange={() => toggleComplete(item.id)}
                disabled={isLoading}
              />
              <span
                onClick={() => startEditing(item.id, item.content)}
                style={{ marginLeft: '8px', flex: 1, cursor: 'pointer' }}
              >
                {item.content}
              </span>
              <button onClick={() => handleDelete(item.id)} style={{ marginLeft: '8px' }} disabled={isLoading}>
                删除
              </button>
            </div>
          ))
        ) : (
          <p style={{ color: '#999' }}>暂无待办事项</p>
        )}
      </div>

      {/* 已经完成 */}
      <div style={{ marginTop: '20px' }}>
        <h3>已经完成 ({completedCount})</h3>
        {completedCount > 0 ? (
          memos.filter(item => item.completed).map(item => (
            <div key={item.id} style={{ display: 'flex', alignItems: 'center', margin: '5px 0', padding: '8px', border: '1px solid #eee', textDecoration: 'line-through', color: '#999' }}>
              <input
                type="checkbox"
                checked={item.completed}
                onChange={() => toggleComplete(item.id)}
                disabled={isLoading}
              />
              <span
                onClick={() => startEditing(item.id, item.content)}
                style={{ marginLeft: '8px', flex: 1, cursor: 'pointer' }}
              >
                {item.content}
              </span>
              <button onClick={() => handleDelete(item.id)} style={{ marginLeft: '8px' }} disabled={isLoading}>
                删除
              </button>
            </div>
          ))
        ) : (
          <p style={{ color: '#999' }}>暂无已完成事项</p>
        )}
      </div>

      {/* 清空所有 */}
      <button 
        onClick={handleClearAll} 
        style={{ marginTop: '25px', marginLeft:"430px" }}
        disabled={isLoading || memos.length === 0}
      >
        清空所有
      </button>
    </div>
  );
};

export default MemoApp;