const { products } = require('../../data/products')
const app = getApp()

const productBgs = [
  'linear-gradient(135deg, #FFE0CC, #FFCCBC)',
  'linear-gradient(135deg, #E3F2FD, #BBDEFB)',
  'linear-gradient(135deg, #E8F5E9, #C8E6C9)',
  'linear-gradient(135deg, #FFF3E0, #FFE0B2)',
]

const tabTitles = {
  all: '🔥 全部好物',
  snack: '🍗 猫咪零食',
  toy: '🎾 趣味玩具',
  supply: '🏠 必备用品'
}

Page({
  data: {
    activeTab: 'all',
    filteredProducts: [],
    cartCount: 0,
    productBgs,
    tabTitle: '🔥 全部好物',
    statusBarHeight: 44,
    navBarHeight: 100
  },

  onLoad() {
    const sysInfo = wx.getSystemInfoSync()
    const statusBarHeight = sysInfo.statusBarHeight || 44
    this.setData({
      statusBarHeight,
      navBarHeight: statusBarHeight + 60,
      filteredProducts: products
    })
  },

  onShow() {
    this.setData({ cartCount: app.getCartCount() })
  },

  switchTab(e) {
    const tab = e.currentTarget.dataset.tab
    let filtered = products
    if (tab !== 'all') {
      filtered = products.filter(p => p.category === tab)
    }
    this.setData({
      activeTab: tab,
      filteredProducts: filtered,
      tabTitle: tabTitles[tab] || '🔥 全部好物'
    })
  },

  addToCart(e) {
    const product = e.currentTarget.dataset.product
    app.addToCart(product)
    this.setData({ cartCount: app.getCartCount() })
  },

  goCart() {
    wx.navigateTo({ url: '/pages/cart/cart' })
  }
})
