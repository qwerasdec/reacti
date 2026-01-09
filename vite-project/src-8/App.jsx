import React, { useState } from 'react';
import './HouseList.css'; // 配套样式


const houseData = [
  {
    id: 1,
    title: '整租·鹏渤印象城牛津花园 3室2厅 南/北',
    price: 1500,
    area: '98.00㎡',
    type: '整租',
    orientation: '南北',
    layout: '3室2厅1卫',
    region: '涿州·涿州·鹏渤印象城牛津花园',
    tags: ['精装', '随时看房'],
    time: '1天前维护'
  },
  {
    id: 2,
    title: '整租·K2狮子城南区 2室2厅 南',
    price: 1500,
    area: '85.00㎡',
    type: '整租',
    orientation: '南',
    layout: '2室2厅1卫',
    region: '涿州·涿州·K2狮子城南区',
    tags: ['精装', '随时看房'],
    time: '2天前维护'
  },
  {
    id: 3,
    title: '整租·鸿坤新维港 1室1厅 北',
    price: 900,
    area: '44.00㎡',
    type: '整租',
    orientation: '北',
    layout: '1室1厅1卫',
    region: '涿州·涿州·鸿坤新维港',
    tags: ['精装'],
    time: '3天前维护'
  },
  {
    id: 4,
    title: '整租·香邑溪谷上园 2室2厅 南',
    price: 2000,
    area: '83.00㎡',
    type: '整租',
    orientation: '南',
    layout: '2室2厅1卫',
    region: '涿州·涿州·香邑溪谷上园',
    tags: ['集中供暖', '随时看房'],
    time: '今天维护'
  }
];

// 筛选选项
const filterOptions = {
  rentType: ['全部', '整租', '合租'],
  priceRange: ['不限', '≤1000', '1000-1500', '1500-2000', '>2000'],
  orientation: ['全部', '南', '北', '南北', '东', '西'],
  layout: ['全部', '1室', '2室', '3室']
};

