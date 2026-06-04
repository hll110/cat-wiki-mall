const { products, enrichProduct } = require('../../utils/product')
const app = getApp()

const productBgs = [
  'linear-gradient(135deg, #D4F0E4, #B8E6D4)',
  'linear-gradient(135deg, #E4DCF5, #D0C4ED)',
  'linear-gradient(135deg, #E8F5EE, #C8E8DA)',
  'linear-gradient(135deg, #F0EBFA, #DDD0F0)',
]

const tabTitles = {
  all: '✨ 全部好物',
  snack: '🍗 猫咪零食',
  toy: '🎾 趣味玩具',
  supply: '🏠 必备用品'
}

const categories = [
  { key: 'all', label: '全部', emoji: '✨' },
  { key: 'snack', label: '零食', emoji: '🍗' },
  { key: 'toy', label: '玩具', emoji: '🎾' },
  { key: 'supply', label: '用品', emoji: '🏠' }
]

const sortOptions = [
  { key: 'default', label: '综合' },
  { key: 'sales', label: '销量' },
  { key: 'priceAsc', label: '价格↑' },
  { key: 'priceDesc', label: '价格↓' }
]

function sortProducts(list, sortKey) {
  const sorted = [...list]
  switch (sortKey) {
    case 'sales':
      return sorted.sort((a, b) => b.sales - a.sales)
    case 'priceAsc':
      return sorted.sort((a, b) => a.price - b.price)
    case 'priceDesc':
      return sorted.sort((a, b) => b.price - a.price)
    default:
      return sorted
  }
}

function filterProducts(keyword, category, sortKey) {
  let result = products.map(enrichProduct)

  if (category && category !== 'all') {
    result = result.filter(p => p.category === category)
  }

  if (keyword) {
    const kw = keyword.toLowerCase()
    result = result.filter(p =>
      p.name.toLowerCase().includes(kw) ||
      p.description.toLowerCase().includes(kw) ||
      p.tags.some(tag => tag.includes(keyword))
    )
  }

  return sortProducts(result, sortKey)
}

function computeLayout(sysInfo) {
  const windowWidth = sysInfo.windowWidth || 375
  const windowHeight = sysInfo.windowHeight || 667
  const safeArea = sysInfo.safeArea || {}
  const safeBottom = sysInfo.screenHeight - (safeArea.bottom || sysInfo.screenHeight)

  let gridColumns = 2
  let pagePadding = 30
  let hotCardWidth = 200
  let categorySize = 96
  let headerBodyHeight = 132

  if (windowWidth >= 768) {
    gridColumns = 4
    pagePadding = 48
    hotCardWidth = 240
    categorySize = 108
  } else if (windowWidth >= 500) {
    gridColumns = 3
    pagePadding = 40
    hotCardWidth = 220
    categorySize = 100
  } else if (windowWidth <= 320) {
    pagePadding = 20
    hotCardWidth = 180
    categorySize = 84
    headerBodyHeight = 120
  }

  const pxToRpx = 750 / windowWidth
  const safeBottomRpx = Math.ceil(safeBottom * pxToRpx)
  const cartFloatBottom = 180 + safeBottomRpx

  return {
    gridColumns,
    pagePadding,
    hotCardWidth,
    categorySize,
    cartFloatBottom,
    headerBodyHeight,
    isWide: windowWidth >= 500,
    isCompact: windowWidth <= 320,
    scrollHeight: windowHeight
  }
}

Page({
  data: {
    activeTab: 'all',
    activeSort: 'default',
    keyword: '',
    filteredProducts: [],
    hotProducts: [],
    cartCount: 0,
    productBgs,
    categories,
    sortOptions,
    tabTitle: '✨ 全部好物',
    statusBarHeight: 44,
    navBarHeight: 176,
    showHotSection: true,
    gridColumns: 2,
    pagePadding: 30,
    hotCardWidth: 200,
    categorySize: 96,
    cartFloatBottom: 200,
    headerBodyHeight: 132,
    isWide: false,
    isCompact: false,
    scrollHeight: 667,
    addressSummary: '添加地址'
  },

  onLoad() {
    this.initLayout()
    const enriched = products.map(enrichProduct)
    const hotProducts = sortProducts(enriched, 'sales').slice(0, 6)

    this.setData({
      filteredProducts: enriched,
      hotProducts
    })
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 2 })
    }
    this.setData({
      cartCount: app.getCartCount(),
      addressSummary: this.getAddressSummary()
    })
  },

  getAddressSummary() {
    const addr = app.getDefaultAddress()
    if (!addr) return '添加地址'
    return `${addr.name} · ${addr.city}`
  },

  onResize() {
    this.initLayout()
  },

  initLayout() {
    const sysInfo = wx.getSystemInfoSync()
    const statusBarHeight = sysInfo.statusBarHeight || 44
    const layout = computeLayout(sysInfo)

    this.setData({
      statusBarHeight,
      navBarHeight: statusBarHeight + layout.headerBodyHeight,
      ...layout
    })
  },

  refreshList() {
    const { keyword, activeTab, activeSort } = this.data
    const filteredProducts = filterProducts(keyword, activeTab, activeSort)
    this.setData({
      filteredProducts,
      showHotSection: !keyword && activeTab === 'all' && activeSort === 'default'
    })
  },

  onSearch(e) {
    this.setData({ keyword: e.detail.value.trim() })
    this.refreshList()
  },

  clearSearch() {
    this.setData({ keyword: '' })
    this.refreshList()
  },

  switchTab(e) {
    const tab = e.currentTarget.dataset.tab
    this.setData({
      activeTab: tab,
      tabTitle: tabTitles[tab] || '✨ 全部好物'
    })
    this.refreshList()
  },

  switchSort(e) {
    const sort = e.currentTarget.dataset.sort
    this.setData({ activeSort: sort })
    this.refreshList()
  },

  goProductDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/packageMall/pages/product-detail/product-detail?id=${id}` })
  },

  addToCart(e) {
    const product = e.currentTarget.dataset.product
    app.addToCart(product)
    this.setData({ cartCount: app.getCartCount() })
    wx.vibrateShort({ type: 'light' })
  },

  goCart() {
    wx.navigateTo({ url: '/packageMall/pages/cart/cart' })
  },

  goAddress() {
    wx.navigateTo({ url: '/packageMall/pages/address/address' })
  },

  goService() {
    wx.navigateTo({ url: '/packageMall/pages/service/service' })
  },

  onShareAppMessage() {
    return {
      title: '猫世界商城 - 精选猫咪好物',
      path: '/pages/mall/mall'
    }
  }
})
