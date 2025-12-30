import { useState, useEffect } from 'react';

// 模拟后端接口数据
const mockCommunityData = [
  {
    id: 1,
    name: "紫玉山庄",
    year: "2007年竣工",
    address: "朝阳·亚运村·紫玉东路1号",
    price: 164423,
    priceChange: 1.07,
    tags: ["近地铁", "5号线等", "四五环之间", "大户型居多", "户型丰富", "别墅", "绿化好"],
    houseCount: { sale: 136, rent: 66 },
    img: "https://via.placeholder.com/120x80?text=紫玉山庄" // 占位图
  },
  {
    id: 2,
    name: "百环家园",
    year: "2005年竣工",
    address: "朝阳·双井·广渠路66号",
    price: 63120,
    priceChange: 0.63,
    tags: ["近地铁", "7号线等", "三四环之间", "配套齐全"],
    houseCount: { sale: 69, rent: 373 },
    img: "https://via.placeholder.com/120x80?text=百环家园"
  },
  // 可添加更多模拟数据
];

const AnjukeCommunity = () => {
  // 状态管理
  const [communities, setCommunities] = useState(mockCommunityData);
  const [filteredCommunities, setFilteredCommunities] = useState(mockCommunityData);
  const [searchKey, setSearchKey] = useState("");
  const [filters, setFilters] = useState({
    area: "不限",
    priceRange: { min: "", max: "" },
    houseAge: "不限",
    features: [],
    property: "不限"
  });
  const [sortType, setSortType] = useState("hot"); // hot:热门度, priceAsc:均价升序, priceDesc:均价降序


  // 搜索+筛选+排序 统一处理
  useEffect(() => {
    let result = [...communities];

    // 1. 名称/地址搜索
    if (searchKey) {
      result = result.filter(item => 
        item.name.includes(searchKey) || item.address.includes(searchKey)
      );
    }

    // 2. 位置筛选
    if (filters.area !== "不限") {
      result = result.filter(item => item.address.includes(filters.area));
    }

    // 3. 均价范围筛选
    if (filters.priceRange.min) {
      result = result.filter(item => item.price >= Number(filters.priceRange.min));
    }
    if (filters.priceRange.max) {
      result = result.filter(item => item.price <= Number(filters.priceRange.max));
    }

    // 4. 房龄筛选（简化处理）
    if (filters.houseAge !== "不限") {
      const ageMap = {
        "5年内": [0, 5],
        "5-10年": [5, 10],
        "10-15年": [10, 15],
        "15-20年": [15, 20],
        "20-30年": [20, 30],
        "30年以上": [30, 100]
      };
      const [minAge, maxAge] = ageMap[filters.houseAge];
      const currentYear = new Date().getFullYear();
      result = result.filter(item => {
        const buildYear = Number(item.year.split("年")[0]);
        const age = currentYear - buildYear;
        return age >= minAge && age < maxAge;
      });
    }

    // 5. 特色筛选
    if (filters.features.length > 0) {
      result = result.filter(item => 
        filters.features.every(tag => item.tags.includes(tag))
      );
    }

    // 6. 品牌物业筛选
    if (filters.property !== "不限") {
      result = result.filter(item => item.tags.includes(filters.property)); // 简化：假设物业在tags中
    }

    // 7. 排序
    if (sortType === "priceAsc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortType === "priceDesc") {
      result.sort((a, b) => b.price - a.price);
    }
    // 热门度：默认mock数据顺序

    setFilteredCommunities(result);
  }, [searchKey, filters, sortType, communities]);


  // 筛选条件点击事件
  const handleFilterChange = (type, value) => {
    if (type === "area") {
      setFilters(prev => ({ ...prev, area: value }));
    } else if (type === "houseAge") {
      setFilters(prev => ({ ...prev, houseAge: value }));
    } else if (type === "property") {
      setFilters(prev => ({ ...prev, property: value }));
    } else if (type === "features") {
      setFilters(prev => {
        const newFeatures = prev.features.includes(value)
          ? prev.features.filter(item => item !== value)
          : [...prev.features, value];
        return { ...prev, features: newFeatures };
      });
    }
  };


  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
      {/* 顶部导航 */}
     


      {/* 搜索栏 */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="请输入小区名称或地址"
          value={searchKey}
          onChange={(e) => setSearchKey(e.target.value)}
          style={{ padding: "8px", width: "300px" }}
        />
        <button 
          style={{ backgroundColor: "#00b38a", color: "#fff", border: "none", padding: "8px 15px", marginLeft: "5px" }}
          onClick={() => { /* 搜索触发（已在useEffect中监听） */ }}
        >
          搜索
        </button>
      </div>


      {/* 筛选区域 */}
      <div style={{ border: "1px solid #eee", padding: "15px", marginBottom: "20px" }}>
        {/* 位置筛选 */}
        <div style={{ marginBottom: "10px" }}>
          <span style={{ marginRight: "10px" }}>位置：</span>
          {["不限", "朝阳", "海淀", "昌平", "丰台"].map(item => (
            <span
              key={item}
              style={{ 
                marginRight: "15px", 
                cursor: "pointer",
                color: filters.area === item ? "#00b38a" : "#333"
              }}
              onClick={() => handleFilterChange("area", item)}
            >
              {item}
            </span>
          ))}
        </div>

        {/* 均价筛选 */}
        <div style={{ marginBottom: "10px" }}>
          <span style={{ marginRight: "10px" }}>均价：</span>
          {["不限", "3万以下", "3-3.5万", "3.5-4.5万"].map(item => (
            <span
              key={item}
              style={{ marginRight: "15px", cursor: "pointer" }}
              onClick={() => { /* 简化：这里可扩展为设置priceRange */ }}
            >
              {item}
            </span>
          ))}
          <input
            type="number"
            placeholder="min"
            value={filters.priceRange.min}
            onChange={(e) => setFilters(prev => ({ ...prev, priceRange: { ...prev.priceRange, min: e.target.value } }))}
            style={{ width: "50px", marginLeft: "10px" }}
          />
          -
          <input
            type="number"
            placeholder="max"
            value={filters.priceRange.max}
            onChange={(e) => setFilters(prev => ({ ...prev, priceRange: { ...prev.priceRange, max: e.target.value } }))}
            style={{ width: "50px", marginLeft: "5px" }}
          />
          元
        </div>

        {/* 房龄筛选 */}
        <div style={{ marginBottom: "10px" }}>
          <span style={{ marginRight: "10px" }}>房龄：</span>
          {["不限", "5年内", "5-10年", "10-15年"].map(item => (
            <span
              key={item}
              style={{ 
                marginRight: "15px", 
                cursor: "pointer",
                color: filters.houseAge === item ? "#00b38a" : "#333"
              }}
              onClick={() => handleFilterChange("houseAge", item)}
            >
              {item}
            </span>
          ))}
        </div>

        {/* 特色筛选 */}
        <div style={{ marginBottom: "10px" }}>
          <span style={{ marginRight: "10px" }}>特色：</span>
          {["近地铁", "有视频"].map(item => (
            <span
              key={item}
              style={{ 
                marginRight: "15px", 
                cursor: "pointer",
                color: filters.features.includes(item) ? "#00b38a" : "#333"
              }}
              onClick={() => handleFilterChange("features", item)}
            >
              {item}
            </span>
          ))}
        </div>

        {/* 品牌物业筛选 */}
        <div>
          <span style={{ marginRight: "10px" }}>品牌物业：</span>
          {["不限", "长城物业", "万科物业", "中海物业"].map(item => (
            <span
              key={item}
              style={{ 
                marginRight: "15px", 
                cursor: "pointer",
                color: filters.property === item ? "#00b38a" : "#333"
              }}
              onClick={() => handleFilterChange("property", item)}
            >
              {item}
            </span>
          ))}
        </div>
      </div>


      {/* 排序栏 */}
      <div style={{ marginBottom: "10px" }}>
        <span>共找到 {filteredCommunities.length} 个小区</span>
        <div style={{ float: "right" }}>
          <button 
            style={{ marginRight: "10px" }}
            onClick={() => setSortType("hot")}
          >
            热门度排行
          </button>
          <button 
            style={{ marginRight: "10px" }}
            onClick={() => setSortType("priceAsc")}
          >
            均价升序
          </button>
          <button 
            onClick={() => setSortType("priceDesc")}
          >
            均价降序
          </button>
        </div>
      </div>


      {/* 小区列表 */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div style={{ width: "75%" }}>
          {filteredCommunities.map(item => (
            <div key={item.id} style={{ border: "1px solid #eee", marginBottom: "15px", padding: "10px", display: "flex" }}>
              <img 
                src={item.img} 
                alt={item.name} 
                style={{ width: "120px", height: "80px", objectFit: "cover", marginRight: "15px" }}
              />
              <div>
                <h3 style={{ margin: "0 0 5px 0" }}>{item.name}</h3>
                <p style={{ margin: "0 0 5px 0", color: "#666" }}>{item.year} {item.address}</p>
                <div style={{ marginBottom: "5px" }}>
                  {item.tags.map(tag => (
                    <span key={tag} style={{ marginRight: "5px", backgroundColor: "#f5f5f5", padding: "2px 5px", fontSize: "12px" }}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div>
                  <span style={{ color: "red", fontSize: "18px", fontWeight: "bold" }}>{item.price}</span>
                  <span style={{ fontSize: "12px" }}>元/㎡</span>
                  <span style={{ color: "green", marginLeft: "10px", fontSize: "12px" }}>↑{item.priceChange}%</span>
                  <div style={{ float: "right" }}>
                    <span style={{ marginRight: "10px" }}>二手房({item.houseCount.sale})</span>
                    <span style={{ marginRight: "10px" }}>租房({item.houseCount.rent})</span>
                    <span style={{ fontSize: "12px", color: "#666" }}>查看地图</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>


        {/* 热门楼盘（简化） */}
        <div style={{ width: "23%" }}>
          
          <div style={{ border: "1px solid #eee", padding: "10px" }}>
            <img 
              src="https://via.placeholder.com/200x120?text=热门楼盘" 
              alt="热门楼盘" 
              style={{ width: "100%", marginBottom: "10px" }}
            />
            <p style={{ fontSize: "14px" }}>[东城]北京城建·天坛府 | ...</p>
            <p style={{ fontSize: "12px", color: "#666" }}>天坛府九阙藏品 数...</p>
            <p style={{ fontSize: "12px", color: "#666" }}>691人已报名</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnjukeCommunity;