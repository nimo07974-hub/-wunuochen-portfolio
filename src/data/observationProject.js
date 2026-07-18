window.OBSERVATION_PROJECT = {
  title: "凝视者",
  englishTitle: "OBSERVATION",
  subtitle: "AI短剧试播 / AIGC Narrative Pilot",
  status: "三集试播概念验证",
  summary:
    "在一场被观众持续围观、投票和干预的生存直播中，两名身份成谜的男性被迫相遇。随着系统规则不断收紧，他们既要寻找逃离的方法，也必须判断彼此究竟是同伴、诱饵，还是直播的一部分。",
  tags: ["双男主", "悬疑生存", "直播叙事", "系统UI", "AI视频"],
  assets: {
    heroCover: "../public/images/observation/hero/hero-cover.png",
  },
  info: [
    { label: "项目类型", value: "AI短剧 / 双男主悬疑叙事" },
    { label: "项目规模", value: "三集试播，每集约1分钟" },
    { label: "项目性质", value: "课程项目 / AI视频叙事实验" },
    {
      label: "个人职责",
      value: "概念设定、剧情与分镜设计、AI视觉生成、系统UI设计、动效合成与后期剪辑",
    },
    { label: "主要工具", value: "即梦AI、可灵AI、After Effects、Photoshop、剪映 / Premiere Pro" },
    { label: "核心方向", value: "直播叙事、系统视觉、人物关系、短内容节奏、AI视频工作流" },
  ],
  episodes: [
    {
      id: "episode-01",
      episode: "EP 01",
      title: "第一集试播：进入直播",
      description: "建立异常空间、直播观察关系与K被观众推入危险选择的开端。",
      duration: "1:07",
      videoSrc: "../public/videos/observation/episode-01.mp4",
      posterSrc: "../public/images/observation/episodes/episode-01-poster.png",
      featured: true,
    },
    {
      id: "episode-02",
      episode: "EP 02",
      title: "第二集试播：系统干预",
      description: "直播系统进一步收紧规则，观众选择开始影响角色处境。",
      duration: "0:46",
      videoSrc: "../public/videos/observation/episode-02.mp4",
      posterSrc: "../public/images/observation/episodes/episode-02-poster.png",
      featured: false,
    },
    {
      id: "episode-03",
      episode: "EP 03",
      title: "第三集试播：绑定升级",
      description: "人物关系与系统规则发生叠加，试播以新的悬念收束。",
      duration: "1:05",
      videoSrc: "../public/videos/observation/episode-03.mp4",
      posterSrc: "../public/images/observation/episodes/episode-03-poster.png",
      featured: false,
    },
  ],
  conceptKeywords: [
    { number: "01", title: "被观看", text: "角色始终处于直播镜头和观众评价之中。" },
    { number: "02", title: "被干预", text: "观众投票和系统判定能够改变角色处境。" },
    { number: "03", title: "被绑定", text: "两位主角的利益与危险逐渐产生无法轻易解除的联系。" },
  ],
  keyframes: [
    {
      src: "../public/images/observation/keyframes/2ff41791-de60-4471-ab89-c9bb74d4689f.png",
      title: "01 空间建立",
      caption: "通过废弃走廊和监控视角建立封闭、危险的直播环境。",
    },
    {
      src: "../public/images/observation/keyframes/5ad5a0a6-bf58-4601-b32c-4a060388c824.png",
      title: "02 系统介入",
      caption: "系统提示和视觉警告打断人物行动，明确直播系统拥有控制权。",
    },
    {
      src: "../public/images/observation/keyframes/8b0a9b60-0961-432d-ba23-9ef40f1aac2e.png",
      title: "03 直播弹幕",
      caption: "弹幕和观众声音进入画面，使观看行为成为叙事压力。",
    },
    {
      src: "../public/images/observation/keyframes/910b19bf-195f-4679-a0a2-a6f70e223ecd.png",
      title: "04 人物相遇",
      caption: "两位主角在信息不对称的状态下接触，建立关系张力。",
    },
    {
      src: "../public/images/observation/keyframes/dc57450b-7121-4a1f-8397-9add15917235.png",
      title: "05 投票与倒计时",
      caption: "投票、倒计时或系统判定提高事件压力。",
    },
    {
      src: "../public/images/observation/keyframes/f86876ce-1501-4836-91cf-773b0f763ed5.png",
      title: "06 危险升级",
      caption: "以角色状态或新规则作为下一集悬念，推动观众继续观看。",
    },
  ],
  storyboard: [
    {
      src: "../public/images/observation/storyboard/分镜.png",
      title: "第一集分镜",
      caption: "用于确定人物登场、空间建立、系统UI出现节点和结尾钩子。",
    },
    {
      src: "../public/images/observation/storyboard/第二集分镜.PNG",
      title: "第二集重点分镜",
      caption: "围绕规则揭示与观众干预节奏进行镜头规划。",
    },
    {
      src: "../public/images/observation/storyboard/第三集分镜.PNG",
      title: "第三集重点分镜",
      caption: "梳理角色关系升级与试播悬念收束方式。",
    },
  ],
  uiGroups: [
    {
      title: "观看与弹幕",
      text: "直播画面、观众评论和观看数据共同建立被围观的压力。",
      images: [
        { src: "../public/images/observation/ui/直播.PNG", title: "直播主界面" },
        { src: "../public/images/observation/ui/弹幕.png", title: "弹幕系统" },
        { src: "../public/images/observation/ui/热搜榜.PNG", title: "热搜榜" },
      ],
    },
    {
      title: "投票与观众干预",
      text: "投票界面、进度和结果使观众选择成为剧情推进机制。",
      images: [{ src: "../public/images/observation/ui/投票结果.png", title: "投票结果" }],
    },
    {
      title: "系统判定与警告",
      text: "生存档案、危险警告和系统判定强化不可违抗的规则感。",
      images: [{ src: "../public/images/observation/ui/白鸦死亡档案.png", title: "白鸦死亡档案" }],
    },
  ],
  characters: [
    {
      name: "K",
      description: "克制、冷静，服装与状态设计偏向功能性和观察者气质。",
      images: [
        { src: "../public/images/observation/characters/K.PNG", title: "K 角色主视觉" },
        { src: "../public/images/observation/characters/K_三视图.PNG", title: "K 三视图" },
      ],
    },
    {
      name: "白鸦",
      description: "更具攻击性或神秘感，与K形成更强烈的视觉和关系冲突。",
      images: [
        { src: "../public/images/observation/characters/白鸦.PNG", title: "白鸦角色主视觉" },
        { src: "../public/images/observation/characters/白鸦_三视图.PNG", title: "白鸦三视图" },
      ],
    },
  ],
  environments: [
    { src: "../public/images/observation/environments/走廊.PNG", title: "废弃走廊" },
    { src: "../public/images/observation/environments/404房门.PNG", title: "404房门" },
    { src: "../public/images/observation/environments/储物间.png", title: "储物间" },
    { src: "../public/images/observation/environments/楼梯间.png", title: "楼梯间" },
    { src: "../public/images/observation/environments/13号公寓.PNG", title: "13号公寓" },
  ],
  workflow: [
    "故事概念与剧本",
    "分镜与镜头规划",
    "角色和场景视觉探索",
    "静态关键帧生成",
    "动态镜头生成",
    "人物与画面筛选",
    "系统UI设计与合成",
    "弹幕、字幕、音效与剪辑",
    "成片输出",
  ],
  humanTasks: [
    "故事方向",
    "人物关系",
    "分镜设计",
    "镜头选择",
    "结果筛选",
    "系统UI设计",
    "信息层级",
    "二次修改",
    "节奏控制",
    "后期合成与最终交付",
  ],
  process: [
    {
      src: "../public/images/observation/process/4601a442-1fbe-4cd3-9e76-468900b75e0d.png",
      title: "制作过程记录",
      caption: "展示镜头素材筛选、生成结果整理或合成阶段的工作过程。",
    },
    {
      src: "../public/images/observation/process/c94fd8a3-a4cc-4250-9ef6-cbf43c72f64e.png",
      title: "画面与UI合成",
      caption: "围绕直播界面、系统提示和人物画面进行二次合成。",
    },
    {
      src: "../public/images/observation/process/IMG_1061.PNG",
      title: "制作流程辅助图",
      caption: "用于补充说明素材管理、版本筛选或后期剪辑流程。",
    },
  ],
  strengths: [
    {
      number: "01",
      title: "系统化视觉包装",
      text: "将直播、投票、弹幕、警告、状态判定和监控画面整合为统一的叙事界面。",
    },
    {
      number: "02",
      title: "短内容叙事节奏",
      text: "在约一分钟内完成空间建立、规则揭示、人物登场、关系冲突和结尾钩子。",
    },
    {
      number: "03",
      title: "AI素材整合能力",
      text: "围绕固定人物和空间进行多镜头探索，并通过人工筛选、分镜约束和后期合成维持整体视觉语言。",
    },
  ],
};


