import express from 'express';
import cors from 'cors';

// 阿里云SDK（如果不用阿里云，这部分可以注释）
import Dysmsapi20170525 from '@alicloud/dysmsapi20170525';
import OpenApi from '@alicloud/openapi-client';
import Util from '@alicloud/tea-util';

const app = express();

// 中间件
app.use(cors());
app.use(express.json());

// 临时存验证码
const codeStore = {};

// 发送验证码接口
app.post('/send-code', async (req, res) => {
  const { phone } = req.body;
  if (!/^1[3-9]\d{9}$/.test(phone)) {
    return res.json({ success: false, message: '手机号格式错误' });
  }
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  codeStore[phone] = { code, expire: Date.now() + 5 * 60 * 1000 };
  
  // 这里是模拟发送（不用阿里云的话，直接返回成功）
  console.log(`验证码${code}已发送到${phone}`);
  res.json({ success: true, message: '验证码已发送' });
});

// 验证验证码接口
app.post('/verify-code', (req, res) => {
  const { phone, code } = req.body;
  if (!codeStore[phone]) return res.json({ success: false, message: '请先发送验证码' });
  if (Date.now() > codeStore[phone].expire) {
    delete codeStore[phone];
    return res.json({ success: false, message: '验证码已过期' });
  }
  if (codeStore[phone].code !== code) return res.json({ success: false, message: '验证码错误' });
  
  delete codeStore[phone];
  res.json({ success: true, message: '验证成功' });
});

// 启动服务
app.listen(3001, () => {
  console.log('短信服务运行在 http://localhost:3001');
});
// 新增：引入文件读取模块
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// 解决ES Module中__dirname问题
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 新增：资讯列表接口
app.get('/api/articles', (req, res) => {
  try {
    // 读取JSON文件
    const jsonPath = path.join(__dirname, 'mock/articles.json');
    const data = fs.readFileSync(jsonPath, 'utf8');
    const articles = JSON.parse(data);
    res.json(articles);
  } catch (err) {
    console.error('读取资讯数据失败：', err);
    res.json({
      code: 500,
      message: '获取资讯失败',
      data: []
    });
  }
});