const HouseList = () => {
  // 状态：搜索/筛选/排序/搜索历史
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedRentType, setSelectedRentType] = useState('全部');
  const [selectedPrice, setSelectedPrice] = useState('不限');
  const [selectedOrientation, setSelectedOrientation] = useState('全部');
  const [selectedLayout, setSelectedLayout] = useState('全部');
  const [sortType, setSortType] = useState('default'); // default/priceAsc/priceDesc/areaAsc
  const [searchHistory, setSearchHistory] = useState(
    JSON.parse(localStorage.getItem('houseSearchHistory')) || []
  );

  // 搜索逻辑（含历史记录）
  const handleSearch = () => {
    if (searchKeyword && !searchHistory.includes(searchKeyword)) {
      const newHistory = [searchKeyword, ...searchHistory].slice(0, 5); // 最多存5条
      setSearchHistory(newHistory);
      localStorage.setItem('houseSearchHistory', JSON.stringify(newHistory));
    }
  };

  // 清空搜索历史
  const clearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem('houseSearchHistory');
  };

  // 筛选+排序逻辑
  const getFilteredHouses = () => {
    let filtered = [...houseData];

    // 1. 关键词搜索
    if (searchKeyword) {
      filtered = filtered.filter(house => 
        house.title.toLowerCase().includes(searchKeyword.toLowerCase())
      );
    }

    // 2. 租赁类型
    if (selectedRentType !== '全部') {
      filtered = filtered.filter(house => house.type === selectedRentType);
    }

    // 3. 价格
    if (selectedPrice !== '不限') {
      filtered = filtered.filter(house => {
        if (selectedPrice === '≤1000') return house.price <= 1000;
        if (selectedPrice === '1000-1500') return house.price >= 1000 && house.price <= 1500;
        if (selectedPrice === '1500-2000') return house.price >= 1500 && house.price <= 2000;
        if (selectedPrice === '>2000') return house.price > 2000;
        return true;
      });
    }

    // 4. 朝向
    if (selectedOrientation !== '全部') {
      filtered = filtered.filter(house => house.orientation === selectedOrientation);
    }

    // 5. 户型
    if (selectedLayout !== '全部') {
      filtered = filtered.filter(house => house.layout.includes(selectedLayout));
    }

    // 6. 排序
    if (sortType === 'priceAsc') filtered.sort((a, b) => a.price - b.price);
    if (sortType === 'priceDesc') filtered.sort((a, b) => b.price - a.price);
    if (sortType === 'areaAsc') filtered.sort((a, b) => parseFloat(a.area) - parseFloat(b.area));

    return filtered;
  };

  const filteredHouses = getFilteredHouses();

  // 清空所有条件
  const clearAll = () => {
    setSearchKeyword('');
    setSelectedRentType('全部');
    setSelectedPrice('不限');
    setSelectedOrientation('全部');
    setSelectedLayout('全部');
    setSortType('default');
  };

  return (
    <div className="house-list-container">
      {/* 搜索栏+历史 */}
      <div className="search-section">
        <div className="search-bar">
          <input
            type="text"
            placeholder="输入小区/标题搜索..."
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            className="search-input"
          />
          <button onClick={handleSearch} className="search-btn">搜索</button>
        </div>
        {/* 搜索历史 */}
        {searchHistory.length > 0 && (
          <div className="search-history">
            <span className="history-label">搜索历史：</span>
            {searchHistory.map((item, idx) => (
              <span 
                key={idx} 
                className="history-item"
                onClick={() => setSearchKeyword(item)}
              >
                {item}
              </span>
            ))}
            <button onClick={clearHistory} className="clear-history-btn">清空</button>
          </div>
        )}
      </div>

      {/* 筛选栏 */}
      <div className="filter-bar">
        <select 
          value={selectedRentType} 
          onChange={(e) => setSelectedRentType(e.target.value)}
          className="filter-select"
        >
          {filterOptions.rentType.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
        <select 
          value={selectedPrice} 
          onChange={(e) => setSelectedPrice(e.target.value)}
          className="filter-select"
        >
          {filterOptions.priceRange.map(price => (
            <option key={price} value={price}>{price}</option>
          ))}
        </select>
        <select 
          value={selectedOrientation} 
          onChange={(e) => setSelectedOrientation(e.target.value)}
          className="filter-select"
        >
          {filterOptions.orientation.map(ori => (
            <option key={ori} value={ori}>{ori}</option>
          ))}
        </select>
        <select 
          value={selectedLayout} 
          onChange={(e) => setSelectedLayout(e.target.value)}
          className="filter-select"
        >
          {filterOptions.layout.map(layout => (
            <option key={layout} value={layout}>{layout}</option>
          ))}
        </select>
        <select 
          value={sortType} 
          onChange={(e) => setSortType(e.target.value)}
          className="filter-select"
        >
          <option value="default">综合排序</option>
          <option value="priceAsc">价格升序</option>
          <option value="priceDesc">价格降序</option>
          <option value="areaAsc">面积升序</option>
        </select>
        <button onClick={clearAll} className="clear-all-btn">清空条件</button>
      </div>

      {/* 房源列表（纯数据） */}
      <div className="house-list">
        {filteredHouses.length > 0 ? (
          filteredHouses.map(house => (
            <div key={house.id} className="house-item">
              <div className="house-title">{house.title}</div>
              <div className="house-meta">
                <span>{house.region}</span>
                <span>{house.area}</span>
                <span>{house.orientation}</span>
                <span>{house.layout}</span>
              </div>
              <div className="house-tags">
                {house.tags.map((tag, idx) => (
                  <span key={idx} className="tag">{tag}</span>
                ))}
              </div>
              <div className="house-footer">
                <span className="house-price">¥{house.price}/月</span>
                <span className="house-time">{house.time}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="no-data">暂无房源</div>
        )}
      </div>
    </div>
  );
};

export default HouseList;