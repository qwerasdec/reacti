import { useState, useRef, useEffect } from 'react';
import './TodoApp.css';

function TodoApp() {
  // 任务列表状态
  const [tasks, setTasks] = useState([

  ]);
  // 输入框状态
  const [inputText, setInputText] = useState('');
  // 编辑状态
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const inputRef = useRef(null);
  const editRef = useRef(null);

  // 待办数量统计
  const todoCount = tasks.filter(task => !task.completed).length;

  // 输入框聚焦显示按钮
  const [showAddBtn, setShowAddBtn] = useState(false);

  // 添加任务
  const handleAddTask = () => {
    if (inputText.trim()) {
      const newTask = {
        id: Date.now(),
        text: inputText.trim(),
        completed: false
      };
      setTasks([...tasks, newTask]);
      setInputText('');
    }
  };

  // 切换任务完成状态
  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  // 开始编辑
  const startEdit = (task) => {
    setEditingId(task.id);
    setEditText(task.text);
    // 下次渲染后聚焦并移到末尾
    useEffect(() => {
      if (editRef.current) {
        const input = editRef.current;
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
    }, [editingId]);
  };

  // 完成编辑（回车）
  const finishEdit = (id) => {
    if (editText.trim()) {
      setTasks(tasks.map(task => 
        task.id === id ? { ...task, text: editText.trim() } : task
      ));
      setEditingId(null);
    }
  };

  // 删除任务
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="todo-container">
      <h2>待办事项 {todoCount > 0 && `(${todoCount})`}</h2>
      
      {/* 输入区域 */}
      <div className="input-area">
        <input
          type="text"
          ref={inputRef}
          placeholder="你想做点什么？"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onFocus={() => setShowAddBtn(true)}
          onBlur={() => setTimeout(() => setShowAddBtn(false), 200)}
          onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
        />
        {showAddBtn && (
          <button 
            onClick={handleAddTask}
            disabled={!inputText.trim()}
          >
            新建
          </button>
        )}

      </div>

      {/* 待办列表 */}
      <div className="todo-list">
        {tasks
          .filter(task => !task.completed)
          .map(task => (
            <div 
              key={task.id} 
              className="task-item"q
              onMouseEnter={(e) => e.currentTarget.classList.add('hover')}
              onMouseLeave={(e) => e.currentTarget.classList.remove('hover')}
            >
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
              />
              {editingId === task.id ? (
                <input
                  ref={editRef}
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && finishEdit(task.id)}
                />
              ) : (
                <span onClick={() => startEdit(task)}>{task.text}</span>
              )}
              <button onClick={() => deleteTask(task.id)}>删除</button>
            </div>
          ))}
      </div>

      {/* 已完成列表 */}
      {tasks.some(task => task.completed) && (
        <div className="completed-section">
          <h3>已完成</h3>
          <div className="completed-list">
            {tasks
              .filter(task => task.completed)
              .map(task => (
                <div key={task.id} className="task-item">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                  />
                  <span className="completed-text">{task.text}</span>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default TodoApp;