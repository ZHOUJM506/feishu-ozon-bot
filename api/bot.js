// Ozon跨境电商飞书机器人 - Vercel部署版
const https = require('https');

// 从环境变量获取凭证
const APP_ID = process.env.FEISHU_APP_ID || 'cli_a9389c55b3a39bce';
const APP_SECRET = process.env.FEISHU_APP_SECRET || 'fUbHjK2nY8AtFbSEEVzyYgUF3BIxr66k';
let ACCESS_TOKEN = '';

// 获取访问令牌
async function getAccessToken() {
  if (ACCESS_TOKEN) return ACCESS_TOKEN;
  
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({
      app_id: APP_ID,
      app_secret: APP_SECRET
    });
    
    const options = {
      hostname: 'open.feishu.cn',
      port: 443,
      path: '/open-apis/auth/v3/tenant_access_token/internal',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
      }
    };
    
    const req = https.request(options, (res) => {
      let response = '';
      
      res.on('data', (chunk) => {
        response += chunk.toString();
      });
      
      res.on('end', () => {
        try {
          const result = JSON.parse(response);
          if (result.code === 0) {
            ACCESS_TOKEN = result.tenant_access_token;
            console.log('✅ 获取飞书访问令牌成功');
            resolve(ACCESS_TOKEN);
          } else {
            console.error('❌ 获取令牌失败:', result.msg);
            reject(new Error(result.msg));
          }
        } catch (error) {
          reject(error);
        }
      });
    });
    
    req.on('error', reject);
    req.write(data);
    req.end();
  });
}

// 发送消息回复
async function sendMessageReply(messageId, content) {
  try {
    const token = await getAccessToken();
    
    return new Promise((resolve, reject) => {
      const data = JSON.stringify({
        msg_type: 'text',
        content: JSON.stringify({ text: content })
      });
      
      const options = {
        hostname: 'open.feishu.cn',
        port: 443,
        path: `/open-apis/im/v1/messages/${messageId}/reply`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
          'Content-Length': data.length
        }
      };
      
      console.log(`📤 发送回复到消息: ${messageId}`);
      
      const req = https.request(options, (res) => {
        let response = '';
        
        res.on('data', (chunk) => {
          response += chunk.toString();
        });
        
        res.on('end', () => {
          try {
            const result = JSON.parse(response);
            if (result.code === 0) {
              console.log(`✅ 消息回复成功`);
              resolve(true);
            } else {
              console.error(`❌ 回复失败 (${result.code}): ${result.msg}`);
              resolve(false);
            }
          } catch (error) {
            console.error('❌ 解析回复响应失败');
            resolve(false);
          }
        });
      });
      
      req.on('error', (error) => {
        console.error('❌ 发送回复请求失败:', error.message);
        resolve(false);
      });
      
      req.write(data);
      req.end();
    });
    
  } catch (error) {
    console.error('❌ 发送回复失败:', error.message);
    return false;
  }
}

