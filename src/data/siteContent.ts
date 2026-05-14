export const navItems = [
  { label: "首页", href: "/" },
  { label: "代表项目", href: "/content" },
];

export const metrics = [
  {
    value: "1",
    label: "代表项目",
    note: "主项目围绕点餐、订单、运营后台和数据统计展开，适合作为面试时的核心展示。",
  },
  {
    value: "4",
    label: "页面截图",
    note: "保留登录、工作台、菜品和订单页面，让项目展示不只停留在文字层面。",
  },
  {
    value: "3",
    label: "能力重点",
    note: "重点放在业务理解、后端工程化和把项目讲清楚的表达能力。",
  },
];

export const features = [
  {
    icon: "layers",
    title: "我做的是能讲完整的项目",
    description:
      "不是只做几个接口练手，而是把用户下单、后台管理、订单流转和运营统计串成了完整链路。",
  },
  {
    icon: "spark",
    title: "我会把技术实现落到业务场景里",
    description:
      "项目里用到 Spring Boot、MyBatis、Redis、WebSocket、OSS 和支付能力，不是单列技术名词，而是对应真实业务问题。",
  },
  {
    icon: "grid",
    title: "我也重视展示和表达",
    description:
      "首页和作品页都按求职场景重整过，方便 HR 快速看懂项目定位，也方便面试时顺着页面往下讲。",
  },
] as const;

export const processSteps = [
  {
    icon: "compass",
    title: "先把项目定位说清楚",
    text: "首页先交代我的方向和代表项目，不绕弯子，让人一眼知道我主要做什么。",
  },
  {
    icon: "pulse",
    title: "再把能力落到页面内容里",
    text: "把技术栈、业务链路、页面截图和项目结果拆成清楚的模块，方便浏览，也方便面试展开。",
  },
  {
    icon: "note",
    title: "最后保留真实感",
    text: "不过度包装，不写空话，尽量用真实截图和具体描述把项目讲明白。",
  },
] as const;

export const portfolioHero = {
  eyebrow: "Featured Project",
  title: "餐序点餐平台",
  subtitle: "外卖业务管理系统｜基于 Spring Boot 的多模块点餐与运营管理项目",
  description:
    "这是我独立完成并整理成作品页的点餐项目，重点展示完整业务链路、后端工程能力和真实运行界面。页面里的内容更偏项目复盘，方便 HR 快速看懂，也方便面试时顺着往下讲。",
};

export const portfolioStats = [
  { label: "项目类型", value: "外卖业务管理系统" },
  { label: "项目结构", value: "Maven 多模块后端" },
  { label: "核心技术", value: "Spring Boot / MyBatis / Redis" },
  { label: "覆盖范围", value: "管理端 + 用户端" },
];

export const portfolioHighlights = [
  "覆盖登录、菜品、套餐、订单、工作台和报表等完整业务链路。",
  "后端采用 Maven 多模块拆分，结构清晰，适合面试时展开讲解。",
  "接入真实运行截图，让作品页不只是文字说明，而是能直接看到系统界面。",
];

export const portfolioSections = [
  {
    id: "overview",
    eyebrow: "项目概述",
    title: "这是一个能从下单讲到运营后台的完整项目",
    body:
      "餐序点餐平台围绕在线点餐、门店运营和后台管理展开，既有用户端下单链路，也有管理端的菜品、套餐、订单、员工和报表管理。我把它作为求职阶段的主展示项目，不是因为名字花哨，而是因为这类项目最能体现后端开发在真实业务里的拆分、联调和落地能力。",
    points: [
      "用户端和管理端都能独立演示，业务边界比较完整。",
      "项目重点不是单个接口，而是整条点餐和运营链路。",
      "适合作为 Java 后端求职时的主展示项目。",
    ],
    image: "/portfolio/screen-workbench-portfolio.png",
    alt: "餐序点餐平台工作台截图",
    caption: "工作台把订单、菜品和套餐概览放在一个入口里，适合先交代项目全貌。",
  },
  {
    id: "stack",
    eyebrow: "技术实现",
    title: "工程结构、缓存和实时提醒都做了完整落地",
    body:
      "项目后端采用 Maven 多模块拆分，围绕 controller、service、mapper、pojo 等层次组织代码。核心链路里接入了 JWT、Redis、WebSocket、OSS、微信支付和定时任务，不是只停留在配置层，而是结合登录鉴权、缓存、消息提醒和资源管理这些具体场景去完成实现与调试。",
    points: [
      "Spring Boot + MyBatis 负责接口设计和数据访问。",
      "Redis 用在菜品缓存、订单提醒等高频场景。",
      "WebSocket 用于来单提醒和实时消息推送。",
      "接入微信支付、OSS 和报表导出，补全业务闭环。",
    ],
    image: "/portfolio/screen-dishes-portfolio.png",
    alt: "餐序点餐平台菜品管理截图",
    caption: "菜品管理页能直接说明后台列表、上下架和基础维护流程已经跑通。",
  },
  {
    id: "flow",
    eyebrow: "业务链路",
    title: "用户端和管理端都能讲得清楚，也能对应到截图",
    body:
      "用户端可以完成分类浏览、菜品和套餐选择、购物车、地址簿、下单、支付和催单；管理端则覆盖员工登录、分类、菜品、套餐、订单、工作台统计和营业报表。这样整理后，项目在面试里不会只剩一句“我做了一个外卖系统”，而是能把每一段业务流程都对应到页面和实现细节上。",
    points: [
      "用户端：浏览、下单、支付、地址簿、催单。",
      "管理端：登录、菜品与套餐、订单、报表、员工管理。",
      "统计页面能把订单、营业额和运营数据串起来。",
    ],
    image: "/portfolio/screen-orders-portfolio.png",
    alt: "餐序点餐平台订单管理截图",
    caption: "订单管理页更能体现业务闭环，从下单到接单、查看和处理都能对应起来。",
  },
] as const;

export const portfolioNavItems = portfolioSections.map((section) => ({
  id: section.id,
  label: section.title,
}));

export const portfolioShots = [
  {
    title: "管理端登录页",
    caption: "后台登录入口，适合放在作品页里先建立系统印象，也能说明权限入口已经跑通。",
    image: "/portfolio/screen-login-portfolio.png",
  },
  {
    title: "管理端工作台",
    caption: "工作台页面适合说明项目的运营视角，以及订单、菜品和套餐概览能力。",
    image: "/portfolio/screen-workbench-portfolio.png",
  },
  {
    title: "菜品管理页面",
    caption: "真实业务列表页能更快看懂这个项目不是停留在接口层面，而是已经落到后台管理界面。",
    image: "/portfolio/screen-dishes-portfolio.png",
  },
  {
    title: "订单管理页面",
    caption: "订单页能把接单、查看、筛选和订单状态流转讲得更具体。",
    image: "/portfolio/screen-orders-portfolio.png",
  },
] as const;

export const portfolioRelatedCards = [
  {
    title: "还可以继续补充仓库与部署",
    text: "如果后面要继续完善求职材料，可以把 GitHub、部署地址和接口文档补进来，方便进一步核验项目完整度。",
  },
  {
    title: "也适合追加一张架构图",
    text: "后续可以再补一张简洁架构图，把模块拆分、缓存和实时消息的关系交代得更直观。",
  },
  {
    title: "现在已经够做面试开场",
    text: "这套页面已经能把项目定位、核心功能和实现深度讲清楚，足够作为面试中的代表项目入口。",
  },
] as const;
