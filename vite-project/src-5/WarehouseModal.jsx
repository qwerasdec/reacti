import { useState, useEffect } from 'react';

// 汉字转首字母
const getFirstLetter = (str) => {
  return str.replace(/[\u4e00-\u9fa5]/g, char => {
    const pinyin = char.charCodeAt(0).toString(16);
    const map = {
      'e88a': 'X', // 鲜
      'e88a': 'H', // 花
      'e4bb': 'C', // 仓
      'e5ba': 'K', // 库
      // 可扩展更多汉字映射
    };
    return map[pinyin.slice(0, 4)] || '';
  });
};

function WarehouseModal({ type, initialData, deptTree, onSave, onClose }) {
  const [form, setForm] = useState({
    name: '',
    code: '自动编码',
    mnemonic: '',
    dept: '',
    contact: '',
    address: '',
  });
  const [deptLevel1, setDeptLevel1] = useState('');
  const [deptLevel2, setDeptLevel2] = useState('');

  // 初始化表单
  useEffect(() => {
    setForm({
      name: initialData.name || '',
      code: initialData.code || '自动编码',
      mnemonic: initialData.mnemonic || '',
      dept: initialData.dept || '',
      contact: initialData.contact || '',
      address: initialData.address || '',
    });
    // 初始化部门联动
    const dept1 = deptTree.find(item => item.children?.some(c => c.value === initialData.dept))?.value;
    setDeptLevel1(dept1);
    setDeptLevel2(initialData.dept);
  }, [initialData]);

  // 仓库名称变化时自动填充助记码
  useEffect(() => {
    if (!form.mnemonic && form.name) {
      setForm(prev => ({ ...prev, mnemonic: getFirstLetter(form.name) }));
    }
  }, [form.name]);

  // 部门联动（一级→二级）
  useEffect(() => {
    const selectedDept1 = deptTree.find(item => item.value === deptLevel1);
    if (selectedDept1?.children) {
      setDeptLevel2(selectedDept1.children[0].value);
      setForm(prev => ({ ...prev, dept: selectedDept1.children[0].value }));
    }
  }, [deptLevel1]);

  // 二级部门变化
  const handleDept2Change = (val) => {
    setDeptLevel2(val);
    setForm(prev => ({ ...prev, dept: val }));
  };

  // 表单校验
  const validate = () => {
    const phoneReg = /^1[3-9]\d{9}$|^0\d{2,3}-\d{7,8}$/;
    if (!phoneReg.test(form.contact)) {
      alert('请输入合法的手机号或座机号');
      return false;
    }
    return true;
  };

  // 提交表单
  const handleSubmit = () => {
    if (!validate()) return;
    onSave(form);
  };

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ background: '#fff', padding: 20, width: 600 }}>
        <h3>{type === 'add' ? '新增仓库' : type === 'edit' ? '修改仓库' : '查看仓库'}</h3>
        <div style={{ marginBottom: 10 }}>
          <label>仓库名称：</label>
          <input
            value={form.name}
            onChange={(e) => setForm(prev => ({ ...prev, name: e.target.value }))}
            disabled={type === 'view'}
          />
        </div>
        <div style={{ marginBottom: 10 }}>
          <label>助记码：</label>
          <input
            value={form.mnemonic}
            onChange={(e) => setForm(prev => ({ ...prev, mnemonic: e.target.value }))}
            disabled={type === 'view'}
          />
        </div>
        <div style={{ marginBottom: 10 }}>
          <label>所属部门：</label>
          <select value={deptLevel1} onChange={(e) => setDeptLevel1(e.target.value)} disabled={type === 'view'}>
            {deptTree.map(item => <option key={item.value} value={item.value}>{item.label}</option>)}
          </select>
          <select value={deptLevel2} onChange={(e) => handleDept2Change(e.target.value)} disabled={type === 'view'}>
            {deptLevel1 && deptTree.find(item => item.value === deptLevel1)?.children.map(item => (
              <option key={item.value} value={item.value}>{item.label}</option>
            ))}
          </select>
        </div>
        <div style={{ marginBottom: 10 }}>
          <label>联系电话：</label>
          <input
            value={form.contact}
            onChange={(e) => setForm(prev => ({ ...prev, contact: e.target.value }))}
            disabled={type === 'view'}
          />
        </div>
        <div style={{ marginBottom: 10 }}>
          <label>地址：</label>
          <input
            value={form.address}
            onChange={(e) => setForm(prev => ({ ...prev, address: e.target.value }))}
            disabled={type === 'view'}
          />
        </div>
        <div style={{ marginTop: 20, textAlign: 'right' }}>
          {type !== 'view' && <button onClick={handleSubmit}>保存</button>}
          <button onClick={onClose} style={{ marginLeft: 10 }}>关闭</button>
        </div>
      </div>
    </div>
  );
}

export default WarehouseModal;