// Ozon运营数据分析
function generateOzonReply(textContent) {
  const lowerText = textContent.toLowerCase();
  
  if (lowerText.includes('帮助') || lowerText.includes('help')) {
    return `🤖 Ozon运营助手 - Vercel稳定版

📊 数据分析：
• 销售报告 / 今日销售 - 查看销售数据
• 库存状态 / 库存 - 检查库存水平
• 客户评价 / 评价 - 查看最新评价
• 广告效果 / 广告 - 广告ROI分析

🚨 监控预警：
• 库存预警 - 低库存提醒
• 销售异常 - 异常波动检测
• 评价监控 - 负面评价提醒

💡 示例命令：
• "今日销售"
• "库存"
• "客户评价"
• "广告报告"`;
    
  } else if (lowerText.includes('销售') || lowerText.includes('sales')) {
    return `📊 今日销售报告（模拟数据）：
• 销售额：¥8,542
• 订单数：47单
• 客单价：¥181.74
• 转化率：2.3%
• 新客户：12人
• 同比变化：+15.2% 📈
• 建议：加大广告投放，转化率有提升空间`;
    
  } else if (lowerText.includes('库存') || lowerText.includes('stock')) {
    return `📦 库存状态（模拟数据）：
🚨 紧急补货：
1. 无线耳机（SKU: AUD-001） - 剩余3件
2. 手机壳（SKU: PHC-205） - 剩余5件

⚠️ 关注库存：
1. 充电宝（SKU: POW-112） - 剩余12件
2. 数据线（SKU: CAB-308） - 剩余15件

✅ 库存充足：
• 其他15个产品库存正常

💡 建议：立即补货前2个产品，7天内补货后2个产品`;
    
  } else if (lowerText.includes('评价') || lowerText.includes('review')) {
    return `⭐ 客户评价分析（最近7天）：
• 平均评分：4.3/5.0
• 总评价数：28条
• 正面评价：18条 👍
• 中性评价：7条 ➖
• 负面评价：3条 👎

🔍 主要问题：
1. 物流速度（5条提及）
2. 产品包装（3条提及）
3. 尺寸描述（2条提及）

💡 改进建议：
• 优化物流合作商
• 加强包装保护
• 更新尺寸描述图`;
    
  } else if (lowerText.includes('广告') || lowerText.includes('ad')) {
    return `📈 广告效果报告：
• 总花费：¥1,250
• 总销售额：¥6,800
• ROI：5.44
• ACOS：18.4%

🏆 最佳广告：
• "无线耳机促销" - ROI: 8.2
• 花费：¥300，销售额：¥2,460

⚠️ 需优化：
• "手机壳推广" - ROI: 2.1
• 建议：调整关键词或降低出价

💡 优化建议：
1. 增加"无线耳机"广告预算
2. 优化"手机壳"广告素材
3. 测试新的关键词组合`;
    
  } else if (lowerText.includes('你好') || lowerText.includes('hello')) {
    return '你好！我是Ozon跨境电商运营助手，部署在Vercel稳定运行！发送"帮助"查看所有功能。';
    
  } else {
    return `收到你的消息："${textContent}"
    
我是Ozon运营专用助手，部署在Vercel稳定运行，可以帮你：
• 监控销售数据
• 管理库存水平  
• 分析客户评价
• 优化广告效果

发送"帮助"查看完整功能列表！`;
  }
}

// Vercel Serverless函数入口
module.exports = async (req, res) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  
  if (req.method === 'POST') {
    try {
      const data = req.body;
      console.log('收到请求数据:', JSON.stringify(data, null, 2));
      
      // URL验证
      if (data.type === 'url_verification') {
        console.log('✅ URL验证请求');
        return res.status(200).json({ challenge: data.challenge });
      }
      
      // 飞书v2.0消息事件
      if (data.schema === '2.0' && data.header.event_type === 'im.message.receive_v1') {
        const event = data.event;
        const message = event.message;
        
        console.log('💬 收到飞书消息:', {
          用户: event.sender.sender_id.user_id,
          消息ID: message.message_id,
          聊天ID: message.chat_id
        });
        
        // 提取文本内容
        let textContent = '';
        if (message.message_type === 'text') {
          try {
            const content = JSON.parse(message.content);
            textContent = content.text;
          } catch {
            textContent = message.content;
          }
        }
        
        console.log(`消息内容: ${textContent}`);
        
        // 生成回复
        const replyText = generateOzonReply(textContent);
        console.log(`🤖 生成回复: ${replyText.substring(0, 100)}...`);
        
        // 发送回复（异步，不阻塞响应）
        sendMessageReply(message.message_id, replyText).then(success => {
          if (success) {
            console.log('✅ 回复已发送到飞书');
          } else {
            console.log('⚠️ 回复发送失败，但消息已处理');
          }
        });
        
        // 立即返回成功
        return res.status(200).json({ code: 0, msg: 'success' });
      }
      
      // 其他请求
      return res.status(200).json({ received: true });
      
    } catch (error) {
      console.error('❌ 处理错误:', error.message);
      return res.status(400).json({ error: 'Invalid request' });
    }
  } else {
    // GET请求显示信息
    return res.status(200).json({
      service: 'Ozon跨境电商飞书助手 - Vercel版',
      status: 'running',
      app_id: APP_ID,
      features: [
        '销售数据分析',
        '库存监控预警', 
        '客户评价分析',
        '广告效果优化'
      ],
      deployment: 'Vercel Serverless',
      stability: '24/7 稳定运行',
      timestamp: new Date().toISOString()
    });
  }
};