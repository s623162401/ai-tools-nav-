export interface Prompt {
  id: string
  title: string
  content: string
  category: string
  tool: string
  tags: string[]
  usage: string
}

export interface PromptCategory {
  slug: string
  name: string
  icon: string
  description: string
}

export const promptCategories: PromptCategory[] = [
  { slug: 'chat', name: 'AI 对话', icon: '💬', description: 'ChatGPT / Kimi / DeepSeek 对话提示词' },
  { slug: 'painting', name: 'AI 绘画', icon: '🎨', description: 'Midjourney / SD / 即梦 绘画提示词' },
  { slug: 'writing', name: 'AI 写作', icon: '✍️', description: '文章 / 文案 / 论文 写作提示词' },
  { slug: 'coding', name: 'AI 编程', icon: '💻', description: 'Cursor / Copilot / 通义灵码 编程提示词' },
  { slug: 'office', name: 'AI 办公', icon: '📊', description: 'PPT / 会议 / 效率 办公提示词' },
  { slug: 'marketing', name: 'AI 营销', icon: '📢', description: '小红书 / 抖音 / 公众号 营销提示词' },
]

const prompts: Prompt[] = [
  // ===== AI 对话 =====
  {
    id: 'chat-1',
    title: '通用角色扮演：专业顾问',
    content: '你是一位在[领域]有 10 年经验的资深专家。请用专业但易懂的语言，帮我分析[问题]。要求：1) 列出 3-5 个关键点 2) 每个点给出具体例子 3) 最后给出可执行的行动建议。',
    category: 'chat',
    tool: 'ChatGPT / Kimi / DeepSeek',
    tags: ['通用', '角色扮演', '分析'],
    usage: '把 [领域] 和 [问题] 替换成你的具体需求。这个提示词让你获得专家级别的分析。'
  },
  {
    id: 'chat-2',
    title: '长文总结神器',
    content: '请阅读以下内容，帮我做一个结构化的总结。要求包含：\n1. 核心观点（一句话）\n2. 3 个关键论据\n3. 对你最有启发的一个点\n4. 你可以立刻行动的一件事\n\n内容如下：\n[粘贴你要总结的内容]',
    category: 'chat',
    tool: 'Kimi / DeepSeek / 通义千问',
    tags: ['总结', '阅读', '效率'],
    usage: '把长文章、报告、会议记录粘贴进去，秒出结构化总结。Kimi 支持 200 万字上下文，最适合处理超长文档。'
  },
  {
    id: 'chat-3',
    title: '决策分析助手',
    content: '我面临一个决策：[描述你的选择 A 和选择 B]。请帮我做一个系统的利弊分析。\n\n请从以下维度对比：\n- 短期收益 vs 长期收益\n- 风险与不确定性\n- 资源投入（时间/金钱/精力）\n- 机会成本\n\n最后请给出你的推荐，并说明理由。',
    category: 'chat',
    tool: 'ChatGPT / DeepSeek / 豆包',
    tags: ['决策', '分析', '思考'],
    usage: '遇到难以抉择的事情时使用，AI 给你一个结构化的分析框架，比纠结有用得多。'
  },
  {
    id: 'chat-4',
    title: '学习导师：费曼学习法',
    content: '请用费曼学习法教我[概念/知识点]。规则：\n1. 用最简单的语言解释，假设我是一个 12 岁的孩子\n2. 用一个生活中的类比帮助理解\n3. 举一个反例说明"什么不是[这个概念]"\n4. 给我一道简单的练习题来检验我是否理解了',
    category: 'chat',
    tool: 'ChatGPT / Kimi / 豆包',
    tags: ['学习', '教育', '费曼'],
    usage: '学任何新概念的最佳方式。AI 用最通俗的方式解释，比看教科书快 10 倍。'
  },
  {
    id: 'chat-5',
    title: '周报/日报自动生成',
    content: '以下是我本周的工作记录（碎片化笔记）：\n[粘贴你的工作记录]\n\n请帮我整理成一份专业的周报，要求：\n1. 用 STAR 法则（情境-任务-行动-结果）描述主要成果\n2. 突出 3 个最有价值的产出\n3. 下周计划用 bullet points\n4. 整体语气专业但不僵硬',
    category: 'chat',
    tool: 'Kimi / DeepSeek / 通义千问',
    tags: ['工作', '周报', '效率'],
    usage: '把你的碎片笔记丢进去，AI 帮你写成专业周报。再也不用周日晚上熬夜写周报了。'
  },
  {
    id: 'chat-6',
    title: '翻译 + 润色二合一',
    content: '请将以下中文翻译成英文，要求：\n1. 不是逐字翻译，而是意译，让英语母语者读起来自然\n2. 保留原文的语气和风格\n3. 如果有更好的表达方式，请标注出来并解释为什么\n4. 最后给出 3 个你修改的关键词及其选择理由\n\n中文原文：\n[粘贴中文内容]',
    category: 'chat',
    tool: 'ChatGPT / Claude / DeepSeek',
    tags: ['翻译', '润色', '英文'],
    usage: '比直接丢翻译软件效果好太多。AI 会解释为什么这样翻更好，长期下来你的英语水平也会提升。'
  },

  // ===== AI 绘画 =====
  {
    id: 'paint-1',
    title: '写实摄影风格人像',
    content: 'Portrait of a [年龄] [性别], [具体外貌特征], [表情和神态], wearing [服装描述], [背景场景], [光线描述], shot on Canon EOS R5, 85mm f/1.2, natural window lighting, shallow depth of field, hyperrealistic, 8K, professional photography',
    category: 'painting',
    tool: 'Midjourney / Stable Diffusion',
    tags: ['人像', '写实', '摄影'],
    usage: '替换方括号里的内容。适合生成以假乱真的摄影风格人像。'
  },
  {
    id: 'paint-2',
    title: '吉卜力动漫风格场景',
    content: '[场景描述], Ghibli anime style, Studio Ghibli, hand-drawn animation, vibrant saturated colors, soft volumetric lighting, detailed background, peaceful atmosphere, Makoto Shinkai sky, 4K, masterpiece',
    category: 'painting',
    tool: 'Midjourney / 即梦 / SD',
    tags: ['动漫', '吉卜力', '场景'],
    usage: '把你的场景描述放前面。吉卜力风格最大的特点是温暖的色彩和细腻的光影。'
  },
  {
    id: 'paint-3',
    title: '产品摄影/电商白底图',
    content: '[产品名称和描述], product photography, white clean background, studio lighting setup, soft diffused light, sharp details, commercial photography, minimalist, high-end product shot, 8K, professional',
    category: 'painting',
    tool: 'Midjourney / 即梦 / DALL-E',
    tags: ['电商', '产品', '商业'],
    usage: '适合做产品图。注意产品描述要具体：材质、颜色、角度都要写清楚。'
  },
  {
    id: 'paint-4',
    title: '水墨国风',
    content: '[主体描述], traditional Chinese ink wash painting style, sumi-e technique, black ink on rice paper, elegant brushwork, minimalist composition, negative space, poetic atmosphere, ancient Chinese aesthetic, scroll painting',
    category: 'painting',
    tool: 'Midjourney / 文心一格 / SD',
    tags: ['国风', '水墨', '中国风'],
    usage: '文心一格对中文和中国风的理解最好。加上"留白""诗意"等词增强东方韵味。'
  },
  {
    id: 'paint-5',
    title: '赛博朋克风格',
    content: '[主体/场景], cyberpunk style, neon lights reflecting on wet streets, towering futuristic buildings, holographic advertisements, purple and cyan color palette, volumetric fog, Blade Runner aesthetic, cinematic composition, ultra detailed, 8K',
    category: 'painting',
    tool: 'Midjourney / SD / 即梦',
    tags: ['赛博朋克', '科幻', '夜景'],
    usage: '赛博朋克关键是霓虹灯 + 湿路面反光 + 紫青色系。加上 Blade Runner 或 Ghost in the Shell 参考更好。'
  },
  {
    id: 'paint-6',
    title: '极简扁平插画',
    content: '[主题], flat vector illustration, minimalist design, bold colors, simple geometric shapes, clean lines, modern style, negative space, Behance style, digital art',
    category: 'painting',
    tool: 'Midjourney / DALL-E / 即梦',
    tags: ['插画', '扁平', '设计'],
    usage: '适合做网页插图、App 启动页、PPT 配图。加上 Behance/Dribbble 风格词提升设计感。'
  },
  {
    id: 'paint-7',
    title: '食物摄影',
    content: '[食物名称和摆盘], overhead food photography, natural window light, rustic wooden table, fresh herbs scattered, shallow depth of field, steam rising, mouth-watering, golden hour light, 8K, food magazine style',
    category: 'painting',
    tool: 'Midjourney / 即梦',
    tags: ['食物', '摄影', '美食'],
    usage: '食物摄影俯拍角度最出片，加上"蒸汽"和"自然光"增强真实感。'
  },
  {
    id: 'paint-8',
    title: 'Logo/图标设计',
    content: 'Minimalist logo design for [品牌/产品名], [行业类型], [颜色建议], clean geometric shapes, vector style, negative space, modern branding, app icon style, white background, professional',
    category: 'painting',
    tool: 'Midjourney / DALL-E / 即梦',
    tags: ['Logo', '设计', '品牌'],
    usage: '适合快速出 Logo 创意方向。生成后还需要设计师精修，但用于灵感参考和初稿演示足够了。'
  },

  // ===== AI 写作 =====
  {
    id: 'write-1',
    title: '小红书爆款文案',
    content: '请以小红书博主的身份，写一篇关于[主题]的笔记。要求：\n1. 标题用"数字+情绪词+承诺"公式（如："3 个被严重低估的 AI 工具，用过的都真香了"）\n2. 正文开头用个人真实感受引入，不要直接推销\n3. 中间分段列出要点，每段用 emoji 开头\n4. 结尾有互动引导（"你们还有什么好用的工具？评论区告诉我～"）\n5. 加上 5-8 个相关话题标签',
    category: 'writing',
    tool: 'Kimi / DeepSeek / ChatGPT',
    tags: ['小红书', '文案', '自媒体'],
    usage: '把主题换一下就能用。小红书的流量密码是：共鸣感 + 清单体 + emoji + 强互动。'
  },
  {
    id: 'write-2',
    title: '抖音/视频号口播脚本',
    content: '请帮我写一个 60 秒短视频口播脚本，主题是[主题]。要求：\n1. 前 3 秒：用反问或惊人事实钩住观众（黄金 3 秒法则）\n2. 中间 40 秒：讲 3 个要点，每个要点配一个具体例子\n3. 最后 17 秒：总结升华 + 引导关注\n4. 脚本里标注出语气提示（如"这里语气要夸张""停顿 1 秒"）\n5. 总字数控制在 250-300 字（60 秒口语的正常语速）',
    category: 'writing',
    tool: 'Kimi / DeepSeek / 豆包',
    tags: ['短视频', '脚本', '抖音'],
    usage: '短视频脚本的关键是前 3 秒。你日常刷到的爆款视频，开头基本都是一个让你停下来的反问或反常识。'
  },
  {
    id: 'write-3',
    title: '公众号深度文章大纲',
    content: '我想写一篇关于[主题]的公众号深度文章，目标读者是[目标人群]。请帮我：\n1. 生成 5 个有吸引力的标题备选（包含数字/对比/悬念等技巧）\n2. 列出文章大纲（引言 + 3-5 个小标题 + 结论）\n3. 每个小标题下给出 2-3 个要点\n4. 推荐 3 个可以引用的数据或案例方向\n5. 设计一个让读者想转发的"金句"',
    category: 'writing',
    tool: 'Kimi / DeepSeek / ChatGPT',
    tags: ['公众号', '写作', '大纲'],
    usage: '写长文最怕的就是不知道从哪开始。让 AI 先出大纲，你在大纲基础上填充内容，效率翻倍。'
  },
  {
    id: 'write-4',
    title: '英文邮件润色',
    content: '请帮我修改以下英文邮件，使其更专业、更自然。要求：\n1. 纠正语法和拼写错误\n2. 把生硬的表达改成地道的商务英语\n3. 保持原意不变，不添加新内容\n4. 标出你修改了哪些地方，并解释为什么\n\n原文：\n[粘贴你的邮件]',
    category: 'writing',
    tool: 'ChatGPT / Claude / DeepSeek',
    tags: ['邮件', '英文', '商务'],
    usage: '不仅帮你改好邮件，还告诉你为什么改——长期下来你的商务英语水平会明显提高。'
  },
  {
    id: 'write-5',
    title: '论文降重润色',
    content: '请帮我改写以下段落，要求：\n1. 保持原意不变，但用不同的句式和词汇表达\n2. 保持学术写作的正式语气\n3. 可以用同义词替换、主动改被动、拆分合并句子\n4. 改写后标注降重率预估\n\n原文：\n[粘贴你的段落]',
    category: 'writing',
    tool: 'Kimi / 笔灵AI / DeepSeek',
    tags: ['论文', '降重', '学术'],
    usage: '学术写作神器。注意：AI 降重后还是要自己通读一遍，确保专业术语没有被错误替换。'
  },

  // ===== AI 编程 =====
  {
    id: 'code-1',
    title: '用中文生成 Python 脚本',
    content: '请用 Python 写一个脚本，功能是：[描述你想要的功能]。\n\n要求：\n1. 代码要有详细的中文注释，每行关键代码都要解释\n2. 包含错误处理（try-except）\n3. 如果涉及文件操作，要检查文件是否存在\n4. 在代码最后写一个简单的使用示例\n5. 输出完整的、可以直接运行的代码',
    category: 'coding',
    tool: 'Cursor / Copilot / DeepSeek',
    tags: ['Python', '脚本', '自动化'],
    usage: '把你日常重复性的工作描述出来，AI 帮你写自动化脚本。比如批量改文件名、Excel 数据处理、自动发邮件等。'
  },
  {
    id: 'code-2',
    title: '代码 Bug 调试',
    content: '我的代码出现了以下错误。请帮我分析原因并给出修复方案。\n\n错误信息：\n[粘贴报错]\n\n相关代码：\n[粘贴代码]\n\n运行环境：Python 3.11 / Windows 11\n\n请按以下格式回答：\n1. 错误原因（用通俗的语言解释）\n2. 为什么会发生（追踪到具体的代码行）\n3. 修复方案（给出修改后的代码）\n4. 如何避免类似错误',
    category: 'coding',
    tool: 'Cursor / Copilot / 通义灵码',
    tags: ['调试', 'Bug', '排错'],
    usage: '遇到看不懂的报错把错误信息贴进去就行。AI 对常见报错的诊断准确率很高。'
  },
  {
    id: 'code-3',
    title: '代码重构优化',
    content: '请帮我优化以下代码。优化目标：\n1. 提高可读性（变量命名、函数拆分）\n2. 提高运行效率（减少不必要的循环和计算）\n3. 遵循 [Python/JavaScript] 最佳实践\n4. 添加类型注解（如果语言支持）\n\n原代码：\n[粘贴你的代码]\n\n请给出优化后的完整代码，并解释你做了哪些改进以及为什么。',
    category: 'coding',
    tool: 'Cursor / Copilot / ChatGPT',
    tags: ['重构', '优化', '代码质量'],
    usage: '让 AI 做 Code Review 和重构，比自己看教程学最佳实践快得多。重点是看 AI 的修改理由。'
  },

  // ===== AI 办公 =====
  {
    id: 'office-1',
    title: '一键生成 PPT 大纲',
    content: '我要做一个关于[主题]的 PPT，受众是[目标听众]，时长 [X] 分钟。请帮我：\n1. 生成 PPT 大纲（标题页 + 目录 + N 个内容页 + 总结页）\n2. 每页给出：标题、3-5 个 bullet points、适合的配图建议\n3. 设计一个开场的 hook（吸引注意力的第一页）\n4. 给出一页"核心信息"总结（如果听众只记住一件事，应该是...）',
    category: 'office',
    tool: 'Kimi / DeepSeek / ChatGPT',
    tags: ['PPT', '演示', '大纲'],
    usage: '把这个大纲粘到 Gamma 或 Beautiful.ai 里，AI 自动生成 PPT 初稿。10 分钟搞定一整套 PPT。'
  },
  {
    id: 'office-2',
    title: '会议纪要整理',
    content: '以下是我会议的录音转文字内容，请帮我整理成一份正式的会议纪要。\n\n要求：\n1. 会议基本信息（主题、时间、参会人——从内容中提取）\n2. 讨论的主要议题（按逻辑分组，不要按时间流水账）\n3. 每个议题下的关键结论\n4. 待办事项列表（责任人 + 截止时间）\n5. 如果有争议未解决的问题，单独列出\n\n会议记录：\n[粘贴录音转文字]',
    category: 'office',
    tool: 'Kimi / 通义千问 / 飞书智能伙伴',
    tags: ['会议', '纪要', '效率'],
    usage: '配合飞书或钉钉的会议录音转文字功能使用。1 小时的会议，AI 3 分钟出纪要。'
  },
  {
    id: 'office-3',
    title: 'Excel 公式生成器',
    content: `我有一个 Excel 表格，数据结构如下：\n[描述你的表格列名和数据]\n\n我想实现：[描述你要的计算或操作，如"如果 A 列的值大于 100 且 B 列包含「已完成」，在 C 列显示「通过」，否则显示「待审核」"]\n\n请给我：\n1. 对应的 Excel 公式\n2. 公式的逐层解释\n3. 如果涉及多个函数嵌套，画出嵌套结构`,
    category: 'office',
    tool: 'ChatGPT / Kimi / DeepSeek',
    tags: ['Excel', '公式', '数据处理'],
    usage: '不用再死记硬背 VLOOKUP 和 IF 嵌套了，用中文描述你的需求，AI 帮你写公式。'
  },

  // ===== AI 营销 =====
  {
    id: 'mkt-1',
    title: '朋友圈营销文案',
    content: '请帮我写 3 条朋友圈文案，推广[产品/服务]。目标客户是[目标人群]。\n\n要求：\n1. 第一条：痛点共鸣型（"你是不是也遇到过..."）\n2. 第二条：客户证言型（"我的一个客户用了之后..."）\n3. 第三条：限时福利型（营造紧迫感）\n4. 每条控制在 200 字以内\n5. 每条配上合适的 emoji 使用建议',
    category: 'marketing',
    tool: 'Kimi / DeepSeek / 豆包',
    tags: ['朋友圈', '私域', '文案'],
    usage: '朋友圈文案的核心是"像人说的话"而不是"像广告"。AI 出的初稿你改一下语气，加一点个人化的细节。'
  },
  {
    id: 'mkt-2',
    title: 'SEO 文章生成',
    content: '请围绕核心关键词"[关键词]"写一篇 SEO 优化的文章。\n\n要求：\n1. 标题包含核心关键词，且在 H1 标签中\n2. 文章长度 1500-2500 字\n3. 包含 3-5 个 H2 小标题（每个包含相关长尾关键词）\n4. 前 100 字内必须出现核心关键词\n5. 自然穿插相关关键词：[相关词列表]\n6. 结尾有总结和行动号召\n7. 整体读起来是给人看的，不是给搜索引擎看的',
    category: 'marketing',
    tool: 'Kimi / DeepSeek / ChatGPT',
    tags: ['SEO', '内容营销', '搜索'],
    usage: 'SEO 文章的关键是"用户搜什么就写什么"。结合 AiSEO 等工具做关键词研究，效果更好。'
  },
  {
    id: 'mkt-3',
    title: '产品卖点提炼',
    content: '以下是我们[产品/服务]的详细信息：\n[粘贴产品信息]\n\n请帮我：\n1. 提炼出 3 个核心卖点（每个卖点用 FAB 法则：特性-优势-利益）\n2. 为每个卖点写一句"一句话文案"（适合做广告语）\n3. 找出和竞品相比最大的差异化优势\n4. 列出目标客户最可能提出的 3 个疑虑，并给出应对话术',
    category: 'marketing',
    tool: 'Kimi / DeepSeek / ChatGPT',
    tags: ['产品', '卖点', '营销'],
    usage: 'FAB 法则是营销的基本功：Feature（这个产品有什么）→ Advantage（比别人好在哪）→ Benefit（对客户有什么好处）。'
  },
  {
    id: 'mkt-4',
    title: '社群运营话术',
    content: '我是[行业]的社群运营，现在要做[具体运营动作，如：欢迎新人、促销活动、知识分享]。请帮我写一套完整的话术。\n\n要求：\n1. 开场白（@所有人 的话术）\n2. 主要内容（分 3-4 条消息发送，不要一次性发完）\n3. 互动引导（让群友回复/接龙/投票）\n4. 私信跟进话术（对没回复的人单独说的话）\n5. 所有话术要符合微信聊天风格，不要太官方',
    category: 'marketing',
    tool: 'Kimi / DeepSeek / 豆包',
    tags: ['社群', '私域', '话术'],
    usage: '社群运营的关键是"像朋友聊天"。AI 出话术框架，你根据自己的语气微调，加上个性化的 emoji 和表情包。'
  }
]

export default prompts
export function getPromptsByCategory(category: string) {
  return prompts.filter(p => p.category === category)
}
export function getAllPrompts() {
  return prompts
}
export function searchPrompts(query: string) {
  const q = query.toLowerCase()
  return prompts.filter(p =>
    p.title.toLowerCase().includes(q) ||
    p.content.toLowerCase().includes(q) ||
    p.tags.some(t => t.toLowerCase().includes(q)) ||
    p.tool.toLowerCase().includes(q)
  )
}
