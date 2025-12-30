import { useState } from 'react';

// 定义菜品数据类型
interface Dish {
  id: number;
  name: string;
  category: string;
  price: number;
  code: string;
  status: '启售' | '停售';
  time: string;
}

// 模拟菜品数据
const mockDishes: Dish[] = [
  { id: 1, name: '爆炒蛤蜊', category: '精品凉菜', price: 0.01, code: 'SZBP', status: '启售', time: '2022-03-17 9:35:51' },
  { id: 2, name: '美味的小面', category: '精品凉菜', price: 0.01, code: 'GGVCH', status: '启售', time: '2022-03-17 9:36:08' },
  { id: 3, name: '秘制第四部鸡', category: '精品凉菜', price: 0.01, code: 'KLLC', status: '启售', time: '2022-03-17 9:36:33' },
  { id: 4, name: '秘制江湾烤羊排', category: '精品凉菜', price: 0.01, code: 'HSPG', status: '启售', time: '2022-03-17 9:36:45' },
  { id: 5, name: '芝士咖喱蟹虾场', category: '精品凉菜', price: 0.01, code: 'TCLJ', status: '启售', time: '2022-03-17 9:36:57' },
  { id: 6, name: '虎皮环豆腐', category: '精品凉菜', price: 0.01, code: 'DSX', status: '启售', time: '2022-03-17 9:37:11' },
  { id: 7, name: '啤酒', category: '精品凉菜', price: 0.01, code: 'LNR', status: '启售', time: '2022-03-17 9:37:24' },
  { id: 8, name: '肉夹馍', category: '精品凉菜', price: 0.01, code: 'QCHSM', status: '启售', time: '2022-03-17 9:37:35' },
  { id: 9, name: '夏日清爽西瓜冰饮', category: '精品凉菜', price: 0.01, code: 'YSMD', status: '启售', time: '2022-03-17 9:37:46' },
];

// 表格单元格通用样式
const cellStyle = {
  padding: '8px',
  border: '1px solid #ccc',
  textAlign: 'center',
} as const;

