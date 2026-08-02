// 添加新工具的超简单模板
// 复制下面这段，填入信息，放到 data/tools.json 的数组里就行

/*
{
  "slug": "tool-slug",              // 唯一标识，英文+连字符
  "name": "工具名称",                // 显示名称
  "category": "ai-chat",            // 分类: ai-chat | ai-painting | ai-writing | ai-video | ai-coding | ai-office | ai-audio | ai-marketing
  "url": "https://example.com",     // 官网链接
  "logo": "/images/logos/xxx.svg",  // logo路径（暂时用名字首字母代替也行）
  "description": "一句话描述这个工具能做什么",
  "features": ["功能1", "功能2", "功能3", "功能4", "功能5"],
  "pricing": "免费 + 付费",         // 免费 | 付费 | 免费 + 付费
  "pricingDetail": "免费版可用；Pro ¥29/月",
  "tags": ["标签1", "标签2", "标签3"],
  "rating": 9.0,                    // 评分 1-10
  "ratingCount": 1000,              // 评价数
  "isHot": false,                   // 热门推荐
  "isNew": true,                    // 最新收录
  "isFree": true,                   // 有免费版
  "chineseSupport": true,           // 支持中文
  "platforms": ["web", "ios", "android"]
}
*/

// 你只需要：
// 1. 打开 data/tools.json
// 2. 在数组最后面加一个逗号
// 3. 粘贴上面的模板，填好信息
// 4. 运行 npm run build 重新构建
// 搞定！

export {}
