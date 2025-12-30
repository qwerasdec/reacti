import { useState, useEffect, useRef } from 'react';


const API_URL = '/api/memos';

const MemoApp = () => {
  const [memos, setMemos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false); // 重命名loading为isLoading避免混淆
  const editInputRef = useRef(null);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const fetchMemos = async () => {
      setIsLoading(true);
      try {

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


  const handleAddMemo = async (e) => {
    if (e.key !== 'Enter' || !inputValue.trim()) return;
    setIsLoading(true);
    try {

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


  const toggleComplete = async (id) => {
    setIsLoading(true);
    try {
      const targetMemo = memos.find(item => item.id === id);
      const updatedMemo = { ...targetMemo, completed: !targetMemo.completed };
      

      const newMemos = memos.map(item => item.id === id ? updatedMemo : item);
      setMemos(newMemos);
      localStorage.setItem('memos', JSON.stringify(newMemos));
    } catch (err) {
      console.error('更新状态失败:', err);
    } finally {
      setIsLoading(false);
    }
  };


  const handleDelete = async (id) => {
    setIsLoading(true);
    try {

      const newMemos = memos.filter(item => item.id !== id);
      setMemos(newMemos);
      localStorage.setItem('memos', JSON.stringify(newMemos));
    } catch (err) {
      console.error('删除备忘录失败:', err);
    } finally {
      setIsLoading(false);
    }
  };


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


  const handleClearAll = async () => {
    setIsLoading(true);
    try {

      setMemos([]);
      localStorage.setItem('memos', '[]');
    } catch (err) {
      console.error('清空失败:', err);
    } finally {
      setIsLoading(false);
    }
  };


  const ongoingCount = memos.filter(item => !item.completed).length;
  const completedCount = memos.filter(item => item.completed).length;

  return (
    <div >
      <div style={{ display:'flex'}}>
      <h2>备忘录</h2>


      <input
        type="text"
        placeholder="请添加一条备忘信息"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={editingId ? finishEditing : handleAddMemo}
        onBlur={finishEditing}
        ref={editInputRef}
        style={{ width: '350px', padding: '8px', marginBottom: '40px', margin:"20px" }}
        disabled={isLoading} 
      />
      </div>
      


      {isLoading && (
        <div style={{ color: '#666', marginBottom: '10px' }}>加载中...</div>
        
      )}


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


      <div style={{ marginTop: '20px' }}>
        <h3>已经完成 ({completedCount})</h3>
        {completedCount > 0 ? (
          memos.filter(item => item.completed).map(item => (
            <div key={item.id} >
              <input
                type="checkbox"
                checked={item.completed}
                onChange={() => toggleComplete(item.id)}
                disabled={isLoading}
              />
              <span
                onClick={() => startEditing(item.id, item.content)}
             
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