import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { FaPaperPlane, FaTrashAlt, FaSpinner, FaCopy, FaSave } from 'react-icons/fa';
import './App.css';

function App() {
  // 核心状态
  const [messages, setMessages] = useState([
    { role: 'assistant', content: '你好！我是 AI 助手，你可以问我任何问题，我会尽力解答～' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [apiKey, setApiKey] = useState(localStorage.getItem('openai_api_key') || '');
  const [showApiConfig, setShowApiConfig] = useState(false);
  
  // 滚动和自动聚焦
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // 自动滚动到底部
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    inputRef.current?.focus();
  }, [messages]);

  // 保存 API Key 到本地存储
  const saveApiKey = () => {
    if (apiKey.trim()) {
      localStorage.setItem('openai_api_key', apiKey.trim());
      setError('');
      alert('API Key 保存成功！');
      setShowApiConfig(false);
    } else {
      setError('请输入有效的 API Key');
    }
  };

  // 调用 OpenAI API（核心功能）
  const sendMessage = async () => {
    // 校验输入
    if (!inputValue.trim() || isLoading) return;
    if (!apiKey.trim()) {
      setError('请先配置 OpenAI API Key');
      setShowApiConfig(true);
      return;
    }

    // 1. 添加用户消息到对话列表
    const userMessage = { role: 'user', content: inputValue.trim() };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInputValue('');
    setError('');
    setIsLoading(true);

    try {
      // 2. 调用 OpenAI GPT-3.5-turbo API
      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-3.5-turbo',
          messages: newMessages, // 传递完整上下文，支持多轮对话
          temperature: 0.7, // 回答的随机性（0-1）
          max_tokens: 2000 // 最大回复长度
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey.trim()}`
          },
          timeout: 30000 // 超时时间 30 秒
        }
      );

      // 3. 解析并添加 AI 回复
      const aiReply = response.data.choices[0].message.content;
      setMessages(prev => [...prev, { role: 'assistant', content: aiReply }]);

    } catch (err) {
      // 详细错误处理
      let errorMsg = '请求失败：';
      if (err.response?.status === 401) {
        errorMsg += 'API Key 无效或过期，请检查后重新配置';
        setShowApiConfig(true);
      } else if (err.response?.status === 429) {
        errorMsg += 'API 调用次数超限，请稍后再试';
      } else if (err.timeout) {
        errorMsg += '请求超时，请检查网络';
      } else {
        errorMsg += err.response?.data?.error?.message || err.message;
      }
      setError(errorMsg);
      // 添加错误提示到对话列表
      setMessages(prev => [...prev, { role: 'assistant', content: '抱歉，我暂时无法回答你的问题：' + errorMsg }]);
    } finally {
      setIsLoading(false);
    }
  };

  // 清空对话历史
  const clearMessages = () => {
    setMessages([{ role: 'assistant', content: '你好！我是 AI 助手，你可以问我任何问题～' }]);
    setError('');
  };

  // 复制 AI 回复
  const copyMessage = (content) => {
    navigator.clipboard.writeText(content)
      .then(() => alert('回复已复制到剪贴板！'))
      .catch(() => setError('复制失败，请手动复制'));
  };

  // 回车发送（shift+回车换行）
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="app-container">
      {/* 头部 */}
      <header className="app-header">
        <h1>AI 智能对话助手</h1>
        <div className="header-actions">
          <button 
            onClick={() => setShowApiConfig(!showApiConfig)}
            className="config-btn"
          >
            <FaSave /> {showApiConfig ? '关闭配置' : 'API 配置'}
          </button>
          <button onClick={clearMessages} className="clear-btn">
            <FaTrashAlt /> 清空对话
          </button>
        </div>
      </header>

      {/* API Key 配置区域 */}
      {showApiConfig && (
        <div className="api-config">
          <div className="config-item">
            <label>OpenAI API Key：</label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
              className="api-input"
            />
            <button onClick={saveApiKey} className="save-btn">
              <FaSave /> 保存
            </button>
          </div>
          <p className="config-tip">
            你可以在 <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer">OpenAI 官网</a> 获取 API Key
          </p>
        </div>
      )}

      {/* 错误提示 */}
      {error && <div className="error-message">{error}</div>}

      {/* 对话列表 */}
      <div className="chat-container">
        {messages.map((msg, index) => (
          <div 
            key={index} 
            className={`message ${msg.role === 'user' ? 'user-message' : 'ai-message'}`}
          >
            <div className="message-avatar">
              {msg.role === 'user' ? '👤' : '🤖'}
            </div>
            <div className="message-content">
              {msg.content}
              {/* 仅 AI 回复显示复制按钮 */}
              {msg.role === 'assistant' && (
                <button 
                  onClick={() => copyMessage(msg.content)}
                  className="copy-btn"
                  title="复制回复"
                >
                  <FaCopy />
                </button>
              )}
            </div>
          </div>
        ))}
        {/* 加载状态 */}
        {isLoading && (
          <div className="message ai-message">
            <div className="message-avatar">🤖</div>
            <div className="message-content loading">
              <FaSpinner className="loader" />
              <span>AI 正在思考中...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* 输入区域 */}
      <div className="input-container">
        <textarea
          ref={inputRef}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="输入你的问题（如：如何学习React？北京今天的天气？），按回车发送..."
          disabled={isLoading}
          className="message-input"
        />
        <button 
          onClick={sendMessage} 
          disabled={isLoading || !inputValue.trim()}
          className="send-btn"
          title="发送消息"
        >
          <FaPaperPlane />
        </button>
      </div>
    </div>
  );
}

export default App;