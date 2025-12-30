import { useState, useEffect } from 'react';

export default function PositionList() {
  // 列表数据、分页、选中项状态
  const [list, setList] = useState([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [total, setTotal] = useState(0);
  const [selectedIds, setSelectedIds] = useState([]);

  // 初始化加载列表数据
  useEffect(() => {
    fetchPositionList();
  }, [page, pageSize]);

  // Mock 获取岗位列表数据
  const fetchPositionList = () => {
    // 模拟后端返回的列表数据
    const mockData = {
      list: [
        { id: 1, name: '区域总经理', code: 'J10001', onJobNum: 10, fullTimeNum: 10, internNum: 0, remark: '负责区域整体运营', status: '可用' },
        { id: 2, name: '区域副经理', code: 'J10002', onJobNum: 20, fullTimeNum: 20, internNum: 0, remark: '协助总经理工作', status: '可用' },
        { id: 3, name: '业务助理', code: 'J10007', onJobNum: 20, fullTimeNum: 14, internNum: 6, remark: '日常业务支持', status: '停用' },
        { id: 4, name: '技术研发', code: 'J10010', onJobNum: 15, fullTimeNum: 12, internNum: 3, remark: '系统开发维护', status: '可用' },
        { id: 5, name: '人事专员', code: 'J10015', onJobNum: 5, fullTimeNum: 5, internNum: 0, remark: '人员招聘/考勤', status: '停用' },
      ],
      total: 5 // 总条数
    };
    setList(mockData.list);
    setTotal(mockData.total);
  };

  // 单行选中/取消选中
  const handleRowSelect = (id) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // 全选/取消全选
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedIds(list.map(item => item.id));
    } else {
      setSelectedIds([]);
    }
  };

  // 单个岗位状态切换（启用/停用）
  const handleStatusToggle = (id, currentStatus) => {
    // Mock 状态更新
    setList(prev => prev.map(item => 
      item.id === id ? { ...item, status: currentStatus === '可用' ? '停用' : '可用' } : item
    ));
  };

  // 单个删除
  const handleDeleteSingle = (id) => {
    if (window.confirm('确定删除该岗位吗？')) {
      setList(prev => prev.filter(item => item.id !== id));
      setTotal(prev => prev - 1);
      // 同步更新选中项
      setSelectedIds(prev => prev.filter(item => item !== id));
    }
  };

  // 批量删除
  const handleBatchDelete = () => {
    if (selectedIds.length === 0) {
      alert('请先选择要删除的岗位');
      return;
    }
    if (window.confirm('确定删除选中的岗位吗？')) {
      setList(prev => prev.filter(item => !selectedIds.includes(item.id)));
      setTotal(prev => prev - selectedIds.length);
      setSelectedIds([]);
    }
  };

  // 批量启用
  const handleBatchEnable = () => {
    if (selectedIds.length === 0) {
      alert('请先选择要启用的岗位');
      return;
    }
    setList(prev => prev.map(item => 
      selectedIds.includes(item.id) ? { ...item, status: '可用' } : item
    ));
  };

  // 批量禁用
  const handleBatchDisable = () => {
    if (selectedIds.length === 0) {
      alert('请先选择要禁用的岗位');
      return;
    }
    setList(prev => prev.map(item => 
      selectedIds.includes(item.id) ? { ...item, status: '停用' } : item
    ));
  };

  // 分页切换
  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > Math.ceil(total / pageSize)) return;
    setPage(newPage);
  };

  return (
    <div>
      {/* 顶部操作按钮 */}
      <div className="header-btn">
        <button className="btn btn-primary">新增岗位</button>
        <button 
          className={`btn ${selectedIds.length === 0 ? 'btn-disabled' : ''}`}
          onClick={handleBatchDelete}
          disabled={selectedIds.length === 0}
        >
          批量删除
        </button>
        <button className="btn">导入</button>
        <button className="btn">导出</button>
        
        {/* 右侧批量状态按钮 */}
        <button 
          className="btn" 
          style={{ float: 'right' }}
          onClick={handleBatchEnable}
        >
          启用
        </button>
        <button 
          className="btn" 
          style={{ float: 'right', marginRight: 10 }}
          onClick={handleBatchDisable}
        >
          禁用
        </button>
      </div>

      {/* 岗位列表表格 */}
      <table className="table">
        <thead>
          <tr>
            <th>
              <input 
                type="checkbox" 
                onChange={handleSelectAll}
                checked={selectedIds.length === list.length && list.length > 0}
              />
            </th>
            <th>岗位名称</th>
            <th>岗位编号</th>
            <th>在职人数</th>
            <th>全职人数</th>
            <th>实习人数</th>
            <th>说明</th>
            <th>状态</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {list.map(item => (
            <tr key={item.id}>
              <td>
                <input 
                  type="checkbox" 
                  checked={selectedIds.includes(item.id)}
                  onChange={() => handleRowSelect(item.id)}
                />
              </td>
              <td>{item.name}</td>
              <td>{item.code}</td>
              <td>{item.onJobNum}</td>
              <td>{item.fullTimeNum}</td>
              <td>{item.internNum}</td>
              <td>{item.remark}</td>
              <td className={item.status === '可用' ? 'status-active' : 'status-inactive'}>
                {item.status}
              </td>
              <td>
                <button 
                  className="operation-btn"
                  onClick={() => handleStatusToggle(item.id, item.status)}
                >
                  {item.status === '可用' ? '停用' : '启用'}
                </button>
                <button 
                  className="operation-btn"
                  onClick={() => handleDeleteSingle(item.id)}
                >
                  删除
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 分页控件 */}
      <div className="pagination">
        共{total}条，当前第{page}页/共{Math.ceil(total / pageSize)}页
        <button 
          className="btn" 
          style={{ marginLeft: 10 }}
          onClick={() => handlePageChange(page - 1)}
          disabled={page === 1}
        >
          上一页
        </button>
        <button 
          className="btn" 
          style={{ marginLeft: 5 }}
          onClick={() => handlePageChange(page + 1)}
          disabled={page >= Math.ceil(total / pageSize)}
        >
          下一页
        </button>
      </div>
    </div>
  );
}