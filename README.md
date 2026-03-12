# Ozon跨境电商飞书机器人 - Vercel部署版

## 🚀 一键部署到Vercel

### 部署地址：
https://vercel.com/new/clone?repository-url=https://github.com/your-repo/feishu-ozon-bot

### 或手动部署：

#### 第一步：准备文件
1. 下载本文件夹所有文件
2. 上传到GitHub仓库

#### 第二步：Vercel部署
1. 访问 https://vercel.com
2. 使用GitHub登录
3. 点击"New Project"
4. 导入你的GitHub仓库
5. 配置环境变量：
   - `FEISHU_APP_ID`: `cli_a9389c55b3a39bce`
   - `FEISHU_APP_SECRET`: `fUbHjK2nY8AtFbSEEVzyYgUF3BIxr66k`
6. 点击"Deploy"

#### 第三步：获取URL
部署成功后，你会获得类似：
```
https://feishu-ozon-bot.vercel.app
```

Webhook地址为：
```
https://feishu-ozon-bot.vercel.app/api/bot
```

## 📋 功能特点

### ✅ 稳定运行
- 部署在Vercel全球网络
- 24/7不间断运行
- 自动HTTPS证书
- 无需服务器维护

### ✅ Ozon运营功能
- 销售数据分析
- 库存监控预警
- 客户评价分析
- 广告效果优化

### ✅ 飞书集成
- 自动消息回复
- 支持所有消息类型
- 完整的错误处理

## 🔧 使用说明

### 飞书配置
1. 登录飞书开放平台
2. 进入应用 → 事件订阅
3. 更新请求地址为你的Vercel URL
4. 保存配置

### 测试命令
在飞书中发送：
- "帮助" - 查看功能菜单
- "销售" - 销售报告
- "库存" - 库存状态
- "评价" - 客户评价
- "广告" - 广告效果

## 📊 Vercel优势

### 免费套餐包含：
- 100GB带宽/月
- 1000万次函数调用/月
- 自动扩展
- 全球CDN
- 实时日志

### 监控管理：
- 访问 https://vercel.com/dashboard
- 查看部署状态
- 监控性能指标
- 查看错误日志

## 🔄 更新维护

### 代码更新：
```bash
git add .
git commit -m "更新功能"
git push
# Vercel会自动部署
```

### 环境变量更新：
在Vercel Dashboard中在线修改。

## 🎉 完成！
部署完成后，你的Ozon运营助手将：
1. 稳定运行在Vercel
2. 自动回复飞书消息
3. 提供专业的运营分析
4. 零成本维护