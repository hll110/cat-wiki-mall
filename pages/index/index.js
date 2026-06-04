const { cats } = require('../../data/cats')
const app = getApp()

Page({
  data: {
    keyword: '',
    activeCategory: '',
    filteredCats: [],
    dailyCat: {},
    todayStr: '',
    totalBreeds: 0,
    shortHairCount: 0,
    longHairCount: 0,
    favCount: 0,
    listTitle: '🐱 全部品种',
    statusBarHeight: 44,
    navBarHeight: 100
  },

  onLoad() {
    const sysInfo = wx.getSystemInfoSync()
    const statusBarHeight = sysInfo.statusBarHeight || 44
    const navBarHeight = statusBarHeight + 60

    const today = new Date()
    const todayStr = `${today.getMonth() + 1}月${today.getDate()}日`
    const dailyCat = cats[app.globalData.dailyCatIndex || 0]

    const shortHairCount = cats.filter(c => c.coatType.includes('短毛')).length
    const longHairCount = cats.filter(c => c.coatType.includes('长毛')).length
    const hotCount = cats.filter(c => c.hot).length

    this.setData({
      statusBarHeight,
      navBarHeight,
      dailyCat,
      todayStr,
      totalBreeds: cats.length,
      shortHairCount,
      longHairCount,
      hotCount,
      favCount: app.globalData.favorites.length,
      filteredCats: cats
    })
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 0 })
    }
    this.setData({ favCount: app.globalData.favorites.length })
    if (this.data.activeCategory === 'favorites') {
      this.filterCats()
    }
  },

  onSearch(e) {
    const keyword = e.detail.value.trim()
    this.setData({ keyword })
    this.filterCats()
  },

  clearSearch() {
    this.setData({ keyword: '' })
    this.filterCats()
  },

  selectCategory(e) {
    const category = e.currentTarget.dataset.category
    this.setData({ activeCategory: category })
    this.filterCats()
  },

  filterCats() {
    const { keyword, activeCategory } = this.data
    let result = [...cats]
    let listTitle = '🐱 全部品种'

    if (keyword) {
      const kw = keyword.toLowerCase()
      result = result.filter(cat =>
        cat.name.toLowerCase().includes(kw) ||
        cat.alias.toLowerCase().includes(kw) ||
        cat.origin.toLowerCase().includes(kw) ||
        cat.tags.some(tag => tag.includes(kw))
      )
      listTitle = '🔍 搜索结果'
    }

    if (activeCategory) {
      if (activeCategory === '中国') {
        result = result.filter(cat => cat.origin.includes('中国'))
        listTitle = '🏮 中华田园猫'
      } else if (activeCategory === '大型') {
        result = result.filter(cat => cat.bodyType.includes('大型'))
        listTitle = '👑 大型猫咪'
      } else if (activeCategory === 'hot') {
        result = result.filter(cat => cat.hot)
        listTitle = '🔥 国内热门品种'
      } else if (activeCategory === 'favorites') {
        result = result.filter(cat => app.isFavorite(cat.id))
        listTitle = '❤️ 我的收藏'
      } else {
        result = result.filter(cat => cat.coatType.includes(activeCategory))
        listTitle = activeCategory === '短毛' ? '✨ 短毛品种' : '🌸 长毛品种'
      }
    }

    this.setData({ filteredCats: result, listTitle })
  },

  goDaily() {
    const { dailyCat } = this.data
    wx.navigateTo({
      url: `/packageWiki/pages/detail/detail?id=${dailyCat.id}`
    })
  },

  onShareAppMessage() {
    return {
      title: '猫世界 - 探索猫咪品种的奇妙世界',
      path: '/pages/index/index'
    }
  }
})
