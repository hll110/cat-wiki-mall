const { cats } = require('../../../data/cats')
const app = getApp()

const heroGradients = [
  'linear-gradient(135deg, #FF9A76, #FFB4A2, #FFCAB8)',
  'linear-gradient(135deg, #FFB74D, #FFCC80, #FFE0B2)',
  'linear-gradient(135deg, #4FC3F7, #81D4FA, #B3E5FC)',
  'linear-gradient(135deg, #81C784, #A5D6A7, #C8E6C9)',
  'linear-gradient(135deg, #BA68C8, #CE93D8, #E1BEE7)',
  'linear-gradient(135deg, #4DB6AC, #80CBC4, #B2DFDB)',
]

const colorMap = [
  '#7986CB', '#90A4AE', '#B8A090', '#FF8A65',
  '#E57373', '#81C784', '#64B5F6', '#FFD54F'
]

Page({
  data: {
    cat: {},
    isFav: false,
    activeTab: 0,
    heroGradient: '',
    colorMap: [],
    statusBarHeight: 44
  },

  onLoad(options) {
    const sysInfo = wx.getSystemInfoSync()
    const statusBarHeight = sysInfo.statusBarHeight || 44

    const id = parseInt(options.id)
    const cat = cats.find(c => c.id === id)
    if (cat) {
      const gradientIdx = cat.id % heroGradients.length
      this.setData({
        cat,
        statusBarHeight,
        isFav: app.isFavorite(id),
        heroGradient: heroGradients[gradientIdx],
        colorMap: colorMap.slice(0, cat.colors.length)
      })
      wx.setNavigationBarTitle({ title: cat.name })
    }
  },

  switchTab(e) {
    const tab = parseInt(e.currentTarget.dataset.tab)
    this.setData({ activeTab: tab })
  },

  toggleFav() {
    const { cat } = this.data
    const isFav = app.toggleFavorite(cat.id)
    this.setData({ isFav })
  },

  goBack() {
    wx.navigateBack({ delta: 1 })
  },

  onShareAppMessage() {
    const { cat } = this.data
    return {
      title: `来认识一下${cat.name}吧！`,
      path: `/packageWiki/pages/detail/detail?id=${cat.id}`
    }
  }
})
