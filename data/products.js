const products = [
  // 零食类
  {
    id: 101,
    name: '猫咪鸡胸肉条',
    category: 'snack',
    price: 29.9,
    originalPrice: 39.9,
    sales: 12580,
    emoji: '🍗',
    description: '纯鸡胸肉制作，无添加剂，高蛋白低脂肪',
    tags: ['热销', '纯天然']
  },
  {
    id: 102,
    name: '金枪鱼猫罐头',
    category: 'snack',
    price: 15.9,
    originalPrice: 19.9,
    sales: 8960,
    emoji: '🥫',
    description: '新鲜金枪鱼，浓郁汤汁，补充水分',
    tags: ['补水']
  },
  {
    id: 103,
    name: '冻干鹌鹑蛋黄',
    category: 'snack',
    price: 35.9,
    originalPrice: 45.9,
    sales: 6720,
    emoji: '🥚',
    description: '富含卵磷脂，美毛护肤，营养丰富',
    tags: ['美毛']
  },
  {
    id: 104,
    name: '猫咪薄荷饼干',
    category: 'snack',
    price: 19.9,
    originalPrice: 25.9,
    sales: 9340,
    emoji: '🍪',
    description: '添加猫薄荷成分，清新口气，助消化',
    tags: ['助消化']
  },
  {
    id: 105,
    name: '三文鱼冻干粒',
    category: 'snack',
    price: 42.9,
    originalPrice: 55.9,
    sales: 7850,
    emoji: '🐟',
    description: '深海三文鱼，富含Omega-3，美毛健体',
    tags: ['深海鱼', '美毛']
  },
  // 玩具类
  {
    id: 201,
    name: '电动逗猫棒',
    category: 'toy',
    price: 39.9,
    originalPrice: 59.9,
    sales: 15230,
    emoji: '🎣',
    description: '自动旋转，LED灯光，解放双手',
    tags: ['热销', '电动']
  },
  {
    id: 202,
    name: '猫隧道玩具',
    category: 'toy',
    price: 49.9,
    originalPrice: 69.9,
    sales: 8460,
    emoji: '🕳️',
    description: '可折叠设计，内置响纸，激发猫咪好奇心',
    tags: ['可折叠']
  },
  {
    id: 203,
    name: '猫薄荷球',
    category: 'toy',
    price: 12.9,
    originalPrice: 19.9,
    sales: 21350,
    emoji: '⚽',
    description: '天然猫薄荷，释放猫咪天性，减压神器',
    tags: ['热销', '减压']
  },
  {
    id: 204,
    name: '电动蝴蝶玩具',
    category: 'toy',
    price: 45.9,
    originalPrice: 59.9,
    sales: 6890,
    emoji: '🦋',
    description: '仿真蝴蝶飞舞，激发捕猎本能',
    tags: ['仿真']
  },
  {
    id: 205,
    name: '弹力球套装（6个）',
    category: 'toy',
    price: 18.9,
    originalPrice: 29.9,
    sales: 18760,
    emoji: '🎾',
    description: '多彩弹力球，高弹性不伤牙，套装更实惠',
    tags: ['套装']
  },
  // 用品类
  {
    id: 301,
    name: '瓦楞纸猫抓板',
    category: 'supply',
    price: 25.9,
    originalPrice: 35.9,
    sales: 23450,
    emoji: '📦',
    description: '高密度瓦楞纸，耐磨不掉渣，保护家具',
    tags: ['热销', '耐磨']
  },
  {
    id: 302,
    name: '自动饮水机',
    category: 'supply',
    price: 89.9,
    originalPrice: 129.9,
    sales: 11280,
    emoji: '💧',
    description: '循环过滤，静音设计，鼓励猫咪多喝水',
    tags: ['静音', '过滤']
  },
  {
    id: 303,
    name: '猫爬架豪华款',
    category: 'supply',
    price: 199.9,
    originalPrice: 299.9,
    sales: 5670,
    emoji: '🏗️',
    description: '多层设计，含猫窝、吊床、抓柱，满足攀爬需求',
    tags: ['多层', '豪华']
  },
  {
    id: 304,
    name: '可折叠猫砂盆',
    category: 'supply',
    price: 59.9,
    originalPrice: 79.9,
    sales: 14320,
    emoji: '🪣',
    description: '可折叠设计，方便清洁，半封闭防溅',
    tags: ['可折叠', '防溅']
  },
  {
    id: 305,
    name: '宠物梳毛手套',
    category: 'supply',
    price: 15.9,
    originalPrice: 22.9,
    sales: 19870,
    emoji: '🧤',
    description: '硅胶触点，轻松去浮毛，按摩两不误',
    tags: ['按摩', '去浮毛']
  }
]

module.exports = { products }
