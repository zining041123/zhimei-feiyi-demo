// ============================================================
// 演示数据（Mock Data）
// 说明：本项目前端演示时不依赖后端，此处内置与后端 DataInitializer
// 一致的真实种子数据（商品/视频/藏品/活动/帖子），保证页面"满内容"展示。
// 上线后如需对接真实后端，删除 main.js 中的 mock 拦截即可。
// ============================================================

export const products = [
  { id: 1, name: '满韵秀雅系列旗袍（香槟色款）', category: '服饰', price: 89, imageUrl: '/shop/manxiu-qipao-champagne.png', description: '满韵秀雅：满族刺绣底蕴与旗袍简约优雅的融合，香槟色丝光面料配花卉刺绣。', detail: '「满韵秀雅」四字融合满族刺绣的文化底蕴与旗袍的简约优雅。「满韵」点明设计灵感来自满族刺绣；「秀雅」概括旗袍风格，「雅」亦体现简约而不失优雅的设计。\n设计理念：将满族刺绣精髓融入旗袍，展现满族文化独特魅力；简约廓形兼顾传统韵味与现代时尚。\n适用场合：日常穿着或礼赠皆宜，兼具文化内涵与艺术价值。', sortOrder: 1 },
  { id: 2, name: '满韵秀雅系列旗袍（墨色款）', category: '服饰', price: 92, imageUrl: '/shop/manxiu-qipao-mo.png', description: '同款系列墨色缎面旗袍，蝶恋花与蝴蝶纹样，端庄华贵。', detail: '与「满韵秀雅」系列同源设计理念：以满族刺绣为核心，黑色缎面衬托粉紫花卉与蝴蝶刺绣，线条奔放、色彩饱和，适宜节庆与重要场合。', sortOrder: 2 },
  { id: 3, name: '智美非遗零钱包', category: '配件', price: 58, imageUrl: '/shop/zhimei-wallet.png', description: '传统满族刺绣技艺，动物与祥云等元素，层次生动。', detail: '技艺传承：采用传统满族刺绣技艺，历史悠久、民族特色鲜明，工艺独特。\n设计融合：融入动物、祥云等元素与满族刺绣技法，体现对自然的敬畏与热爱。', sortOrder: 3 },
  { id: 4, name: '满韵绣梦文创首饰套装', category: '首饰', price: 76, imageUrl: '/shop/manyun-xiumeng-set.png', description: '项链+耳环，蓝红刺绣图案与流苏，东方韵味。', detail: '设计理念：「满韵绣梦」致敬满族传统刺绣，将细腻绣艺与现代简约造型结合，保留文化精髓又符合当代审美。\n色彩搭配：项链与耳环绣有蓝、红等图案，和谐典雅；流苏点缀边缘。', sortOrder: 4 },
  { id: 5, name: '云岫春笺文创首饰（套装）', category: '首饰', price: 72, imageUrl: '/shop/yunxiu-chunjian-set.png', description: '柔粉、浅青与奶白配色，祥云刺绣，轻盈如春笺。', detail: '色彩搭配：以柔粉与浅青为核心，融合奶白基底，温柔高级，呼应「春笺」浪漫意境。\n灵感来源：「岫」为山峦，「云岫」即云雾缭绕之山，呼应祥云刺绣舒展柔和的形态。', sortOrder: 5 },
  { id: 6, name: '满绣山河文创手账本', category: '文具', price: 54, imageUrl: '/shop/manshan-notebook.png', description: '满族刺绣×手账文化，内页融入「满满」「绣绣」IP与绣纹。', detail: '灵感来源：设计灵感来自满族刺绣，将传统绣艺与现代手账文化结合。\n内页特色：内页创意呈现原创IP「满满」「绣绣」图样。', sortOrder: 6 },
  { id: 7, name: '刺绣纹样典藏钢笔', category: '文具', price: 68, imageUrl: '/shop/wenju-pen.png', description: '刺绣风格纹饰与木质笔饰结合的高端书写工具。', detail: '隶属「刺绣纹样文具」主题：将祥云、团寿、花卉等传统纹样以刺绣美学转译于笔身，适宜收藏与日常使用。', sortOrder: 7 },
  { id: 8, name: '刺绣纹样和纸胶带（IP系列）', category: '文具', price: 46, imageUrl: '/shop/wenju-tape.png', description: '锯齿边和纸胶带，满满绣绣IP与传统纹样组合。', detail: '刺绣纹样文具系列：本款和纸胶带采用经典锯齿边，图案融合传统花卉与「满满」「绣绣」等IP形象，色彩明快。', sortOrder: 8 },
  { id: 9, name: '锦海云章刺绣双肩包', category: '包包', price: 98, imageUrl: '/shop/jinhai-backpack.png', description: '米白帆布×海水江崖纹，团寿与回纹点缀，国潮大容量书包。', detail: '设计理念：取材锦州满族刺绣传统工艺与东方吉祥文化，以海水江崖纹为主体，搭配团寿纹、回纹。\n实用场景：校园大容量书包；通勤分层收纳；城市漫游与短途出行。', sortOrder: 9 },
  { id: 10, name: '满绣山河文创帆布包', category: '包包', price: 68, imageUrl: '/shop/canvas-tote.png', description: '黑色帆布×石榴果实刺绣，「以计为笔以绣续梦」。', detail: '文化底蕴：采用满族刺绣非遗元素，以「以计为笔以绣续梦」为理念。\n设计：黑色帆布耐用亲肤，刺绣点睛，实用与艺术兼备。', sortOrder: 10 },
  { id: 11, name: '云扇雅趣系列古扇（双扇礼盒）', category: '文创摆件', price: 92, imageUrl: '/shop/fan-zhe.png', description: '稚趣折扇与复古团扇同源锦州刺绣工艺，童趣与华贵并存。', detail: '设计理念：以锦州满族刺绣非遗工艺为内核，打造「童趣灵动」与「古典华贵」两把扇子，风格互补、理念同源。', sortOrder: 11 },
  { id: 12, name: '锦寓温居刺绣抱枕', category: '家居', price: 78, imageUrl: '/shop/pillow-crane.png', description: '祥云、瑞鹤与海水纹，守护与纳福寓意。', detail: '文化传承：提取祥云、瑞鹤、团寿、海水纹等吉祥符号，以现代手法植入家居单品。', sortOrder: 12 },
  { id: 13, name: '锦寓温居·满满绣绣毛绒公仔（积木趣味款）', category: '家居', price: 86, imageUrl: '/shop/plush-lego.png', description: '刺绣服饰+腹部积木舱，非遗美学与陪伴感。', detail: '同属「锦寓温居」系列：公仔传递「陪伴与快乐」的治愈能量。', sortOrder: 13 },
  { id: 14, name: '锦寓温居·双色刺绣陪伴玩偶', category: '家居', price: 72, imageUrl: '/shop/plush-bicolor.png', description: '粉蓝双色、「满满绣绣」形象，胸前一针一朵非遗之花。', detail: '锦寓温居系列家居玩偶：柔和马卡龙配色与胸前圆形刺绣花纹。', sortOrder: 14 },
  { id: 15, name: '满满绣绣乐高式积木人偶（双人套装）', category: '玩具', price: 98, imageUrl: '/shop/lego-figures.png', description: '非遗×潮玩：满族刺绣纹样与国风积木人偶双重体验。', detail: '设计理念：以锦州满族刺绣为核心设计语言，传统纹样与人物形象潮玩化。\n核心亮点：首次将经典纹样与积木人偶结合。', sortOrder: 15 },
  { id: 16, name: 'DIY刺绣材料包（入门款）', category: 'DIY材料包', price: 56, imageUrl: 'https://picsum.photos/seed/diy-kit/400/400', description: '刺绣图案书+多色线材+剪刀笔等工具，入门必备。', detail: '材料包内含精心准备的刺绣图案书，涵盖传统与现代创意图案。\n配备多种颜色线材与剪刀、笔等实用工具。', sortOrder: 16 },
]

