const KEYWORD_REPLIES = [
  {
    keywords: ['发货', '物流', '快递', '多久到', '配送'],
    reply: '您好！下单后 24 小时内发货，一般 2-4 天送达。满 99 元包邮哦 🚚'
  },
  {
    keywords: ['退货', '退款', '换货', '退换'],
    reply: '支持 7 天无理由退换货，请保持商品完好。如需帮助请提供订单信息，我来协助您 🔄'
  },
  {
    keywords: ['优惠', '折扣', '券', '活动', '满减'],
    reply: '当前商城有「新人立减」和「第二件半价」活动！满 99 元还可包邮，快去商城逛逛吧 🎁'
  },
  {
    keywords: ['地址', '收货', '修改地址'],
    reply: '您可以在「商城 → 收货地址」中新增或修改地址，结算时会自动使用默认地址 📍'
  },
  {
    keywords: ['猫粮', '零食', '罐头', '吃什么'],
    reply: '我们精选了鸡胸肉条、金枪鱼罐头、冻干蛋黄等热销零食，天然无添加，猫咪超爱吃 🍗'
  },
  {
    keywords: ['玩具', '逗猫'],
    reply: '推荐电动逗猫棒和猫薄荷球，都是销量 TOP 好物！可以在商城「玩具」分类查看 🎾'
  },
  {
    keywords: ['你好', '您好', '在吗', '有人吗', 'hi', 'hello'],
    reply: '您好！我是猫世界客服小喵 🐱 有什么可以帮您的吗？'
  },
  {
    keywords: ['谢谢', '感谢', '好的', '明白了'],
    reply: '不客气！祝您和猫咪每天都开开心心的 💕 有问题随时找我~'
  }
]

const DEFAULT_REPLIES = [
  '收到啦！我已记录您的问题，稍后会有专人跟进处理 🐾',
  '好的，关于这个问题我建议您先看看商品详情页的说明，如需进一步帮助请告诉我具体商品名称~',
  '小喵正在帮您查询，请稍等片刻... 您也可以描述得更详细一些，我好更快帮到您 😊'
]

function getServiceReply(userMessage) {
  const text = (userMessage || '').toLowerCase()
  for (const item of KEYWORD_REPLIES) {
    if (item.keywords.some(kw => text.includes(kw.toLowerCase()))) {
      return item.reply
    }
  }
  return DEFAULT_REPLIES[Math.floor(Math.random() * DEFAULT_REPLIES.length)]
}

function formatChatTime(date) {
  const d = date || new Date()
  const h = String(d.getHours()).padStart(2, '0')
  const m = String(d.getMinutes()).padStart(2, '0')
  return `${h}:${m}`
}

function getWelcomeMessage() {
  return {
    id: 'welcome',
    type: 'service',
    content: '您好！我是猫世界客服小喵 🐱\n\n我可以帮您解答：\n· 发货与物流\n· 退换货政策\n· 优惠活动\n· 商品推荐\n\n请直接输入您的问题~',
    time: formatChatTime()
  }
}

module.exports = {
  getServiceReply,
  formatChatTime,
  getWelcomeMessage
}
