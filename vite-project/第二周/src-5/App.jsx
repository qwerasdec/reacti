import { useState, useEffect } from 'react';
import WarehouseList from './WarehouseList';
import WarehouseModal from './WarehouseModal';

// 模拟后端数据
const mockWarehouseList = [
  { id: 1, name: '刑天大厦', code: '005', dept: '销售部', area: '广东', status: '正常', isDefault: '是', isLocked: '未锁定' },
  { id: 2, name: '贵阳市', code: '008', dept: '采购部', area: '贵州', status: '正常', isDefault: '否', isLocked: '未锁定' },
];
const mockDeptTree = [
  { label: '销售部', value: 'sale', children: [{ label: '销售一部', value: 'sale1' }, { label: '销售二部', value: 'sale2' }] },
  { label: '采购部', value: 'buy', children: [{ label: '采购一部', value: 'buy1' }] },
];

function App() {
  const [warehouseList, setWarehouseList] = useState(mockWarehouseList);
  const [selectedItem, setSelectedItem] = useState(warehouseList[0]);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState('add'); // add/edit/view

  // 打开模态框（新增/编辑/查看）
  const openModal = (type, item = {}) => {
    setModalType(type);
    setSelectedItem(item);
    setModalVisible(true);
  };

  // 保存仓库（新增/编辑）
  const saveWarehouse = (data) => {
    if (modalType === 'add') {
      // 模拟新增接口
      const newItem = { id: Date.now(), ...data, status: '正常', isLocked: '未锁定' };
      setWarehouseList([...warehouseList, newItem]);
    } else {
      // 模拟编辑接口
      setWarehouseList(warehouseList.map(item => item.id === selectedItem.id ? { ...item, ...data } : item));
    }
    setModalVisible(false);
  };

  // 删除仓库
  const deleteWarehouse = () => {
    if (window.confirm('确定删除吗？')) {
      setWarehouseList(warehouseList.filter(item => item.id !== selectedItem.id));
      setSelectedItem(warehouseList[0] || {});
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>仓库设置</h2>
      <div style={{ marginBottom: 10 }}>
        <button onClick={() => openModal('add')}>增加</button>
        <button onClick={() => openModal('edit', selectedItem)} disabled={!selectedItem.id}>修改</button>
        <button onClick={deleteWarehouse} disabled={!selectedItem.id}>删除</button>
        <button onClick={() => openModal('view', selectedItem)} disabled={!selectedItem.id}>查看</button>
      </div>
      <WarehouseList 
        list={warehouseList} 
        selectedItem={selectedItem} 
        setSelectedItem={setSelectedItem} 
      />
      {modalVisible && (
        <WarehouseModal 
          type={modalType}
          initialData={selectedItem}
          deptTree={mockDeptTree}
          onSave={saveWarehouse}
          onClose={() => setModalVisible(false)}
        />
      )}
      </div>
  );
}

export default App;