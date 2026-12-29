// 在这里维护题库。正确答案 answer 使用选项索引：0=A，1=B，2=C，3=D。
// 可直接替换示例题目，或继续添加题目。每题必须有 question、options（四项）和 answer。
const questionBank = [
  {
    question: "以下哪一项最符合“数字乐器”的基本特征？",
    options: [
      "只能通过键盘演奏的电子设备",
      "通过数字技术实现声音生成或控制的乐器系统",
      "只能播放预先录制声音的音箱",
      "必须连接互联网才能使用的乐器"
    ],
    answer: 1,
    explanation: "数字乐器可以通过数字技术实现声音生成、处理或控制，交互形式并不限于键盘。"
  },
  {
    question: "在网页中，负责描述页面结构的主要技术是？",
    options: ["CSS", "JavaScript", "HTML", "Python"],
    answer: 2,
    explanation: "HTML 用于组织网页内容和结构；CSS 负责呈现样式，JavaScript 负责交互逻辑。"
  },
  {
    question: "以下哪种做法最适合避免题目在一轮练习中重复出现？",
    options: [
      "每次都随机抽取整个题库",
      "记录本轮已抽取题目，抽完后再重新洗牌",
      "永远只抽取第一道题",
      "按题目文字长度排序"
    ],
    answer: 1,
    explanation: "使用不重复抽题队列，能保证一轮题库结束前每道题只出现一次。"
  },
  {
    question: "CSS 中，以下哪个属性通常用于设置元素的背景颜色？",
    options: ["font-size", "background-color", "text-align", "border-radius"],
    answer: 1,
    explanation: "background-color 用于设置元素背景颜色。"
  }
];
