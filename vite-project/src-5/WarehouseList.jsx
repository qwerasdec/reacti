import { useState } from 'react';

function WarehouseList({ list, selectedItem, setSelectedItem }) {
  const [searchKey, setSearchKey] = useState('');
  const [sortKey, setSortKey] = useState('');
  const [sortDir, setSortDir] = useState('asc');

  // 筛选+排序后的列表
  const filteredList = list
    .filter(item => item.name.includes(searchKey) || item.code.includes(searchKey))
    .sort((a, b) => {
      if (!sortKey) return 0;
      const valA = a[sortKey];
      const valB = b[sortKey];
      return sortDir === 'asc' ? (valA > valB ? 1 : -1) : (valA < valB ? 1 : -1);
    });

  return (
    <div>
      {/* 搜索框 */}
      <div>
        <input
          placeholder="搜索仓库名称/编码"
          value={searchKey}
          onChange={(e) => setSearchKey(e.target.value)}
          style={{ marginBottom: 10 }}
        />
      </div>
      {/* 列表 */}
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>状态</th>
            <th onClick={() => { setSortKey('name'); setSortDir(sortDir === 'asc' ? 'desc' : 'asc'); }}>
              仓库名称 {sortKey === 'name' && (sortDir === 'asc' ? '↑' : '↓')}
            </th>
            <th onClick={() => { setSortKey('code'); setSortDir(sortDir === 'asc' ? 'desc' : 'asc'); }}>
              仓库编码 {sortKey === 'code' && (sortDir === 'asc' ? '↑' : '↓')}
            </th>
            <th>所属部门</th>
            <th onClick={() => { setSortKey('area'); setSortDir(sortDir === 'asc' ? 'desc' : 'asc'); }}>
              地区 {sortKey === 'area' && (sortDir === 'asc' ? '↑' : '↓')}
            </th>
            <th>是否默认</th>
          </tr>
        </thead>
        <tbody>
          {filteredList.map(item => (
            <tr
              key={item.id}
              style={{ backgroundColor: item.id === selectedItem.id ? '#f0f0f0' : '#fff', cursor: 'pointer' }}
              onClick={() => setSelectedItem(item)}>
              <td>{item.status}</td>
              <td>{item.name}</td>
              <td>{item.code}</td>
              <td>{item.dept}</td>
              <td>{item.area}</td>
              <td>{item.isDefault}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default WarehouseList;