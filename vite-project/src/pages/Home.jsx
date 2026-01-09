import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { getVideoList } from '../api/videoApi';

// 首页组件（所有JSX代码都在这里）
const Home = () => {
  // 核心状态
  const [activeTab, setActiveTab] = useState("首页");
  const [showAllTabs, setShowAllTabs] = useState(false);
  const [allVideos, setAllVideos] = useState([]);
  const bottomRef = useRef(null);

  // Tab列表
  const tabs = ["首页", "动画", "番剧", "国创", "音乐", "舞蹈"];

  // 切换Tab加载数据
  useEffect(() => {
    getVideoList(activeTab).then(data => setAllVideos(data));
  }, [activeTab]);

  // 滚动加载更多
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        getVideoList(activeTab).then(newData => setAllVideos(prev => [...prev, ...newData]));
      }
    });
    if (bottomRef.current) observer.observe(bottomRef.current);
    return () => observer.disconnect();
  }, [activeTab]);

  // JSX渲染（所有页面结构都在这里）
  return (
    <div>
      {/* 搜索入口 */}
      <div style={{ textAlign: 'right', marginBottom: '15px' }}>
        <Link to="/search">
          <button style={{ padding: '6px 12px', cursor: 'pointer' }}>搜索</button>
        </Link>
      </div>

      {/* Tab栏 */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        {tabs.slice(0, showAllTabs ? tabs.length : 5).map(tab => (
          <button
            key={tab}
            style={{
              border: 'none',
              padding: '6px 12px',
              background: activeTab === tab ? '#fb7299' : '#fff',
              color: activeTab === tab ? '#fff' : '#333',
              cursor: 'pointer',
              borderRadius: '4px'
            }}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
        <button
          style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
          onClick={() => setShowAllTabs(!showAllTabs)}
        >
          {showAllTabs ? '▲' : '▼'}
        </button>
      </div>

      {/* 视频列表 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px' }}>
        {allVideos.map(video => (
          <div key={video.id} style={{ border: '1px solid #eee', padding: '10px', borderRadius: '4px' }}>
            <div>{video.title}</div>
            <div style={{ fontSize: '12px', color: '#999' }}>
              播放：{video.play} | 弹幕：{video.danmu}
            </div>
          </div>
        ))}
      </div>

      {/* 加载更多监听节点 */}
      <div ref={bottomRef} style={{ height: '10px', marginTop: '20px' }}></div>
    </div>
  );
};

export default Home;