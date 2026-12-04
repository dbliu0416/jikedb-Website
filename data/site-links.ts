export type SiteLink = {
  name: string;
  descriptions: string[];
  href: string;
  /** 站外链接在搜索里会新开标签页 */
  external?: boolean;
};

export const toolLinks: SiteLink[] = [
  {
    name: "健身动作库",
    descriptions: ["1324 个健身动作，含 GIF 演示和中文分步教程"],
    href: "/tools/exercises",
    external: false,
  },
  {
    name: "ALL TO ALL在线格式转换",
    descriptions: ["致力于提供免费并且好用的在线转换服务。"],
    href: "https://www.alltoall.net/",
  },
  {
    name: "草料二维码",
    descriptions: [
      "国内专业二维码服务提供商,提供二维码生成,美化,印制,管理,统计等服务。",
    ],
    href: "https://cli.im/",
  },
  {
    name: "时间戳转换工具",
    descriptions: ["简单快捷的在线时间戳转换工具，支持秒级和毫秒级时间戳互转"],
    href: "https://time.six01.cn/",
  },
  {
    name: "帮小忙",
    descriptions: ["腾讯QQ浏览器在线工具箱"],
    href: "https://tool.browser.qq.com/",
  },
  {
    name: "时间戳在线转换工具",
    descriptions: ["Unix 时间戳、北京时间、毫秒/秒级时间戳在线转换"],
    href: "https://timehelp.cn/",
  },
  {
    name: "SO JSON在线工具",
    descriptions: ["为了提供优质的在线工具而创建"],
    href: "https://www.sojson.com/",
  },
  {
    name: "文叔叔",
    descriptions: [
      "文叔叔是一款可以将任意文件，简单、安全、极速传给你朋友的工具。",
    ],
    href: "https://www.wenshushu.cn/",
  },
  {
    name: "YouGetSignal",
    descriptions: ["YouGetSignal是一组网络工具，始于2007年9月底。"],
    href: "https://www.yougetsignal.com/zh/tools",
  },
];

export const aiLinks: SiteLink[] = [
  {
    name: "DeepSeek‑深度求索",
    descriptions: ["探索未至之境"],
    href: "https://chat.deepseek.com/",
  },
  {
    name: "豆包（字节跳动）",
    descriptions: ["工作新习惯，先让豆包干"],
    href: "https://www.doubao.com/",
  },
  {
    name: "通义千问（阿里）",
    descriptions: ["机器负责加班，人类负责生活"],
    href: "https://tongyi.aliyun.com/qianwen/",
  },
  {
    name: "Kimi（月之暗面 Moonshot）",
    descriptions: ["问点难的，让我多想一步"],
    href: "https://kimi.moonshot.cn/",
  },
  {
    name: "MiMo",
    descriptions: ["与你同行，探索智能的温度"],
    href: "https://aistudio.xiaomimimo.com/",
  },
  {
    name: "智谱清言 (GLM)",
    descriptions: ["思考，不止于答案"],
    href: "https://chatglm.cn/",
  },
  {
    name: "ChatGPT‑OpenAI(🌐科学上网)",
    descriptions: ["Benefit All Humanity, Never Harm"],
    href: "https://chatgpt.com/",
  },
  {
    name: "Claude‑Anthropic(🌐科学上网)",
    descriptions: ["Helpful, Harmless, Honest"],
    href: "https://claude.ai/",
  },
  {
    name: "Gemini‑谷歌(🌐科学上网)",
    descriptions: ["Organize & Empower, Responsibly"],
    href: "https://gemini.google.com/",
  },
  {
    name: "Grok‑xAI(🌐科学上网)",
    descriptions: ["Understand the Universe, Speak Unfiltered Truth"],
    href: "https://grok.x.ai/",
  },
];

export const entertainmentLinks: SiteLink[] = [
  {
    name: "IT之家",
    descriptions: ["IT之家，软媒旗下科技门户网站 - 爱科技，爱这里。"],
    href: "https://www.ithome.com/",
  },
  {
    name: "知乎",
    descriptions: ["有问题，就会有答案"],
    href: "https://www.zhihu.com/",
  },
  {
    name: "稀土掘金",
    descriptions: [
      "一个帮助开发者成长的社区",
      "Become a Better Developer by Sharing and Learning",
    ],
    href: "https://juejin.cn/",
  },
  {
    name: "菜鸟教程",
    descriptions: [
      "学的不仅是技术，更是梦想。",
      "让每一个热爱学习的人，都拥有改变世界的起点。",
    ],
    href: "https://www.runoob.com/",
  },
  {
    name: "科鱼社",
    descriptions: ["有趣有盼，不负生活热爱。"],
    href: "https://keyushe.com/",
  },
  {
    name: "每日一看",
    descriptions: ["每天10分钟，喂饱大脑，放松心情。"],
    href: "https://www.meiriyikan.com/",
  },
  {
    name: "中午吃什么",
    descriptions: ["随机解锁一个美食"],
    href: "https://chishenme.xyz/",
  },
  {
    name: "JavaScript 明星项目",
    descriptions: ["前端主流技术统计"],
    href: "https://risingstars.js.org/2025/zh",
  },
  {
    name: "OpenJDK",
    descriptions: ["Java 标准发源地"],
    href: "https://openjdk.org/projects/jdk/",
  },
  {
    name: "Java 官网文档",
    descriptions: ["Oracle 官方JDK"],
    href: "https://docs.oracle.com/en/java/javase/",
  },
  {
    name: "午後雨",
    descriptions: [
      "一个网络艺术实验，有来自196个国家的100万多人访问，贡献了超过12.5万条独立条目。",
    ],
    href: "https://gogoame.sumbioun.com/",
  },
  {
    name: "FreeNav 免费软件导航",
    descriptions: ["精选免费 / 开源软件导航。"],
    href: "https://freenav.net/",
  },
];
