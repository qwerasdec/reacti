import { useState, useEffect } from "react";
import { mockApi } from "./mockApi";

const AddressManager = () => {
  // 核心状态
  const [addressList, setAddressList] = useState([]);
  const [isManage, setIsManage] = useState(false); // 管理模式
  const [activeAddr, setActiveAddr] = useState(null); // 当前选中地址
  const [isAdd, setIsAdd] = useState(false); // 是否显示添加/编辑表单
  const [form, setForm] = useState({
    name: "",
    phone: "",
    province: "",
    city: "",
    area: "",
    town: "",
    detail: "",
    isDefault: false
  });
  const [regions, setRegions] = useState({ province: [], city: {}, area: {}, town: {} }); // 三级联动数据

  // 初始化加载数据
  useEffect(() => {
    mockApi.getAddressList().then(res => setAddressList(res));
    mockApi.getRegions().then(res => setRegions(res));
  }, []);

  // 切换管理模式
  const toggleManage = () => setIsManage(!isManage);

  // 选中地址（管理模式下）
  const selectAddr = (addr) => setActiveAddr(addr);

  // 表单输入变更
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  // 三级联动选择逻辑
  const handleRegionChange = (type, value) => {
    setForm(prev => ({ ...prev, [type]: value }));
    // 切换上级时重置下级
    if (type === "province") setForm(prev => ({ ...prev, city: "", area: "", town: "" }));
    if (type === "city") setForm(prev => ({ ...prev, area: "", town: "" }));
    if (type === "area") setForm(prev => ({ ...prev, town: "" }));
  };

  // 表单验证（必填项校验）
  const validateForm = () => {
    return form.name && form.phone && form.province && form.city && form.area && form.town && form.detail;
  };

  // 添加地址
  const handleAdd = () => {
    if (!validateForm()) {
      alert("请填写完整的地址信息！");
      return;
    }
    const newAddr = {
      id: Date.now(), // 用时间戳生成唯一ID
      name: form.name,
      phone: form.phone,
      region: `${form.province} ${form.city} ${form.area} ${form.town}`,
      detail: form.detail,
      isDefault: form.isDefault
    };
    mockApi.addAddress(newAddr).then(() => {
      setAddressList(prev => [...prev, newAddr]);
      setIsAdd(false); // 关闭添加表单
      // 重置表单
      setForm({ name: "", phone: "", province: "", city: "", area: "", town: "", detail: "", isDefault: false });
    });
  };

  // 编辑地址（回填数据）
  const handleEdit = (addr) => {
    const [province, city, area, town] = addr.region.split(" ");
    setForm({
      name: addr.name,
      phone: addr.phone,
      province,
      city,
      area,
      town,
      detail: addr.detail,
      isDefault: addr.isDefault
    });
    setIsAdd(true); // 显示编辑表单
    setActiveAddr(addr); // 标记当前编辑的地址
  };

  // 保存编辑地址
  const handleSaveEdit = () => {
    if (!validateForm()) {
      alert("请填写完整的地址信息！");
      return;
    }
    const updatedAddr = {
      ...activeAddr,
      name: form.name,
      phone: form.phone,
      region: `${form.province} ${form.city} ${form.area} ${form.town}`,
      detail: form.detail,
      isDefault: form.isDefault
    };
    mockApi.editAddress(updatedAddr).then(() => {
      setAddressList(prev => prev.map(item => item.id === updatedAddr.id ? updatedAddr : item));
      setIsAdd(false); // 关闭编辑表单
      setActiveAddr(null); // 清空选中状态
    });
  };

  // 删除地址（带确认弹窗）
  const handleDelete = (id) => {
    if (window.confirm("确定要删除该地址吗？删除后无法恢复！")) {
      mockApi.deleteAddress(id).then(() => {
        // 从列表中移除删除的地址
        setAddressList(prev => prev.filter(item => item.id !== id));
        setActiveAddr(null); // 清空选中状态
      });
    }
  };

  // 设置默认地址
  const setDefault = (id) => {
    setAddressList(prev => prev.map(item => ({
      ...item,
      isDefault: item.id === id // 只有选中的地址设为默认
    })));
  };

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      {/* 顶部标题+操作按钮 */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h2>{isAdd ? (activeAddr ? "编辑收货地址" : "添加收货地址") : "我的收货地址"}</h2>
        <div style={{ display: "flex", gap: "10px" }}>
          {!isAdd && (
            <>
              <button 
                onClick={() => setIsAdd(true)}
                style={{ padding: "6px 12px", cursor: "pointer" }}
              >
                添加地址
              </button>
              <button 
                onClick={toggleManage}
                style={{ padding: "6px 12px", cursor: "pointer" }}
              >
                {isManage ? "取消管理" : "管理地址"}
              </button>
            </>
          )}
          {isAdd && (
            <button 
              onClick={activeAddr ? handleSaveEdit : handleAdd}
              style={{ padding: "6px 12px", cursor: "pointer", backgroundColor: "#4CAF50", color: "white", border: "none", borderRadius: "4px" }}
            >
              保存
            </button>
          )}
        </div>
      </div>

      {/* 添加/编辑地址表单 */}
      {isAdd && (
        <div style={{ border: "1px solid #eee", padding: "20px", borderRadius: "8px", marginBottom: "20px" }}>
          <div style={{ marginBottom: "12px" }}>
            <label style={{ display: "inline-block", width: "80px" }}>收货人：</label>
            <input
              name="name"
              value={form.name}
              onChange={handleInputChange}
              placeholder="请输入姓名"
              style={{ padding: "6px", width: "300px" }}
            />
          </div>
          <div style={{ marginBottom: "12px" }}>
            <label style={{ display: "inline-block", width: "80px" }}>手机号：</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleInputChange}
              placeholder="请输入手机号"
              style={{ padding: "6px", width: "300px" }}
            />
          </div>
          <div style={{ marginBottom: "12px" }}>
            <label style={{ display: "inline-block", width: "80px" }}>所在地区：</label>
            <div style={{ display: "flex", gap: "8px", inlineSize: "300px" }}>
              <select
                name="province"
                value={form.province}
                onChange={(e) => handleRegionChange("province", e.target.value)}
                style={{ padding: "6px", flex: 1 }}
              >
                <option value="">选择省份</option>
                {regions.province.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
              <select
                name="city"
                value={form.city}
                onChange={(e) => handleRegionChange("city", e.target.value)}
                disabled={!form.province}
                style={{ padding: "6px", flex: 1 }}
              >
                <option value="">选择城市</option>
                {form.province && regions.city[form.province]?.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select
                name="area"
                value={form.area}
                onChange={(e) => handleRegionChange("area", e.target.value)}
                disabled={!form.city}
                style={{ padding: "6px", flex: 1 }}
              >
                <option value="">选择区县</option>
                {form.city && regions.area[form.city]?.map(a => <option key={a} value={a}>{a}</option>)}
              </select>
              <select
                name="town"
                value={form.town}
                onChange={(e) => handleRegionChange("town", e.target.value)}
                disabled={!form.area}
                style={{ padding: "6px", flex: 1 }}
              >
                <option value="">选择街道</option>
                {form.area && regions.town[form.area]?.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div style={{ marginBottom: "12px" }}>
            <label style={{ display: "inline-block", width: "80px" }}>详细地址：</label>
            <input
              name="detail"
              value={form.detail}
              onChange={handleInputChange}
              placeholder="请输入详细地址（如街道、门牌号）"
              style={{ padding: "6px", width: "300px" }}
            />
          </div>
          <div style={{ marginBottom: "12px" }}>
            <input
              type="checkbox"
              name="isDefault"
              checked={form.isDefault}
              onChange={(e) => setForm(prev => ({ ...prev, isDefault: e.target.checked }))}
              style={{ marginLeft: "80px" }}
            />
            <label style={{ marginLeft: "8px" }}>设为默认地址</label>
          </div>
        </div>
      )}

      {/* 地址列表 */}
      {!isAdd && (
        <div>
          {addressList.length === 0 ? (
            <div style={{ textAlign: "center", padding: "40px", color: "#999" }}>
              暂无收货地址，点击「添加地址」创建
            </div>
          ) : (
            addressList.map(addr => (
              <div
                key={addr.id}
                style={{
                  border: "1px solid #eee",
                  padding: "16px",
                  borderRadius: "8px",
                  marginBottom: "12px",
                  backgroundColor: isManage && activeAddr?.id === addr.id ? "#f8f9fa" : "white",
                  cursor: isManage ? "pointer" : "default"
                }}
                onClick={() => isManage && selectAddr(addr)} // 管理模式下点击选中地址
              >
                {/* 地址头部（头像+基础信息） */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  {/* 头像：默认地址显示「默」，否则显示姓名首字 */}
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <div style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      backgroundColor: addr.isDefault ? "#ff9900" : "#e9ecef",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: addr.isDefault ? "white" : "#333",
                      fontSize: "16px",
                      fontWeight: "bold",
                      marginRight: "12px"
                    }}>
                      {addr.isDefault ? "默" : addr.name.charAt(0)}
                    </div>
                    <div>
                      <div style={{ fontSize: "16px", marginBottom: "4px" }}>
                        {addr.name} {addr.phone}
                        {addr.isDefault && (
                          <span style={{
                            backgroundColor: "#ff9900",
                            color: "white",
                            fontSize: "12px",
                            padding: "2px 6px",
                            borderRadius: "4px",
                            marginLeft: "8px"
                          }}>默认</span>
                        )}
                      </div>
                      <div style={{ color: "#666", lineHeight: "1.5" }}>
                        {addr.region} {addr.detail}
                      </div>
                    </div>
                  </div>

                  {/* 操作按钮（始终显示编辑+删除） */}
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button
                      onClick={(e) => {
                        e.stopPropagation(); // 阻止冒泡（避免管理模式下触发选中）
                        handleEdit(addr);
                      }}
                      style={{ padding: "4px 10px", cursor: "pointer", border: "1px solid #ddd", borderRadius: "4px" }}
                    >
                      编辑
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation(); // 阻止冒泡
                        handleDelete(addr.id);
                      }}
                      style={{
                        padding: "4px 10px",
                        cursor: "pointer",
                        border: "1px solid #ff4d4f",
                        borderRadius: "4px",
                        backgroundColor: "white",
                        color: "#ff4d4f"
                      }}
                    >
                      删除
                    </button>
                  </div>
                </div>

                {/* 管理模式下：选中地址显示「设为默认」按钮 */}
                {isManage && activeAddr?.id === addr.id && (
                  <div style={{ marginTop: "12px", paddingTop: "12px", borderTop: "1px dashed #eee" }}>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setDefault(addr.id);
                      }}
                      style={{ padding: "4px 10px", cursor: "pointer", border: "1px solid #ff9900", borderRadius: "4px", backgroundColor: "white", color: "#ff9900" }}
                    >
                      {addr.isDefault ? "已是默认地址" : "设为默认地址"}
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default AddressManager;