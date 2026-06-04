Component({
  data: {
    selected: 0,
    hidden: false,
    list: [
      {
        pagePath: '/pages/index/index',
        text: '猫百科',
        emoji: '📖',
        activeEmoji: '🐱'
      },
      {
        pagePath: '/pages/camera/camera',
        text: '识猫',
        emoji: '📷',
        activeEmoji: '📸',
        center: true
      },
      {
        pagePath: '/pages/mall/mall',
        text: '猫商城',
        emoji: '🛍️',
        activeEmoji: '🛒'
      }
    ]
  },

  methods: {
    switchTab(e) {
      const { index, path } = e.currentTarget.dataset
      wx.switchTab({ url: path })
      this.setData({ selected: index })
    }
  }
})
