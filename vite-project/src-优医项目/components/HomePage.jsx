import React, { useState, useEffect } from 'react';
import newsListData from '../mock/articles.json';

const HomePage = () => {
  const [isFollowed, setIsFollowed] = useState(false);
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);
  // 搜索相关状态
  const [searchVal, setSearchVal] = useState("");
  const [filteredNews, setFilteredNews] = useState([]);
  // 搜索历史记录状态（数组存储，最多保留10条）
  const [searchHistory, setSearchHistory] = useState([]);

  // 初始化数据
  useEffect(() => {
    try {
      let initList = [];
      if (Array.isArray(newsListData)) {
        initList = newsListData;
      } else if (newsListData.list && Array.isArray(newsListData.list)) {
        initList = newsListData.list;
      }
      setNewsList(initList);
      setFilteredNews(initList);
      // 从localStorage加载历史记录（可选：刷新不丢失）
      const history = localStorage.getItem('searchHistory');
      if (history) setSearchHistory(JSON.parse(history));
    } catch (error) {
      setNewsList([]);
      setFilteredNews([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // 搜索过滤逻辑
  useEffect(() => {
    if (searchVal.trim() === "") {
      setFilteredNews(newsList);
    } else {
      const keyword = searchVal.trim().toLowerCase();
      const filtered = newsList.filter(item => 
        item.title.toLowerCase().includes(keyword) || 
        item.content.toLowerCase().includes(keyword) ||
        item.authorName.toLowerCase().includes(keyword) ||
        item.tag.toLowerCase().includes(keyword)
      );
      setFilteredNews(filtered);
    }
  }, [searchVal, newsList]);

  // 保存历史记录到localStorage（可选）
  useEffect(() => {
    localStorage.setItem('searchHistory', JSON.stringify(searchHistory));
  }, [searchHistory]);

  // 执行搜索（添加历史记录）
  const handleSearch = () => {
    const keyword = searchVal.trim();
    if (!keyword) return;
    // 去重 + 最多保留10条
    const newHistory = [
      keyword,
      ...searchHistory.filter(item => item !== keyword)
    ].slice(0, 10);
    setSearchHistory(newHistory);
    // 触发过滤（手动更新searchVal）
    setSearchVal(keyword);
  };

  // 点击历史记录回填并搜索
  const handleHistoryClick = (keyword) => {
    setSearchVal(keyword);
    // 触发过滤
    const filtered = newsList.filter(item => 
      item.title.toLowerCase().includes(keyword.toLowerCase()) || 
      item.content.toLowerCase().includes(keyword.toLowerCase()) ||
      item.authorName.toLowerCase().includes(keyword.toLowerCase()) ||
      item.tag.toLowerCase().includes(keyword.toLowerCase())
    );
    setFilteredNews(filtered);
  };

  // 清空搜索历史
  const clearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem('searchHistory'); // 清空localStorage
  };

  // 清空搜索框
  const clearSearchVal = () => {
    setSearchVal("");
    setFilteredNews(newsList); // 清空后显示全部
  };

  return (
    <div style={{ minHeight: 'calc(100vh - 70px)', backgroundColor: '#f5f5f7' }}>
      {/* 顶部导航栏 */}
      <div style={{ backgroundColor: '#00bfa5', padding: '10px 15px', color: '#fff' }}>
        <h2 style={{ margin: 0, fontSize: '20px' }}>优医</h2>
      </div>

      {/* 增强版搜索栏（含历史记录） */}
      <div style={{ padding: '10px 15px', backgroundColor: '#00bfa5' }}>
        {/* 搜索框 */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          backgroundColor: '#fff',
          borderRadius: '20px',
          padding: '8px 15px',
          fontSize: '14px',
          color: '#999',
          marginBottom: '10px'

        }}>
          <span>🔍</span>
          <input
            type="text"
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            placeholder="搜一搜：疾病症状/医生/健康知识"
            style={{
              border: 'none',
              outline: 'none',
              flex: 1,
              marginLeft: '8px',
              fontSize: '14px',
              color: '#333'
            }}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()} // 回车搜索
          />
          {searchVal && (
            <span 
              style={{ cursor: 'pointer', marginLeft: '8px' }}
              onClick={clearSearchVal}
            >
              ✕
            </span>
          )}
          <button
            style={{
              marginLeft: '10px',
              border: 'none',
              backgroundColor: '#00bfa5',
              color: '#fff',
              padding: '5px 15px',
              borderRadius: '15px',
              cursor: 'pointer',
              width: '60px'
            }}
            onClick={handleSearch}
          >
            搜索
          </button>
        </div>

        {/* 搜索历史记录 */}
        {searchHistory.length > 0 && (
          <div style={{ backgroundColor: '#fff', borderRadius: '8px', padding: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '12px', color: '#666' }}>搜索历史</span>
              <button
                style={{
                  border: 'none',
                  backgroundColor: 'transparent',
                  fontSize: '12px',
                  color: '#00bfa5',
                  cursor: 'pointer'
                }}
                onClick={clearHistory}
              >
                清空
              </button>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {searchHistory.map((item, index) => (
                <span
                  key={index}
                  style={{
                    padding: '4px 10px',
                    backgroundColor: '#f5f5f5',
                    borderRadius: '15px',
                    fontSize: '12px',
                    color: '#333',
                    cursor: 'pointer'
                  }}
                  onClick={() => handleHistoryClick(item)}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 功能按钮区（无修改） */}
      <div style={{ backgroundColor: '#fff', padding: '15px 0', marginBottom: '10px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap' }}>
          {/* 第一排功能 */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '30%', marginBottom: '15px' }}>
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '10px',
              backgroundColor: '#e0f2f1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px'
            }}>👨</div>
            <span style={{ fontSize: '12px', marginTop: '5px' }}>问医生</span>
            <span style={{ fontSize: '10px', color: '#999' }}>按科室查询医生</span>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '30%', marginBottom: '15px' }}>
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '10px',
              backgroundColor: '#e1f5fe',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px'
            }}>⚡</div>
            <span style={{ fontSize: '12px', marginTop: '5px' }}>极速问诊</span>
            <span style={{ fontSize: '10px', color: '#999' }}>20s医生极速回复</span>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '30%', marginBottom: '15px' }}>
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '10px',
              backgroundColor: '#fff3e0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px'
            }}>💊</div>
            <span style={{ fontSize: '12px', marginTop: '5px' }}>开药门诊</span>
            <span style={{ fontSize: '10px', color: '#999' }}>线上买药更方便</span>
          </div>

          {/* 第二排功能 */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '22%' }}>
            <div style={{
              width: '50px',
              height: '50px',
              borderRadius: '8px',
              backgroundColor: '#e8f5e9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px'
            }}>📦</div>
            <span style={{ fontSize: '12px', marginTop: '5px' }}>药品订单</span>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '22%' }}>
            <div style={{
              width: '50px',
              height: '50px',
              borderRadius: '8px',
              backgroundColor: '#f3e5f5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px'
            }}>📄</div>
            <span style={{ fontSize: '12px', marginTop: '5px' }}>健康档案</span>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '22%' }}>
            <div style={{
              width: '50px',
              height: '50px',
              borderRadius: '8px',
              backgroundColor: '#e3f2fd',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px'
            }}>📝</div>
            <span style={{ fontSize: '12px', marginTop: '5px' }}>我的处方</span>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '22%' }}>
            <div style={{
              width: '50px',
              height: '50px',
              borderRadius: '8px',
              backgroundColor: '#fff8e1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px'
            }}>🔍</div>
            <span style={{ fontSize: '12px', marginTop: '5px' }}>疾病查询</span>
          </div>
        </div>
      </div>

      {/* 新人礼包横幅（无修改） */}
      <div style={{
        backgroundColor: '#ff6e40',
        color: '#fff',
        borderRadius: '8px',
        margin: '0 15px 15px',
        padding: '15px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <h3 style={{ margin: '0 0 5px', fontSize: '22px' }}>新人大礼包</h3>
          <button style={{
            backgroundColor: '#fff',
            color: '#ff6e40',
            border: 'none',
            borderRadius: '20px',
            padding: '5px 15px',
            fontSize: '14px',
            cursor: 'pointer'
          }}>立即领取</button>
        </div>
        <div style={{ fontSize: '60px' }}>🎁</div>
      </div>

      {/* 资讯推荐区（渲染过滤后的数据） */}
      <div style={{ backgroundColor: '#fff', margin: '0 15px 15px', borderRadius: '8px', padding: '15px' }}>
        {/* 标签栏 */}
        <div style={{ display: 'flex', marginBottom: '15px' }}>
          <span style={{ marginRight: '20px', color: '#999' }}>关注</span>
          <span style={{ marginRight: '20px', color: '#00bfa5', fontWeight: 'bold' }}>推荐</span>
          <span style={{ marginRight: '20px', color: '#999' }}>减脂</span>
          <span style={{ color: '#999' }}>饮食</span>
        </div>

        {/* 加载/空数据提示 */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '20px', color: '#999' }}>加载中...</div>
        ) : filteredNews.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '20px', color: '#999' }}>
            {searchVal ? '未找到相关资讯' : '暂无资讯数据'}
          </div>
        ) : (
          // 渲染过滤后的资讯列表
          filteredNews.map((news, index) => (
            <div key={news.id || index} style={{ display: 'flex', marginBottom: '15px' }}>
              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                backgroundColor: '#e0f2f1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
                marginRight: '10px'
              }}>{news.avatarIcon || '👨'}</div>
              
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 'bold' }}>{news.authorName || '未知医生'}</span>
                  <button 
                    style={{
                      backgroundColor: isFollowed ? '#f5f5f5' : '#e0f2f1',
                      color: isFollowed ? '#666' : '#00bfa5',
                      border: isFollowed ? '1px solid #ddd' : 'none',
                      borderRadius: '20px',
                      padding: '3px 10px',
                      fontSize: '12px',
                      cursor: 'pointer'
                    }}
                    onClick={() => setIsFollowed(!isFollowed)}
                  >
                    {isFollowed ? '已关注' : '+关注'}
                  </button>
                </div>
                
                <span style={{ fontSize: '12px', color: '#999' }}>{news.authorDesc || '未知科室'}</span>
                <h4 style={{ margin: '8px 0' }}>{news.title || '暂无标题'}</h4>
                <div style={{ display: 'flex', fontSize: '12px', color: '#999' }}>
                  <span style={{ marginRight: '15px' }}>{news.tag || '暂无标签'}</span>
                  <span>{news.subTitle || '暂无副标题'}</span>
                </div>
                <p style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
                  {news.content || '暂无内容'}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default HomePage;