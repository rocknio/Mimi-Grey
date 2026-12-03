import { DecorMeta, LevelData, WeatherMode } from '../types/game';

export const DECOR_LIST: DecorMeta[] = [
  {
    id: 'lamp',
    name: '恒温小暖灯',
    unlockLevel: 1,
    defaultX: 0.27,
    defaultY: 0.74,
    zone: 'floor',
    desc: '柔和恒温的暖黄小灯，守护小雏鸟的肠胃与好梦。',
  },
  {
    id: 'perch',
    name: '天然苹果木栖杆',
    unlockLevel: 2,
    defaultX: 0.72,
    defaultY: 0.72,
    zone: 'floor',
    desc: '洁净无螨的天然果木枝，磨爪又舒服。',
  },
  {
    id: 'plant',
    name: '清新空气绿植盆栽',
    unlockLevel: 3,
    defaultX: 0.19,
    defaultY: 0.79,
    zone: 'floor',
    desc: '翠绿无毒的安全小盆栽，让小窝空气更清新。',
  },
  {
    id: 'bowl',
    name: '手绘陶瓷食盆与清水碗',
    unlockLevel: 4,
    defaultX: 0.36,
    defaultY: 0.82,
    zone: 'floor',
    desc: '干净易清洗的双格陶瓷碗，时刻保持干爽卫生。',
  },
  {
    id: 'veggie',
    name: '彩色蔬果串挂饰',
    unlockLevel: 5,
    defaultX: 0.82,
    defaultY: 0.37,
    zone: 'hang',
    desc: '低脂健康的胡萝卜、西兰花与谷物串，边玩边吃。',
  },
  {
    id: 'chime',
    name: '窗边日光小风铃',
    unlockLevel: 6,
    defaultX: 0.31,
    defaultY: 0.24,
    zone: 'window',
    desc: '微风拂过会折射出淡淡星光与清脆叮咚声。',
  },
  {
    id: 'curtain',
    name: '窗台微风小纱帘',
    unlockLevel: 7,
    defaultX: 0.68,
    defaultY: 0.25,
    zone: 'window',
    desc: '轻盈透气的亚麻纱帘，留住微风与柔和天光。',
  },
  {
    id: 'fountain',
    name: '流动山泉小饮水器',
    unlockLevel: 8,
    defaultX: 0.77,
    defaultY: 0.8,
    zone: 'floor',
    desc: '源源不断的洁净清水，呵护灰宝宝的肾脏健康。',
  },
  {
    id: 'swing',
    name: '手编原木彩珠秋千',
    unlockLevel: 9,
    defaultX: 0.52,
    defaultY: 0.27,
    zone: 'hang',
    desc: '充满乐趣的啃咬木珠秋千，赶走无聊与小焦虑。',
  },
  {
    id: 'frame',
    name: '金色纪念相框',
    unlockLevel: 10,
    defaultX: 0.14,
    defaultY: 0.36,
    zone: 'wall',
    desc: '珍藏着蜜蜜与灰宝宝一路成长的温暖同框回忆。',
  },
];

export const WEATHER_OPTIONS: { id: WeatherMode; label: string; desc: string }[] = [
  { id: 'morning', label: '清晨', desc: '柔和晨光与清脆林间鸟鸣' },
  { id: 'afternoon', label: '午后', desc: '暖融日光与惬意微风' },
  { id: 'rain', label: '细雨', desc: '窗外绵绵细雨与安心小窝' },
  { id: 'sunset', label: '黄昏', desc: '蜜糖落日与橙粉晚霞' },
  { id: 'night', label: '星夜', desc: '静谧星空与温暖室内小灯' },
];

export const GROWTH_STAGES: { stage: number; label: string; subtitle: string }[] = [
  { stage: 0, label: '初生雏鸟', subtitle: '刚破壳的小绒球，等待温柔守护' },
  { stage: 1, label: '软萌小雏', subtitle: '肠胃舒畅，开始好奇张望世界' },
  { stage: 2, label: '洁净绒宝', subtitle: '小嘴与脚爪洁净光润，羽绒渐丰' },
  { stage: 3, label: '元气幼雏', subtitle: '呼吸平稳畅快，胸羽日渐齐整' },
  { stage: 4, label: '爱吃小宝', subtitle: '眼神清亮有神，爱主动低头啄食' },
  { stage: 5, label: '轻盈小雀', subtitle: '体态匀称健康，最爱在小窝蹦跳' },
  { stage: 6, label: '银羽少年', subtitle: '翼羽浮现非洲灰鹦鹉标志银鳞纹' },
  { stage: 7, label: '绯尾初现', subtitle: '尾羽悄然染上一抹柔和珊瑚红' },
  { stage: 8, label: '稳健健鸟', subtitle: '爪步有力，能优雅立于高枝栖杆' },
  { stage: 9, label: '舒心晴羽', subtitle: '情绪明朗丰盈，总爱歪头撒娇' },
  { stage: 10, label: '盛放灰宝', subtitle: '羽毛油亮、尾羽鲜红，已学会清脆开口说话' },
];