export const videos = [
  { id: 1, title: '入门基础：认识满族刺绣的历史与针法', description: '带你了解锦州满族刺绣的起源与核心针法，适合零基础学习者', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', thumbnailUrl: '/banners/teach-thumb-1.png', duration: '08:32', sortOrder: 1 },
  { id: 2, title: '打籽绣技法详解', description: '详细讲解打籽绣的操作方法，包含手法示范与常见错误纠正', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', thumbnailUrl: '/banners/teach-thumb-2.png', duration: '12:45', sortOrder: 2 },
  { id: 3, title: '盘金绣入门教程', description: '满绣最华贵的技法——盘金绣，从工具准备到成品制作全程演示', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', thumbnailUrl: '/banners/teach-thumb-3.png', duration: '15:20', sortOrder: 3 },
  { id: 4, title: '满族刺绣纹样设计：从传统到现代', description: '如何将传统满绣纹样应用于现代设计，AI辅助纹样创新思路', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', thumbnailUrl: '/banners/teach-thumb-4.png', duration: '10:15', sortOrder: 4 },
  { id: 5, title: '山海有情，天辽地宁', description: '辽宁人文与自然风貌主题影像。', videoUrl: '/videos/learn.mp4', thumbnailUrl: '/banners/banner-teaching.png', duration: '宣传片', sortOrder: 5 },
]

export const collections = [
  { id: 1, name: '《鹧鸪天》No.1', series: '云上绣韵', description: '展翅鸟雀，金云花卉，满绣经典之作', imageUrl: '/banners/collection-card-1.png', detail: '作品中央是一只展翅飞翔的鸟，羽毛用白色和浅蓝色丝线绣成，姿态优美。背景布满云朵与花卉，边框采用紫色与金色几何图案，色彩和谐，针法精湛。', author: '夏丽云', sortOrder: 1 },
  { id: 2, name: '《鹧鸪天》No.2', series: '云上绣韵', description: '满绣传统吉祥纹样，工艺精湛', imageUrl: '/banners/collection-card-2.png', detail: '此系列第二件藏品，延续鹧鸪天系列的吉祥主题，展现满族自然崇拜与审美。', author: '夏丽云', sortOrder: 2 },
  { id: 3, name: '《绣韵江南》系列', series: '非遗数字展', description: '融合苏绣与满绣技法的数字艺术作品', imageUrl: '/banners/collection-card-3.png', detail: '将江南婉约与满绣豪放完美融合，数字化呈现传统纹样之美。', author: '智美非遗数字艺术团队', sortOrder: 3 },
]

export const activities = [
  { id: 1, title: '非遗新造物挑战赛', hashtag: '非遗新造物', description: '分享你用AI创作的非遗风格数字作品，展现传统与现代的融合之美', coverImage: 'https://picsum.photos/seed/act1/800/400', startDate: '2026-05-01', endDate: '2026-06-30' },
  { id: 2, title: '我的纹样故事', hashtag: '我的纹样故事', description: '分享一个你与刺绣纹样的故事，文字、图片、视频均可', coverImage: 'https://picsum.photos/seed/act2/800/400', startDate: '2026-05-01', endDate: '2026-05-31' },
]

export const posts = [
  { id: 1, userId: 2, authorNickname: '小小雨', authorAvatar: '', title: '杜鹃映云：我的第一幅满绣纹样', content: '终于用AI纹样生成器做出了属于自己的第一幅锦绣纹样！灵感来自家乡的杜鹃花和满族传统云纹，AI帮我生成了3个方案，我选了这款"杜鹃映云"。今天DIY材料包到了，第一次上手绣，针脚有点歪但好有成就感！大家看看我这个配色怎么样？', images: [], tags: 'AI纹样,DIY材料包', likeCount: 32, commentCount: 8, viewCount: 210, likedByMe: false, createdAt: '2026-05-10T09:30:00Z' },
  { id: 2, userId: 3, authorNickname: '1yaoo', authorAvatar: '', title: '打籽绣求助！籽总是打不圆怎么办？', content: '求教各位前辈！我在学"打籽绣"这个针法，AI老师的动画演示看了好几遍，但自己动手的时候籽总是打不圆，会散开。有没有什么小技巧？', images: [], tags: '打籽绣求助,技法学习', likeCount: 18, commentCount: 15, viewCount: 156, likedByMe: false, createdAt: '2026-05-11T14:20:00Z' },
  { id: 3, userId: 4, authorNickname: 'xllx', authorAvatar: '', title: '锦绣山河手账本 + 纸胶带 开箱！', content: '收到在智美商城买的"锦绣山河"手账本和刺绣纹样纸胶带！太美了舍不得用 纸胶带贴在手账本封面简直绝配，打算五一假期带着它去故宫盖章，顺便打卡满族文化展。有没有同好？', images: [], tags: '文创商城,开箱,手账', likeCount: 67, commentCount: 22, viewCount: 530, likedByMe: false, createdAt: '2026-05-08T11:00:00Z' },
  { id: 4, userId: 5, authorNickname: 'VR探绣人', authorAvatar: '', title: '清代织造坊VR体验太震撼了！', content: '刚体验完"清代织造坊"VR场景，太震撼了！AI导游带我看了皇帝龙袍的制作流程，还可以360度放大看缂丝细节。第一次这么直观理解"寸锦寸金"。', images: [], tags: 'VR体验,历史模块,缂丝', likeCount: 45, commentCount: 11, viewCount: 380, likedByMe: false, createdAt: '2026-05-12T16:45:00Z' },
  { id: 5, userId: 6, authorNickname: '纹样猎人', authorAvatar: '', title: '辽宁省博馆藏清代满绣枕顶——鹿鹤同春', content: '去辽宁省博物馆拍到了清代满族刺绣枕顶！这个"鹿鹤同春"纹样也太精致了，鹤的羽毛用了抢针绣，鹿角用了盘金绣。科技让文物活起来了。', images: [], tags: '博物馆打卡,鹿鹤同春,纹样解析', likeCount: 89, commentCount: 19, viewCount: 720, likedByMe: false, createdAt: '2026-05-06T10:10:00Z' },
  { id: 6, userId: 7, authorNickname: '魔小满', authorAvatar: '', title: '花三天绣完的帆布包，被路人夸了！', content: '花了三天绣完这个帆布包！AI纹样生成器设计的"生命树"加上我自己改的配色。第一次尝试满绣风格，虽然手被扎了好几次，但背上街被好几个人夸了！', images: [], tags: '创意工坊,帆布包,满绣', likeCount: 112, commentCount: 34, viewCount: 890, likedByMe: false, createdAt: '2026-05-04T08:30:00Z' },
  { id: 7, userId: 8, authorNickname: 'Su肉肉', authorAvatar: '', title: '冷知识：满绣蝴蝶纹=福叠，平台知识图谱绝了', content: '读历史模块发现一个冷知识：满族刺绣里"蝴蝶"纹样不是单纯因为好看，而是谐音"福叠"，寓意福气叠加。学习变得像探险一样！', images: [], tags: '历史模块,蝴蝶纹,知识图谱', likeCount: 74, commentCount: 28, viewCount: 610, likedByMe: false, createdAt: '2026-05-03T13:00:00Z' },
  { id: 8, userId: 9, authorNickname: '用户0829', authorAvatar: '', title: 'AI情绪板：春日·少女·侠气，一键生成设计稿', content: '创意工坊新功能——AI自动生成情绪板！我输入"春日·少女·侠气"三个词，AI给我推荐了粉绿渐变配色加浪花纹加改良旗袍版型。', images: [], tags: '创意工坊,情绪板,AI设计', likeCount: 56, commentCount: 17, viewCount: 445, likedByMe: false, createdAt: '2026-05-02T20:15:00Z' },
]
