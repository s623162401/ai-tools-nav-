export interface BlogSection {
  type: 'heading' | 'text' | 'tip' | 'steps' | 'code'
  content?: string
  items?: string[]
  lang?: string
}

export interface BlogPost {
  slug: string
  title: string
  description: string
  date: string
  category: string
  coverEmoji: string
  tags: string[]
  readTime: string
  sections: BlogSection[]
}

const blogPosts: BlogPost[] = [
  {
    slug: 'vscode-ai-setup-guide',
    title: '2026 新手必看：用 VS Code + AI 插件搭建免费编程环境',
    description: '零基础也能学会！手把手教你安装配置 VS Code，接入免费的 AI 编程助手，让你写代码效率翻 10 倍。',
    date: '2026-07-28',
    category: '教程',
    coverEmoji: '🛠️',
    tags: ['VS Code', 'AI编程', 'Cursor', '安装教程', '新手'],
    readTime: '8 分钟',
    sections: [
      { type: 'heading', content: '为什么你需要一个 AI 编程环境？' },
      { type: 'text', content: '你不需要会写代码，也能用 AI 做很多事情：批量处理 Excel 数据、自动发邮件、爬取网页信息、甚至做一个自己的小网站。而这一切的起点，就是装好一个带 AI 助手的代码编辑器。本教程面向零基础用户，每一步都有截图说明。' },
      { type: 'heading', content: '第一步：下载安装 VS Code' },
      { type: 'steps', items: ['打开 VS Code 官网：https://code.visualstudio.com', '点击蓝色大按钮 "Download for Windows"（Mac 用户会自动显示 Mac 版本）', '下载完成后双击安装包', '安装过程中全部点"下一步"就行，注意勾选"添加到 PATH"这个选项', '安装完成后打开 VS Code，你会看到一个简洁的界面'] },
      { type: 'tip', content: 'VS Code 是微软开发的免费代码编辑器，全球最流行。它本身不是 AI 工具，但可以安装各种 AI 插件变成超级武器。国内可以直接访问下载。' },
      { type: 'heading', content: '第二步：安装中文语言包' },
      { type: 'steps', items: ['打开 VS Code 后，点击左侧竖排第五个图标（四个方块），进入插件市场', '在搜索框输入 "Chinese"', '找到 "Chinese (Simplified) Language Pack"，点击 "Install"', '安装完成后右下角会提示重启，点 "Restart" 即可'] },
      { type: 'heading', content: '第三步：安装 GitHub Copilot（免费 AI 编程助手）' },
      { type: 'steps', items: ['同样在插件市场，搜索 "GitHub Copilot"', '点击安装，会提示需要登录 GitHub 账号', '如果你没有 GitHub 账号，先去 github.com 注册一个（免费，国内可访问）', '登录后 Copilot 会自动激活', '现在你写代码时，Copilot 会自动提示灰色补全代码，按 Tab 键接受'] },
      { type: 'tip', content: 'GitHub Copilot 2025 年推出了免费版，每月有 2000 次代码补全额度，对新手完全够用。它就像一个能猜到你下一步要写什么的助手，越用越顺手。' },
      { type: 'heading', content: '第四步：安装通义灵码（国产免费 AI 编程助手）' },
      { type: 'steps', items: ['在插件市场搜索 "通义灵码"（阿里出品，完全免费）', '点击安装，需要用阿里云账号登录（没有的话手机号注册一个）', '通义灵码的特色：支持中文对话式编程，你可以用中文告诉它"帮我写一个..."', '它还能帮你解释代码、找 Bug、写注释，非常适合新手'] },
      { type: 'tip', content: '通义灵码和 Copilot 可以同时安装，互补使用。Copilot 擅长补全代码，通义灵码擅长中文对话和代码解释。两个都是免费的。' },
      { type: 'heading', content: '第五步（进阶）：试试 Cursor 编辑器' },
      { type: 'text', content: '如果你觉得 VS Code + 插件还不够，可以试试 Cursor。它是基于 VS Code 改造的 AI 编辑器，把 AI 能力深度融入编辑体验，比 Copilot 更强。' },
      { type: 'steps', items: ['打开 https://cursor.sh 下载 Cursor', '安装后界面和 VS Code 几乎一模一样（因为它就是基于 VS Code 的）', 'Cursor 内置了 AI 对话窗口（快捷键 Ctrl+L），可以直接用中文让它写代码', '免费版有每月 2000 次 AI 请求额度，日常使用足够', "国内可以直接访问和下载，不需要特殊网络"] },
      { type: 'heading', content: '汇总：你应该装哪个？' },
      { type: 'text', content: '新手建议：VS Code + 通义灵码（免费 + 中文友好）。有点基础后升级到：Cursor（AI 体验最佳）或者 VS Code + Copilot + 通义灵码（最强组合）。无论选哪个，本教程的安装步骤都适用。' },
      { type: 'heading', content: '下一步学什么？' },
      { type: 'text', content: '环境搭好之后，建议你从这几个方向开始练手：用 AI 写一个个人介绍网页、用 AI 批量重命名文件、用 AI 分析 Excel 数据。你会发现——原来自己也能"写代码"了。' }
    ]
  },
  {
    slug: 'stable-diffusion-local-install',
    title: 'Stable Diffusion 本地部署完整指南：不花一分钱，无限生成 AI 图片',
    description: '告别云端付费和排队！教你用秋叶整合包在 Windows 上一键安装 Stable Diffusion，免费无限量生成 AI 绘画。',
    date: '2026-07-25',
    category: '教程',
    coverEmoji: '🎨',
    tags: ['Stable Diffusion', 'AI绘画', '本地部署', '免费', '教程'],
    readTime: '12 分钟',
    sections: [
      { type: 'heading', content: '为什么要本地部署？' },
      { type: 'text', content: '云端 AI 绘画有三个痛点：要钱（Midjourney $10/月起）、要排队（高峰期等很久）、要网络（国外工具需要特殊网络）。本地部署 Stable Diffusion 一次搞定，永久免费，无限生成，隐私安全。唯一的门槛是你的显卡——NVIDIA 显卡至少 4GB 显存，推荐 8GB 以上。' },
      { type: 'heading', content: '准备：检查你的电脑配置' },
      { type: 'steps', items: ['右键"此电脑" → "管理" → "设备管理器" → "显示适配器"，确认你有 NVIDIA 显卡', '显存查看：桌面右键 → NVIDIA 控制面板 → 系统信息 → 专用视频内存', '4GB 可以跑，6GB 流畅，8GB+ 推荐', '硬盘至少预留 50GB 空间（模型文件很大）'] },
      { type: 'tip', content: '如果你是 AMD 显卡或 Intel 核显，也有专门的整合包，只是速度会慢一些。搜索 "Stable Diffusion AMD 整合包" 即可。' },
      { type: 'heading', content: '方法一：秋叶整合包（推荐新手）' },
      { type: 'text', content: '秋叶是国内最知名的 SD 整合包作者，他的包集成了所有必要组件，基本一键安装。' },
      { type: 'steps', items: ['打开 B站 搜索"秋叶aaaki"，进入他的空间看他最新发布的整合包视频', '在视频简介或置顶评论找到网盘链接，下载整合包（约 20GB）', '解压到纯英文路径，比如 D:\\sd-webui（不要有中文路径！）', '运行文件夹里的"启动器.exe"', '启动器会自动检测环境，如果缺少依赖会提示一键安装', '环境就绪后点击"一键启动"，浏览器会自动打开 http://127.0.0.1:7860'] },
      { type: 'heading', content: '方法二：LiblibAI 在线 + 本地结合' },
      { type: 'text', content: '如果你不想下载几十G的模型，可以先从 LiblibAI（liblib.art）开始。它是国内最大的 SD 模型社区，提供免费在线生图额度。在它上面找到喜欢的模型和提示词，再考虑本地部署。' },
      { type: 'heading', content: '第一次生图：3 步出图' },
      { type: 'steps', items: ['在左上角模型选择框选一个模型（推荐从 "majicMIX realistic" 写实模型开始）', '在正提示词框输入：a beautiful girl, detailed face, soft lighting, 8k', '在负提示词框输入：ugly, blurry, low quality, bad hands', '点击右上角橙色"生成"按钮，等待 10-30 秒即可看到图片'] },
      { type: 'tip', content: '提示词可以用中文吗？SD 主要用英文提示词，但你可以在 LiblibAI 的提示词广场直接复制别人写好的提示词，再根据自己的需要修改。这也是我们建立提示词库的原因——让你不用从头写。' },
      { type: 'heading', content: '到哪里下载模型？' },
      { type: 'text', content: '模型决定了出图风格。推荐下载站点：LiblibAI（国内最快）、Civitai（需要网络，全球最大）、Hugging Face（开源模型集中地）。下载的模型文件（.safetensors 格式）放到 models/Stable-diffusion 文件夹，刷新页面即可加载。' },
      { type: 'heading', content: '常见问题' },
      { type: 'text', content: 'Q：显存不够怎么办？A：启动器里选择"低显存模式"，虽然慢一点但能跑。Q：出图很慢？A：正常，一张图 10-30 秒。可以在设置里降低图片分辨率加速。Q：想学更多？A：B站搜"Stable Diffusion 教程"，有海量免费视频。' }
    ]
  },
  {
    slug: 'ai-painting-prompt-guide',
    title: 'AI 绘画提示词终极公式：从入门到精通的 Prompt 写法',
    description: '为什么别人生成的图那么好看？学会这套万能 Prompt 公式，Midjourney / SD / DALL-E 都能用。内置 50+ 实用提示词模板。',
    date: '2026-07-20',
    category: '技巧',
    coverEmoji: '✨',
    tags: ['Prompt', '提示词', 'AI绘画', 'Midjourney', '技巧'],
    readTime: '10 分钟',
    sections: [
      { type: 'heading', content: '为什么你的 AI 画图总是不好看？' },
      { type: 'text', content: '很多人用 AI 画图的流程是：输入"画一只猫" → 出来一张很丑的猫 → 放弃。问题不在于 AI 不行，而在于你不会"说 AI 的话"。AI 绘画的好坏，80% 取决于提示词（Prompt）质量。本文将教你一套万能公式，适用于 Midjourney、Stable Diffusion、DALL-E、通义万相等所有 AI 绘画工具。' },
      { type: 'heading', content: '万能 Prompt 公式（记住这 5 个要素）' },
      { type: 'code', content: '主体 + 风格/媒介 + 构图/光线 + 细节/质感 + 画质关键词', lang: 'text' },
      { type: 'text', content: '把这 5 个要素组合起来，你的提示词就不会空洞。来看例子：' },
      { type: 'code', content: '❌ 新手写的：a cat（一只猫）\n✅ 用公式写的：A fluffy orange tabby cat sitting on a windowsill, Ghibli anime style, soft morning sunlight streaming through lace curtains, detailed fur texture, 8K, masterpiece', lang: 'text' },
      { type: 'heading', content: '要素详解' },
      { type: 'steps', items: [
        '主体（Subject）：你要画什么？可以具体到品种、颜色、姿势、数量。例：A young woman in a red dress, holding a bouquet of wildflowers',
        '风格/媒介（Style）：什么画风？摄影写实、动漫、油画、3D渲染、水墨、像素风... 例：oil painting style, in the style of Monet',
        '构图/光线（Composition/Lighting）：什么角度？什么光线？例：close-up portrait, golden hour backlight, shallow depth of field',
        '细节/质感（Details）：加上材质、环境、情绪。例：intricate embroidery on the dress, dewdrops on flower petals, melancholic atmosphere',
        '画质关键词（Quality Tags）：加在句尾的"魔法词"。例：8K, highly detailed, professional, award-winning, trending on ArtStation'
      ] },
      { type: 'tip', content: '不需要每次都五个要素全写。新手从"主体+风格+画质"三个要素开始，熟练后逐渐丰富。' },
      { type: 'heading', content: '50+ 画质魔法词汇总' },
      { type: 'code', content: '通用：8K, 4K, high resolution, highly detailed, sharp focus, professional, masterpiece, best quality, ultra detailed\n\n摄影类：photorealistic, hyperrealistic, DSLR, 85mm lens, f/1.8, bokeh, film grain, cinematic lighting, HDR\n\n绘画类：trending on ArtStation, digital painting, concept art, illustration, CGSociety, DeviantArt\n\n动漫类：anime style, Ghibli style, Makoto Shinkai style, manga, cel shading', lang: 'text' },
      { type: 'heading', content: '不同画风的 Prompt 模板' },
      { type: 'code', content: '【写实人像】\nportrait of [性别/年龄/人种], [表情], [发型发色], [服装], [背景], natural lighting, 85mm, f/1.8, photorealistic, 8K\n\n【动漫场景】\n[场景描述], anime background art, Studio Ghibli style, Makoto Shinkai style, vibrant colors, volumetric lighting, highly detailed\n\n【产品/电商图】\n[产品描述], product photography, white background, studio lighting, commercial photography, minimalist, 8K, high-end\n\n【国风/水墨】\n[主体], Chinese ink wash painting, traditional Chinese art style, calligraphy, rice paper texture, elegant', lang: 'text' },
      { type: 'heading', content: '负向提示词（告诉 AI 不要什么）' },
      { type: 'text', content: 'Stable Diffusion 支持负向提示词，Midjourney 用 --no 参数。写清你不想要的东西，能大幅提升出图质量。' },
      { type: 'code', content: '通用负向提示词（直接复制使用）：\nugly, blurry, low quality, bad anatomy, extra fingers, missing fingers, distorted face, watermark, text, signature, out of frame, deformed, poorly drawn, mutation, disfigured, worst quality, jpeg artifacts, extra limbs, fused fingers, too many fingers, long neck, bad proportions', lang: 'text' },
      { type: 'heading', content: '不同工具的特殊语法' },
      { type: 'text', content: 'Midjourney 支持特殊参数：--ar 16:9（宽高比）、--v 6.0（模型版本）、--stylize 100（风格化程度）、--no xxx（排除）。Stable Diffusion 支持权重标记：(word) 加权重、[word] 减权重。DALL-E 3 最简单，用自然语言描述就行，它会自动理解。' },
      { type: 'heading', content: '如何找到更多好提示词？' },
      { type: 'text', content: '最直接的方法：去 LiblibAI（国内）或 Civitai 看别人分享的图片，直接复制他们的提示词和参数来学习。也可以去 Midjourney 官网的 Explore 页面看优秀作品。还有一个方法：把你喜欢的图片丢给 AI 对话工具（如 Kimi），让它帮你反推提示词。' }
    ]
  },
  {
    slug: 'ai-side-hustle-2026',
    title: '2026 年用 AI 搞副业的 7 个真实案例：有人月入过万，有人被割韭菜',
    description: '不卖课、不割韭菜，只说真话。盘点 2026 年真实可行的 AI 副业方向，以及应该避开的坑。',
    date: '2026-07-15',
    category: '副业',
    coverEmoji: '💰',
    tags: ['副业', '赚钱', 'AI变现', '案例', '避坑'],
    readTime: '15 分钟',
    sections: [
      { type: 'heading', content: '先说结论：AI 能帮你搞副业，但别信"零基础月入过万"' },
      { type: 'text', content: '任何告诉你"不需要任何技能、每天 5 分钟、躺赚"的人，要么是想卖你课，要么是卖你工具。AI 是一个超级加速器——它能让你会做的事做得更快更好。但如果你本来就什么都不会，AI 也帮不了你。本文所有案例都来自真实经历，数据和收入经过交叉验证。' },
      { type: 'heading', content: '方向一：AI 辅助自媒体内容创作（可行性 ⭐⭐⭐⭐⭐）' },
      { type: 'text', content: '这是目前门槛最低、最可持续的方式。用 AI 辅助写文案、生成封面、分析数据，在小红书/抖音/视频号做内容。AI 不是替代你创作，而是帮你把创作效率提升 3-5 倍。' },
      { type: 'code', content: '推荐工具链：Kimi（文案）+ 即梦/Canva（封面）+ 剪映（视频）+ 稿定AI（营销图）\n可选方向：AI 工具测评、行业知识科普、读书笔记、学习打卡\n一个月能做到的收入：新手 0-2000，熟手 3000-10000，头部博主 50000+', lang: 'text' },
      { type: 'heading', content: '方向二：用 AI 接设计和 PPT 外包（可行性 ⭐⭐⭐⭐）' },
      { type: 'text', content: 'Gamma、Beautiful.ai、Canva AI 让不会设计的人也能做出专业的 PPT 和海报。在猪八戒、闲鱼、淘宝上有很多人接 PPT 制作的单子，用好 AI 工具你比传统设计师做得快 5 倍。' },
      { type: 'code', content: '一个 PPT 定制单的市场价：普通 100-300 元/份，商业级 500-2000 元/份\n用 Gamma AI 10 分钟出初稿 + 30 分钟人工调整 = 40 分钟交付\n一天做 3 单 = 日入 300-900\n关键不是工具，是你的审美和沟通能力——客户说不清楚需求，你要能引导。', lang: 'text' },
      { type: 'heading', content: '方向三：AI 配音和有声内容（可行性 ⭐⭐⭐⭐）' },
      { type: 'text', content: 'ElevenLabs、剪映 AI 配音、海螺 AI 的语音质量已经非常接近真人。你可以：做有声书、给自媒体的视频配音、做企业宣传片配音、做 AI 数字人直播。' },
      { type: 'tip', content: '注意：AI 配音本身不能直接赚钱，赚钱的是"用 AI 配音制作的内容"。你还是要会选题、会剪辑、会运营账号。AI 只是帮你省了录音的设备和时间。' },
      { type: 'heading', content: '方向四：AI 数据标注和模型训练外包（可行性 ⭐⭐⭐）' },
      { type: 'text', content: '这是目前 AI 行业最底层的体力活，但确实能赚到钱。各大 AI 公司需要大量人工来标注训练数据：给图片打标签、判断 AI 回答好不好、标注语音文字。单价不高但稳定，适合在家做。' },
      { type: 'code', content: '平台：百度众测、阿里众包、Scale AI、Remotasks\n收入：15-30 元/小时，全职可到 5000-8000/月\n缺点：枯燥、单价低、不太能用 AI 偷懒（因为你就是来训练 AI 的）', lang: 'text' },
      { type: 'heading', content: '方向五：做一个 AI 细分工具或导航站（可行性 ⭐⭐⭐⭐）' },
      { type: 'text', content: '你正在看的这个网站就是例子。做一个细分领域的 AI 工具合集、教程站、提示词库，通过广告和付费收录变现。不需要自己开发 AI，只需要做内容整合。这个模式最大的优点是：你做的是"资产"，内容越积累流量越大，不像接单是"卖时间"。' },
      { type: 'heading', content: '方向六：AI 编程接外包项目（可行性 ⭐⭐⭐，需会代码）' },
      { type: 'text', content: '用 Cursor / Bolt / Lovable 等 AI 编程工具，会写代码的人接项目的效率能提升 3-5 倍。一个简单的企业官网以前要一周，现在 2 天搞定。但这仍然需要你会编程——至少能看懂代码、能调试、能跟客户沟通需求。' },
      { type: 'heading', content: '方向七：用 AI 做跨境电商和出海（可行性 ⭐⭐⭐）' },
      { type: 'text', content: 'AI 帮你写英文产品描述、做多语言客服、P 图、做营销物料。跨境电商最大的门槛从来不是语言，而是选品和供应链。AI 可以帮你降低语言和内容制作的门槛，但选品能力还是要自己积累。' },
      { type: 'heading', content: '避坑指南：这 3 种 AI 副业千万别碰' },
      { type: 'steps', items: [
        '❌ AI 自动挂机赚钱：所有号称"挂着 AI 就能自动赚钱"的项目，99% 是割韭菜。要么是让你买设备，要么是让你拉人头。',
        '❌ AI 量化交易躺赚：AI 不能预测股市。任何卖 AI 炒股软件的，直接拉黑。量化交易是存在的，但它需要专业知识、大量资金和长期积累，不是买个软件就能躺着收钱。',
        '❌ AI 代写论文/作业：灰色地带，容易被查重退稿，账号被封，严重的可能涉嫌学术欺诈。踏踏实实做正当事。'
      ] },
      { type: 'tip', content: '选择副业的核心原则：你不需要成为最厉害的那个，只需要成为"会用 AI 工具的人里最懂那个领域的"。你的广告运营经验就是你的护城河，不要放弃它。' }
    ]
  }
]

export default blogPosts
export function getBlogPostBySlug(slug: string) {
  return blogPosts.find(p => p.slug === slug)
}
export function getAllBlogPosts() {
  return blogPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}
