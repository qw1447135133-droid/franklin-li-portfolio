const projects = [
 {
  id:"orbita",name:"金衡 Orbita",type:"加密舆情与策略研究平台",tags:["ai"],url:"https://orbita-info.com/",
  tagline:"加密舆情与量化策略研究",kicker:"FINTECH · AI",photo:"orbita.jpg",
  intro:"从市场舆情到量化策略，交易者需要判断一段收益究竟来自策略本身，还是市场整体上涨。我独立完成了平台的产品设计、全栈开发与上线。",
  body:[
   ["产品判断","我把市场快讯、情绪指标和行情放在同一时间线上，方便用户对照事件发生的时间和价格变化。"],
   ["策略评估","在回测框架里选用 BTC 现货作为基准。绩效面板同时展示超额收益、最大回撤、胜率和夏普比率，用户可以对比不同策略的收益与风险。"],
   ["实盘表现","BTC 混合反转策略的单策略真实交易收益率为 91.22%，最大回撤为 22.30%，夏普比率为 2.05。平台上线后为公司带来佣金收入。"]
  ],
  gallery:[["orbita.jpg","平台首页"],["market.png","市场分析"],["strategies.png","策略对比"]]
 },
 {
  id:"vecto",name:"Vecto",type:"自动化 KOL 流量平台",tags:["ai"],url:"https://www.vecto-ai.cn/",
  tagline:"人设化 Agent 与多账号内容运营",kicker:"AI AGENT · GROWTH",
  intro:"如何让同一个团队管理的多个账号拥有不同的表达风格？我独立设计并开发了 Vecto，让每个 KOL 人设都有自己的 Agent 和独立数据库。",
  body:[
   ["人设与记忆","将人设、选题偏好和表达风格分别维护，隔离创作上下文，避免账号之间相互干扰。"],
   ["内容增长","分析高流量 KOL 的选题与表达，提炼人设核心 Prompt。AI 生成的图文先进入草稿，由运营人员审核后发布，再按人设追踪浏览、点赞和评论。"],
   ["运营成果","结合内容表现持续调整人设与 Prompt。通过 Vecto 运营的单个 Threads 账号，5 天内累计获得 8.4 万次浏览。"]
  ],
  gallery:[["dashboard.png","人设看板"],["studio.png","图文审核"],["threads.jpg","账号浏览量"]]
 },
 {
  id:"story",name:"Agent驱动自动化创作平台",type:"短剧叙事世界模型原型",tags:["ai"],tagline:"多阶段创作编排与叙事状态记忆",kicker:"CREATIVE AI · PROTOTYPE",
  intro:"一个角色把钥匙交给别人以后，下一场还能直接开门吗？我从本体建模入手，为 Agent 驱动的短剧创作平台设计并实现了能记住剧情变化的世界模型原型。",
  body:[
   ["设计思路","角色、道具与事件构成叙事的基础。姐弟关系相对稳定，钥匙的持有关系却可以通过一次交接改变。续写需要同时保留这两类信息。"],
   ["原型实现","搭建 SQL 数据库与 Agent Harness，随剧情更新角色和道具的状态，将最新关系注入续写上下文，减少跨场景的人物行为冲突。"]
  ]
 },
 {
  id:"atlas",name:"Life Atlas",type:"生命科学图谱交互设计 Demo",tags:["design"],url:"https://qw1447135133-droid.github.io/life-atlas/",photo:"synbio.webp",
  tagline:"三维生命科学图谱与交互式生物图鉴",kicker:"3D · INTERACTION",
  intro:"这个前端设计 Demo 将我在产品动画中积累的镜头设计经验，用在了网页交互上。浏览者可以自己控制视角，选择想要观察的细节。",
  body:[
   ["空间探索","在生命图谱里，拖动、旋转和缩放三维模型，观察不同层次的空间关系。"],
   ["局部标注","在生物图鉴里，物种缩略图用来切换场景。点击画面上的标注，可以查看眼斑、耳廓与前掌等局部特征。"]
  ],
  gallery:[["life-atlas-motion.webp","首页动态演示"],["habitat.webp","生物图鉴"]],
  motion:{0:{kind:"animated",poster:"synbio.webp",credit:"动画来自 Life Atlas GitHub 仓库"}}
 },
 {
  id:"clinic",name:"美派 CRM",type:"医美客户管理聚合系统",tags:["product"],url:"https://aestpulse.com/",photo:"aestpulse.png",
  tagline:"连锁医美机构的 SaaS 管理平台",kicker:"B2B · SAAS",
  intro:"我为连锁医美机构独立完成产品设计、开发和上线，把会员预约、分店排程与总部权限管理整合到同一系统。",
  body:[
   ["门店协作","顾客在线选择服务项目与时段，门店团队根据排程提供服务。会员资料、服务记录与回访信息贯穿整个流程。"],
   ["企业与分销","梳理总部和分店的职责，按角色划分数据访问范围。企业可自定义会员端，分销商负责服务开通、管理员授权和续费。"]
  ],
  gallery:[["crm-home-quick.webp","首页动态演示"],["clinic.png","运营流程"]],
  motion:{0:{kind:"animated",poster:"crm-home-quick-poster.webp",credit:"会员预约与门店同步 · 约 6 秒循环"}}
 },
 {
  id:"bgi",name:"BGI Atlas",type:"时空组学互动研究展",tags:["design","ai"],url:"https://qw1447135133-droid.github.io/bgi-atlas/",sourceUrl:"https://github.com/qw1447135133-droid/bgi-atlas",photo:"bgi-cover.webp",
  tagline:"科研图谱交互与 3D DNA 展览",kicker:"SCIENCE · INTERACTION",
  intro:"我将六项时空组学研究整理成互动展屏，设计图谱浏览、局部放大和研究出处查阅体验，并用 3D DNA 场景串联展览。",
  body:[
   ["图谱交互","为小鼠、斑马鱼、果蝇等六项研究设计展签与切换流程。观众可对照透光和原色、缩放图像，并查看关联图版。"],
   ["三维展览","用 Three.js 构建沿无穷形路径延伸的 DNA 双螺旋，加入拖动旋转、扫描与重组动效。为低性能设备提供 Canvas 展示模式。"],
   ["资料来源","展览使用公开研究图谱，项目仓库列出了原图和论文出处。该作品为独立制作的互动展示。"]
  ],
  gallery:[["bgi-tour.webp","交互演示"],["bgi-fish.webp","斑马鱼图谱"],["bgi-leaf.webp","叶片图谱"],["bgi-dna.webp","DNA 全景"]],
  motion:{0:{kind:"animated",poster:"bgi-cover.webp",credit:"仓库交互演示 · 约 10 秒循环"}}
 }
];

