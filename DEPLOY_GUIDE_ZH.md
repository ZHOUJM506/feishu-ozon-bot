# Ozon飞书机器人 - Vercel部署指南（中文版）

## 🎯 为什么选择Vercel？

### 隧道方案的问题：
- ❌ serveo/ngrok：经常掉线，地址变化
- ❌ 本地服务器：需要24小时开机，公网IP问题
- ❌ 自建服务器：成本高，维护复杂

### Vercel方案的优势：
- ✅ **完全免费** - 个人使用完全免费
- ✅ **24/7稳定** - 全球边缘网络，99.9%可用性
- ✅ **自动HTTPS** - 无需配置SSL证书
- ✅ **无需维护** - 无服务器管理，自动扩展
- ✅ **实时监控** - 完整的日志和性能监控

## 🚀 三步部署法

### 第一步：准备文件
我已经为你准备好了所有文件：
```
vercel-simple-deploy/
├── api/bot.js          # 主程序
├── package.json        # 依赖配置
├── vercel.json         # Vercel配置
├── README.md           # 使用说明
└── DEPLOY_GUIDE_ZH.md  # 本指南
```

### 第二步：上传到GitHub（最简单的方法）

#### 方法A：创建新仓库
1. 访问 https://github.com/new
2. 仓库名：`feishu-ozon-bot`
3. 选择"Public"（公开）
4. 点击"Create repository"

#### 方法B：上传文件
1. 在仓库页面点击"Add file" → "Upload files"
2. 上传`vercel-simple-deploy`文件夹所有文件
3. 提交更改

### 第三步：Vercel部署

#### 最简单的方法：一键部署
点击这个链接开始：
```
https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/feishu-ozon-bot
```

#### 手动部署步骤：
1. **注册Vercel**：访问 https://vercel.com/signup
   - 推荐使用GitHub账号登录
   - 完全免费，无需信用卡

2. **导入项目**：
   - 点击"New Project"
   - 选择你的GitHub仓库
   - 点击"Import"

3. **配置环境变量**：
   ```
   FEISHU_APP_ID = cli_a9389c55b3a39bce
   FEISHU_APP_SECRET = fUbHjK2nY8AtFbSEEVzyYgUF3BIxr66k
   ```

4. **点击"Deploy"**：
   - 等待1-2分钟部署完成
   - 获得你的专属URL

## 📍 获取Webhook地址

部署成功后，你会获得类似：
```
https://feishu-ozon-bot.vercel.app
```

**Webhook完整地址为：**
```
https://feishu-ozon-bot.vercel.app/api/bot
```

## 🔧 配置飞书

### 更新Webhook地址：
1. 登录飞书开放平台
2. 进入你的应用
3. 点击"事件订阅"
4. 更新"请求地址"为你的Vercel URL
5. 点击"保存"

### 验证配置：
1. 飞书会自动发送验证请求
2. Vercel会自动响应验证
3. 显示"验证成功"

## 🎯 测试功能

### 在飞书中发送：
1. **"帮助"** - 查看功能菜单
2. **"销售"** - 测试销售报告
3. **"库存"** - 测试库存监控
4. **"评价"** - 测试评价分析
5. **"广告"** - 测试广告效果

### 查看日志：
1. 访问 https://vercel.com/dashboard
2. 选择你的项目
3. 点击"Functions" → "Logs"
4. 查看实时运行日志

## 📊 Vercel免费套餐详情

### 完全免费包含：
- ✅ **100GB/月带宽** - 足够百万次消息
- ✅ **1000万次函数调用/月** - 足够日常使用
- ✅ **自动HTTPS** - 无需配置SSL
- ✅ **全球CDN** - 低延迟全球访问
- ✅ **实时日志** - 完整的运行监控
- ✅ **自动备份** - 代码自动备份
- ✅ **团队协作** - 支持多人管理

### 适合飞书机器人的原因：
1. **零成本** - 个人使用完全免费
2. **高可用** - 全球多个数据中心
3. **易扩展** - 流量增长自动扩展
4. **免维护** - 无需服务器管理

## 🔄 后续维护

### 代码更新：
```bash
# 修改代码后
git add .
git commit -m "更新功能"
git push origin main
# Vercel会自动重新部署
```

### 环境变量更新：
1. 访问Vercel Dashboard
2. 选择项目 → Settings → Environment Variables
3. 在线修改，立即生效

### 查看监控：
1. 访问Vercel Dashboard
2. 查看"Analytics"了解使用情况
3. 查看"Functions"监控性能

## 🆘 常见问题

### Q1: 部署失败怎么办？
- 检查环境变量是否正确
- 查看Vercel部署日志
- 确认Node.js版本兼容

### Q2: 飞书收不到回复？
- 检查Vercel函数日志
- 确认飞书API权限
- 查看环境变量是否生效

### Q3: 如何自定义域名？
- 在Vercel Settings → Domains
- 添加你的自定义域名
- 配置DNS解析

### Q4: 如何备份数据？
- Vercel自动备份所有部署
- 可以回滚到任意历史版本
- 代码保存在GitHub

## 🎉 完成部署！

完成以上步骤后，你的Ozon飞书机器人将：

### ✅ 获得稳定运行环境
- 24/7不间断服务
- 全球低延迟访问
- 自动故障转移

### ✅ 享受专业功能
- 销售数据分析
- 库存智能预警
- 客户评价监控
- 广告效果优化

### ✅ 零成本维护
- 无需服务器费用
- 无需运维人力
- 自动扩展能力

**现在就开始部署吧！这是最稳定、最经济的解决方案！** 🚀