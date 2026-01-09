// mockApi.js
export const mockApi = {
  // 获取地址列表
  getAddressList: () => {
    return Promise.resolve([
      {
        id: 1,
        name: "张三",
        phone: "13123235000",
        region: "河北省 保定市 莲池区 南大园乡",
        detail: "南二环1956号河北科技学院图书馆",
        isDefault: true
      }
    ]);
  },
  // 三级联动地区数据
  getRegions: () => {
    return Promise.resolve({
      province: ["河北省", "北京市"],
      city: { "河北省": ["保定市", "石家庄市"] },
      area: { "保定市": ["莲池区", "竞秀区"] },
      town: { "莲池区": ["南大园乡", "东关街道"] }
    });
  },
  // 添加地址
  addAddress: (data) => Promise.resolve({ code: 200, data }),
  // 编辑地址   
  editAddress: (data) => Promise.resolve({ code: 200, data }),
  // 删除地址
  deleteAddress: (id) => Promise.resolve({ code: 200, id })
};