const DishList = () => {
  // 状态管理
  const [searchKey, setSearchKey] = useState('');
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [dishes, setDishes] = useState<Dish[]>(mockDishes); // 改为可修改的状态
  const pageSize = 5;

  // 筛选+分页处理
  const filteredDishes = dishes.filter(dish => dish.name.includes(searchKey));
  const totalPages = Math.ceil(filteredDishes.length / pageSize);
  const paginatedDishes = filteredDishes.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // 全选/反选
  const toggleAll = () => {
    setSelectedIds(prev => 
      prev.length === paginatedDishes.length ? [] : paginatedDishes.map(d => d.id)
    );
  };

  // 单条选中
  const toggleSelect = (id: number) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // 单条启停售（实际修改状态，无提示）
  const toggleStatus = (id: number) => {
    setDishes(prev => prev.map(dish => 
      dish.id === id ? { ...dish, status: dish.status === '启售' ? '停售' : '启售' } : dish
    ));
  };

  // 单条删除（实际删除数据，无提示）
  const deleteDish = (id: number) => {
    setDishes(prev => prev.filter(dish => dish.id !== id));
    setSelectedIds(prev => prev.filter(item => item !== id)); // 同步移除选中状态
  };

  // 批量操作（无提示）
  const batchOperate = (type: '删除' | '启售' | '停售') => {
    if (selectedIds.length === 0) return;
    
    if (type === '删除') {
      setDishes(prev => prev.filter(dish => !selectedIds.includes(dish.id)));
      setSelectedIds([]); // 清空选中
    } else {
      setDishes(prev => prev.map(dish => 
        selectedIds.includes(dish.id) ? { ...dish, status: type } : dish
      ));
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      {/* 标题 */}
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>菜品管理</h2>

      {/* 搜索栏 */}
      <div style={{ marginBottom: '15px' }}>
        <input
          type="text"
          placeholder="输入菜品名称搜索"
          value={searchKey}
          onChange={(e) => setSearchKey(e.target.value)}
          style={{ 
            padding: '8px 12px', 
            width: '240px', 
            borderRadius: '4px', 
            border: '1px solid #ccc',
            outline: 'none',
            transition: 'border-color 0.2s'
          }}
          onFocus={(e) => (e.target as HTMLElement).style.borderColor = '#409eff'}
          onBlur={(e) => (e.target as HTMLElement).style.borderColor = '#ccc'}
        />
      </div>

      {/* 批量按钮区域 */}
      <div style={{ marginBottom: '15px', display: 'flex', gap: '8px' }}>
        <button 
          onClick={() => batchOperate('删除')}
          style={{
            padding: '6px 12px',
            border: '1px solid #ccc',
            borderRadius: '4px',
            cursor: 'pointer',
            backgroundColor: '#fff',
          }}
          onMouseEnter={(e) => (e.target as HTMLElement).style.backgroundColor = '#f5f5f5'}
          onMouseLeave={(e) => (e.target as HTMLElement).style.backgroundColor = '#fff'}
        >
          批量删除
        </button>
        <button 
          onClick={() => batchOperate('启售')}
          style={{
            padding: '6px 12px',
            border: '1px solid #ccc',
            borderRadius: '4px',
            cursor: 'pointer',
            backgroundColor: '#fff',
          }}
          onMouseEnter={(e) => (e.target as HTMLElement).style.backgroundColor = '#f5f5f5'}
          onMouseLeave={(e) => (e.target as HTMLElement).style.backgroundColor = '#fff'}
        >
          批量启售
        </button>
        <button 
          onClick={() => batchOperate('停售')}
          style={{
            padding: '6px 12px',
            border: '1px solid #ccc',
            borderRadius: '4px',
            cursor: 'pointer',
            backgroundColor: '#fff',
          }}
          onMouseEnter={(e) => (e.target as HTMLElement).style.backgroundColor = '#f5f5f5'}
          onMouseLeave={(e) => (e.target as HTMLElement).style.backgroundColor = '#fff'}
        >
          批量停售
        </button>
        <button 
          style={{
            padding: '6px 12px',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            backgroundColor: '#ff9900',
            color: '#fff',
          }}
          onMouseEnter={(e) => (e.target as HTMLElement).style.backgroundColor = '#e68a00'}
          onMouseLeave={(e) => (e.target as HTMLElement).style.backgroundColor = '#ff9900'}
        >
          + 新增菜品
        </button>
      </div>

      {/* 列表表格 */}
      <table 
        style={{ 
          width: '100%', 
          borderCollapse: 'collapse',
          tableLayout: 'fixed',
        }}
      >
        <thead>
          <tr style={{ backgroundColor: '#f5f5f5' }}>
            <th style={cellStyle}>
              <input 
                type="checkbox" 
                onChange={toggleAll} 
                checked={selectedIds.length === paginatedDishes.length && paginatedDishes.length > 0}
                style={{ cursor: 'pointer' }}
              />
            </th>
            <th style={cellStyle}>菜品名称</th>
            <th style={cellStyle}>菜品分类</th>
            <th style={cellStyle}>售价</th>
            <th style={cellStyle}>商品码</th>
            <th style={cellStyle}>售卖状态</th>
            <th style={cellStyle}>最后操作时间</th>
            <th style={cellStyle}>操作</th>
          </tr>
        </thead>
        <tbody>
          {paginatedDishes.map((dish) => (
            <tr 
              key={dish.id}
              style={{ 
                cursor: 'pointer',
                transition: 'background-color 0.2s'
              }}
              onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.backgroundColor = '#f9f9f9'}
              onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.backgroundColor = '#fff'}
            >
              <td style={cellStyle}>
                <input
                  type="checkbox"
                  checked={selectedIds.includes(dish.id)}
                  onChange={() => toggleSelect(dish.id)}
                  style={{ cursor: 'pointer' }}
                />
              </td>
              <td style={cellStyle}>{dish.name}</td>
              <td style={cellStyle}>{dish.category}</td>
              <td style={cellStyle}>{dish.price.toFixed(2)}</td>
              <td style={cellStyle}>{dish.code}</td>
              <td style={{ ...cellStyle, color: dish.status === '启售' ? '#67c23a' : '#f56c6c' }}>
                {dish.status}
              </td>
              <td style={cellStyle}>{dish.time}</td>
              <td style={cellStyle}>
                <span 
                  style={{ color: '#409eff', cursor: 'pointer', marginRight: '8px' }}
                  onClick={(e) => e.stopPropagation()}
                >
                  修改
                </span>
                <span 
                  style={{ 
                    color: dish.status === '启售' ? '#f56c6c' : '#67c23a', 
                    cursor: 'pointer', 
                    marginRight: '8px' 
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleStatus(dish.id);
                  }}
                >
                  {dish.status === '启售' ? '停售' : '启售'}
                </span>
                <span 
                  style={{ color: '#f56c6c', cursor: 'pointer' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteDish(dish.id);
                  }}
                >
                  删除
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 分页区域 */}
      <div style={{ marginTop: '15px', textAlign: 'center' }}>
        <button 
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(prev => prev - 1)}
          style={{
            padding: '6px 12px',
            border: '1px solid #ccc',
            borderRadius: '4px',
            cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
            backgroundColor: currentPage === 1 ? '#f5f5f5' : '#fff',
            marginRight: '8px',
          }}
        >
          上一页
        </button>
        <span style={{ margin: '0 10px' }}>
          第{currentPage}页 / 共{totalPages}页
        </span>
        <button 
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(prev => prev + 1)}
          style={{
            padding: '6px 12px',
            border: '1px solid #ccc',
            borderRadius: '4px',
            cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
            backgroundColor: currentPage === totalPages ? '#f5f5f5' : '#fff',
            marginLeft: '8px',
          }}
        >
          下一页
        </button>
      </div>
    </div>
  );
};

export default DishList;