export const LEVELS: LevelData[] = [
  {
    id: 1,
    title: '守护雏鸟·治愈嗉囊炎',
    shortName: '治愈嗉囊炎',
    disease: '嗉囊炎',
    story: '刚出生不久的灰宝宝食欲变差，嗉囊鼓鼓胀胀、积食发酵，偶尔轻微呕吐、精神蔫蔫的。',
    symptomBadge: '嗉囊鼓胀 · 精神蔫蔫',
    symptomKey: 'crop',
    options: [
      {
        id: '1-correct',
        text: '暂停乱喂食、及时保温静养，科学冲洗护理加专用抑菌药物',
        isCorrect: true,
        icon: 'heart',
      },
      {
        id: '1-w1',
        text: '强行喂食大量粮食，让小鸟吃饱恢复体力',
        isCorrect: false,
        icon: 'warning',
      },
      {
        id: '1-w2',
        text: '直接喂人用肠胃药快速消炎',
        isCorrect: false,
        icon: 'pill',
      },
    ],
    passFeedback: '灰宝宝肠胃恢复，主动进食，元气满满！',
    mimiThanks: '谢谢你帮灰宝宝止住了难受，它终于肯吃东西啦，你真懂怎么照顾小宝宝！',
    mimiEncourage: '没关系没关系，我们再想想别的办法，灰宝宝还要靠你一起照顾呢！',
    scienceTip: '强行喂食会加重嗉囊负担；人用肠胃药对鹦鹉有毒，不能乱用。',
    growthTitle: '绒毛蓬松 · 元气满满',
    growthDesc: '小肚子平复舒服了，绒毛变得更蓬松柔软',
    rewardDecorId: 'lamp',
    rewardDecorName: '恒温小暖灯',
    healEffect: 'warmth',
  },
  {
    id: 2,
    title: '洁净羽毛·根除疥螨鳞皮病',
    shortName: '根除疥螨鳞皮病',
    disease: '疥螨鳞皮病',
    story: '灰宝宝的嘴巴、脚爪长出白色结痂硬皮，有点瘙痒，经常挠自己，羽毛黯淡无光。',
    symptomBadge: '嘴爪白痂 · 轻微瘙痒',
    symptomKey: 'mite',
    options: [
      {
        id: '2-correct',
        text: '专用鸟类驱虫护理，彻底消毒鸟笼栖杆',
        isCorrect: true,
        icon: 'sparkle',
      },
      {
        id: '2-w1',
        text: '用家用杀虫喷雾喷洒小鸟身体除螨',
        isCorrect: false,
        icon: 'warning',
      },
      {
        id: '2-w2',
        text: '用手强行抠掉表面结痂',
        isCorrect: false,
        icon: 'feather',
      },
    ],
    passFeedback: '螨虫彻底清除，灰宝宝羽毛顺滑干净！',
    mimiThanks: '你把灰宝宝的小脚丫和小嘴都照顾好了，它现在不再痒痒啦，多亏有你！',
    mimiEncourage: '别灰心，我们慢慢来，一定能帮灰宝宝把小疙瘩弄干净的！',
    scienceTip: '家用杀虫喷雾会让鹦鹉中毒；硬抠结痂会弄伤皮肤，造成二次感染。',
    growthTitle: '羽衣洁净 · 光润顺滑',
    growthDesc: '小嘴和小脚爪干干净净，浅灰羽毛更有光泽',
    rewardDecorId: 'perch',
    rewardDecorName: '天然苹果木栖杆',
    healEffect: 'bubbles',
  },
  {
    id: 3,
    title: '防护守护·抵御鹦鹉热',
    shortName: '抵御鹦鹉热',
    disease: '鹦鹉热',
    story: '灰宝宝精神萎靡、呼吸不畅，排泄异常，疑似感染衣原体鹦鹉热。',
    symptomBadge: '精神萎靡 · 呼吸不畅',
    symptomKey: 'fever',
    options: [
      {
        id: '3-correct',
        text: '立刻隔离静养，使用鸟类专用合规药物疗程治疗',
        isCorrect: true,
        icon: 'shield',
      },
      {
        id: '3-w1',
        text: '放任不管，开窗吹风自愈',
        isCorrect: false,
        icon: 'warning',
      },
      {
        id: '3-w2',
        text: '喂人类感冒药缓解症状',
        isCorrect: false,
        icon: 'pill',
      },
    ],
    passFeedback: '病毒彻底清除，灰宝宝呼吸顺畅，恢复活力！',
    mimiThanks: '你及时把灰宝宝保护起来，它终于不喘啦，谢谢你守住了我的小宝贝！',
    mimiEncourage: '不要紧，我们重新选一次，灰宝宝会好起来的，再试试好不好？',
    scienceTip: '鹦鹉热无法自愈，拖延会加重病情；人用感冒药对鹦鹉有剧毒。',
    growthTitle: '呼吸平稳 · 活力回归',
    growthDesc: '体型悄悄长高了一点，胸羽整齐精神',
    rewardDecorId: 'plant',
    rewardDecorName: '清新空气绿植盆栽',
    healEffect: 'breeze',
  },
  {
    id: 4,
    title: '口腔养护·治愈念珠菌真菌病',
    shortName: '治愈念珠菌真菌病',
    disease: '念珠菌真菌病',
    story: '灰宝宝口腔出现白斑、轻微流口水，不愿意进食，免疫力大幅下降。',
    symptomBadge: '口腔白斑 · 不愿进食',
    symptomKey: 'mouth',
    options: [
      {
        id: '4-correct',
        text: '改善笼舍干燥通风，使用专用抗真菌药物护理',
        isCorrect: true,
        icon: 'sun',
      },
      {
        id: '4-w1',
        text: '多喂水冲刷口腔即可痊愈',
        isCorrect: false,
        icon: 'droplet',
      },
      {
        id: '4-w2',
        text: '喂食甜食、水果滋养身体',
        isCorrect: false,
        icon: 'warning',
      },
    ],
    passFeedback: '真菌感染痊愈，小鸟主动啄食、状态稳定！',
    mimiThanks: '灰宝宝嘴里的白斑消下去了，又能开心啄谷子了，你的办法真管用！',
    mimiEncourage: '别着急，咱们换个方式照顾它，一定能把白斑治好的！',
    scienceTip: '清水无法杀灭真菌；甜食会滋生更多真菌，加重口腔感染。',
    growthTitle: '眸光清亮 · 胃口大开',
    growthDesc: '口腔舒爽，爱主动凑近小碗开心啄谷子',
    rewardDecorId: 'bowl',
    rewardDecorName: '手绘陶瓷食盆与清水碗',
    healEffect: 'sunbeam',
  },
  {
    id: 5,
    title: '科学饮食·改善脂肪肝肥胖症',
    shortName: '改善脂肪肝肥胖症',
    disease: '脂肪肝肥胖症',
    story: '长期喂食瓜子油料粮食，灰宝宝体态肥胖、精神慵懒，出现肝脏负担过重问题。',
    symptomBadge: '体态偏胖 · 精神慵懒',
    symptomKey: 'fatty',
    options: [
      {
        id: '5-correct',
        text: '调整食谱，减少高脂种子，搭配蔬菜谷物、增加活动',
        isCorrect: true,
        icon: 'leaf',
      },
      {
        id: '5-w1',
        text: '继续多喂瓜子零食，哄小鸟开心',
        isCorrect: false,
        icon: 'warning',
      },
      {
        id: '5-w2',
        text: '快速节食断食，帮助减肥',
        isCorrect: false,
        icon: 'pill',
      },
    ],
    passFeedback: '体态恢复健康，肝脏状态好转，活泼爱动！',
    mimiThanks: '现在灰宝宝蹦来蹦去轻快多啦，谢谢你帮它吃出健康身体！',
    mimiEncourage: '没关系，我们再调整一下食谱，慢慢就能让灰宝宝变健康！',
    scienceTip: '瓜子等高脂种子会加重脂肪肝；断食节食会损伤鹦鹉肝脏和肠胃。',
    growthTitle: '轻盈矫健 · 蹦跳欢快',
    growthDesc: '告别圆滚滚的负担，身姿轻巧又活泼',
    rewardDecorId: 'veggie',
    rewardDecorName: '彩色蔬果串挂饰',
    healEffect: 'leaves',
  },
  {
    id: 6,
    title: '健康筛查·防范喙羽症PBFD',
    shortName: '防范喙羽症PBFD',
    disease: '喙羽症 PBFD',
    story: '灰宝宝出现羽毛脱落、羽毛杂乱畸形，免疫力极低，存在病毒感染风险。',
    symptomBadge: '羽毛杂乱 · 免疫偏低',
    symptomKey: 'pbfd',
    options: [
      {
        id: '6-correct',
        text: '隔离养护、专业筛查，精细化静养护理，杜绝交叉感染',
        isCorrect: true,
        icon: 'shield',
      },
      {
        id: '6-w1',
        text: '修剪掉坏羽毛即可恢复',
        isCorrect: false,
        icon: 'feather',
      },
      {
        id: '6-w2',
        text: '和其他宠物近距离混养',
        isCorrect: false,
        icon: 'warning',
      },
    ],
    passFeedback: '病毒风险解除，羽毛慢慢新生，体质稳步提升！',
    mimiThanks: '灰宝宝长出新绒毛啦，谢谢你细心排查风险，把它护得好好的！',
    mimiEncourage: '别难过，我们再检查看看，好好照顾灰宝宝，它会慢慢好起来的！',
    scienceTip: '修剪坏羽毛无法根治病毒；混养会造成病毒交叉传染。',
    growthTitle: '银羽新生 · 鳞纹初绽',
    growthDesc: '翼羽边缘泛起非洲灰鹦鹉标志性的浅银鳞纹',
    rewardDecorId: 'chime',
    rewardDecorName: '窗边日光小风铃',
    healEffect: 'stars',
  },
  {
    id: 7,
    title: '呼吸净化·根治气囊螨',
    shortName: '根治气囊螨',
    disease: '气囊螨',
    story: '灰宝宝呼吸有轻微咔哒声，偶尔张嘴喘气，尾羽随呼吸摆动，环境粉尘导致气囊螨滋生。',
    symptomBadge: '呼吸咔哒 · 粉尘困扰',
    symptomKey: 'airway',
    options: [
      {
        id: '7-correct',
        text: '改善通风、清理笼舍粉尘，专用驱虫护理治疗',
        isCorrect: true,
        icon: 'sparkle',
      },
      {
        id: '7-w1',
        text: '密闭鸟笼保暖，减少通风',
        isCorrect: false,
        icon: 'warning',
      },
      {
        id: '7-w2',
        text: '频繁抓握小鸟，安抚情绪',
        isCorrect: false,
        icon: 'heart',
      },
    ],
    passFeedback: '呼吸彻底通畅，摆脱咳喘困扰！',
    mimiThanks: '现在灰宝宝呼吸清清爽爽，再也不咔咔喘气了，真的太谢谢你！',
    mimiEncourage: '我们再试一次，把笼子打扫干净，灰宝宝就不会难受啦！',
    scienceTip: '密闭环境会堆积粉尘，加重呼吸道螨虫；频繁抓握会让鹦鹉应激，呼吸困难加剧。',
    growthTitle: '绯尾初现 · 气定神闲',
    growthDesc: '尾羽透出一抹温柔的珊瑚红，呼吸清清爽爽',
    rewardDecorId: 'curtain',
    rewardDecorName: '窗台微风小纱帘',
    healEffect: 'mint',
  },
  {
    id: 8,
    title: '饮食调控·治愈痛风肾病',
    shortName: '治愈痛风肾病',
    disease: '痛风肾病',
    story: '饮水不足、饮食不当，灰宝宝出现尿酸沉积，轻微关节不适、代谢紊乱。',
    symptomBadge: '缺水代谢 · 关节不适',
    symptomKey: 'kidney',
    options: [
      {
        id: '8-correct',
        text: '充足洁净饮水，调整低蛋白饮食，专业护肾调理',
        isCorrect: true,
        icon: 'droplet',
      },
      {
        id: '8-w1',
        text: '大量喂食高蛋白粮食补身体',
        isCorrect: false,
        icon: 'warning',
      },
      {
        id: '8-w2',
        text: '忽略症状，等待自行恢复',
        isCorrect: false,
        icon: 'pill',
      },
    ],
    passFeedback: '代谢恢复正常，肾脏健康，彻底痊愈！',
    mimiThanks: '灰宝宝的小关节不疼啦，又能站在栖杆上跳来跳去，你帮了大忙！',
    mimiEncourage: '别灰心，我们调整饮食、多给它准备清水，慢慢就能养好肾脏！',
    scienceTip: '高蛋白食物会加重尿酸沉积；痛风肾病无法自行恢复，拖延会损伤脏器。',
    growthTitle: '爪步稳健 · 优雅立枝',
    growthDesc: '小脚丫充满力气，爱在高枝栖杆上轻盈跳跃',
    rewardDecorId: 'fountain',
    rewardDecorName: '流动山泉小饮水器',
    healEffect: 'water',
  },
  {
    id: 9,
    title: '心灵治愈·改善啄羽拔羽症',
    shortName: '改善啄羽拔羽症',
    disease: '啄羽拔羽症',
    story: '灰宝宝经常啄自己的羽毛，局部羽毛稀疏，情绪焦躁、无聊压抑。',
    symptomBadge: '轻啄羽毛 · 闷闷不乐',
    symptomKey: 'pluck',
    options: [
      {
        id: '9-correct',
        text: '排查皮肤健康，增加玩具互动、光照陪伴，安抚情绪',
        isCorrect: true,
        icon: 'sun',
      },
      {
        id: '9-w1',
        text: '打骂制止小鸟啄羽行为',
        isCorrect: false,
        icon: 'warning',
      },
      {
        id: '9-w2',
        text: '给小鸟套束缚装备强制禁止',
        isCorrect: false,
        icon: 'shield',
      },
    ],
    passFeedback: '情绪治愈，不再啄羽，羽毛逐渐丰盈漂亮！',
    mimiThanks: '灰宝宝不再咬自己羽毛啦，它心情好多了，谢谢你懂它的小情绪！',
    mimiEncourage: '没关系，我们多陪陪它，给它玩玩具，灰宝宝就不会烦闷啦！',
    scienceTip: '打骂会加重鹦鹉焦虑；束缚装备会造成外伤，加剧情绪问题。',
    growthTitle: '羽衣丰盈 · 晴朗爱笑',
    growthDesc: '心情如阳光般舒展，浑身羽毛丰盈蓬松',
    rewardDecorId: 'swing',
    rewardDecorName: '手编原木彩珠秋千',
    healEffect: 'rainbow',
  },
  {
    id: 10,
    title: '肠胃修护·解决PDD胃扩张病',
    shortName: '解决PDD胃扩张病',
    disease: 'PDD 胃扩张病',
    story: '灰宝宝持续消瘦、偶尔反流积食，肠胃消化停滞，体质虚弱。',
    symptomBadge: '体质偏瘦 · 消化停滞',
    symptomKey: 'pdd',
    options: [
      {
        id: '10-correct',
        text: '喂食易消化粮食，抗炎护胃、减少应激静养养护',
        isCorrect: true,
        icon: 'heart',
      },
      {
        id: '10-w1',
        text: '大量投喂硬粮补充营养',
        isCorrect: false,
        icon: 'warning',
      },
      {
        id: '10-w2',
        text: '频繁挪动鸟笼、打扰小鸟休息',
        isCorrect: false,
        icon: 'feather',
      },
    ],
    passFeedback: '肠胃功能完全修复，身体彻底康复！',
    mimiThanks: '灰宝宝终于长胖一点、有精神了，谢谢你陪我一路把它治好！',
    mimiEncourage: '别放弃，我们让灰宝宝安安静静养肠胃，慢慢就能恢复体力啦！',
    scienceTip: '硬粮会加重肠胃停滞；频繁打扰会让鹦鹉应激，阻碍肠胃恢复。',
    growthTitle: '成年盛放 · 羽亮绯尾',
    growthDesc: '完全康复成银羽油亮、尾羽鲜红的美丽灰宝宝',
    rewardDecorId: 'frame',
    rewardDecorName: '金色纪念相框',
    healEffect: 'golden',
  },
];

export function getLevelById(id: number): LevelData {
  return LEVELS.find((l) => l.id === id) || LEVELS[0];
}

export function getNextPendingLevelId(clearedLevels: number[]): number | null {
  for (let i = 1; i <= LEVELS.length; i++) {
    if (!clearedLevels.includes(i)) return i;
  }
  return null;
}

function murmurhash3_32(key: number, seed = 0): number {
  let h = seed >>> 0;
  let k = key >>> 0;
  k = Math.imul(k, 0xcc9e2d51);
  k = (k << 15) | (k >>> 17);
  k = Math.imul(k, 0x1b873593);
  h ^= k;
  h = (h << 13) | (h >>> 19);
  h = (Math.imul(h, 5) + 0xe6546b64) >>> 0;
  h ^= 4;
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b) >>> 0;
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35) >>> 0;
  h ^= h >>> 16;
  return h >>> 0;
}

export function seededShuffle<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  let s = (seed >>> 0) || 1;
  for (let i = arr.length - 1; i > 0; i--) {
    s = murmurhash3_32(s, i);
    const j = s % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}