const faq = [
 {q:"独立交付过哪些产品？",keys:["独立交付","独立","哪些产品","哪些项目","上线","案例","作品","全流程","全栈","项目","产品","ai"],a:"我独立完成了金衡 Orbita、Vecto 和美派 CRM 的产品设计、开发与上线。三个项目分别面向金融投研、内容运营和连锁医美。",target:"work"},
 {q:"Vecto 如何保持不同人设的风格？",keys:["vecto","人设","kol","8.4","流量","运营","threads","增长","prompt"],a:"每个人设都有独立的 Agent 和数据库。我根据高流量 KOL 的选题和表达方式提炼 Prompt，再结合不同账号的浏览与互动数据持续调整。一个 Threads 账号在 5 天内累计获得 8.4 万次浏览。",target:"vecto"},
 {q:"创作平台的 Agent 怎么记住剧情？",keys:["短剧","agent","本体","记忆","脚本","世界模型","叙事","harness","上下文","自动化创作"],a:"我把角色和道具建模为实体，让事件更新它们之间的关系。下一场续写会用到最新状态。你可以在项目里试试钥匙交接的例子。",target:"story"},
 {q:"怎样从三维动画转向 AI 产品？",keys:["动画","转型","转向","转行","三维","交互","3d","c4d","blender","atlas","设计"],a:"我曾用两年多的时间做产品动画，对镜头和空间关系的理解延续到了交互设计中。Life Atlas 的三维模型与图鉴标注就是一个例子。",target:"atlas"},
 {q:"做过哪些企业产品？",keys:["企业","to b","tob","b端","saas","crm","美派","医美","门店","权限"],a:"我为连锁医美机构独立交付了美派 CRM，涵盖总部权限、门店排程、会员预约和 SaaS 分销。在协创数据负责的 CreaFlow 则服务于企业自动化创作。",target:"clinic"},
 {q:"在峰云视界负责什么？",keys:["峰云视界","协创","creaflow","自动化创作"],a:"2025 年 11 月至 2026 年 4 月，我在协创数据技术股份有限公司（峰云视界）担任 AI 项目落地产品经理，负责企业自动化创作平台 CreaFlow 的设计与开发。",target:"experience"},
 {q:"现在的工作是什么？",keys:["工作","经历","履历","经验","目前","现在","现任","贝伯盈","貝伯盈","台湾","产品经理","职业"],a:"我目前在貝伯盈智慧運營有限公司担任技术型 AI 产品经理，面向内容运营团队与连锁门店，负责从需求分析到开发部署和版本迭代的全过程。",target:"experience"},
 {q:"Orbita 是什么项目？",keys:["orbita","交易","量化","投资","策略","实盘","回测","金衡","收益"],a:"金衡 Orbita 是我独立设计和开发的加密舆情与策略研究平台。我将 BTC 现货作为基准，让用户同时比较策略收益和风险。",target:"orbita"},
 {q:"常用哪些开发工具？",keys:["技能","工具","技术","开发","编程","vibe","代码","codex","claude","python","sql","java"],a:"我用 Figma 设计交互原型，用 Claude Code 和 Codex 辅助开发。前端以 HTML 为主，后端根据项目选择 Node.js、Python 或 Java，有些项目还搭建了 SQL 数据库。",target:"skills"},
 {q:"学的是什么专业？",keys:["教育","学历","大学","学校","毕业","专业","本科"],a:"我在南昌大学共青学院学习环境设计，2024 年 6 月本科毕业。",target:"about"},
 {q:"怎么联系你？",keys:["联系","电话","手机","邮箱","面试","杭州","地点","哪里","城市","位置"],a:"我目前在浙江杭州。可以通过邮箱 1447135133@qq.com 或手机 18057685515 联系我。",target:"contact"},
 {q:"怎样下载简历？",keys:["下载","简历","pdf","作品集"],a:"可选择一页的精简版，或带产品界面与项目介绍的三页作品集。两份都是 PDF 格式。",target:"downloads"},
 {q:"介绍一下自己",keys:["你好","你是谁","介绍","hi","hello","franklin","李侃烨","优势","个人"],a:"你好，我是李侃烨，现居杭州的技术型 AI 产品经理。我擅长 AI Agent 产品设计与独立交付，也有两年多三维产品动画经验。",target:"about"}
]
