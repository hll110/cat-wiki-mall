const { cats } = require('../../data/cats')

const resultGradients = [
  'linear-gradient(135deg, #FF9A76, #FFB4A2)',
  'linear-gradient(135deg, #FFD4A3, #FFE8C8)',
  'linear-gradient(135deg, #A8E6CF, #C8EDD8)',
  'linear-gradient(135deg, #FFB4A2, #FFCAB8)',
  'linear-gradient(135deg, #E8D4F0, #F5EDFA)',
]

Page({
  data: {
    imageSrc: '',
    identifying: false,
    result: null,
    otherResults: [],
    resultGradient: '',
    statusBarHeight: 44,
    navBarHeight: 100
  },

  onLoad() {
    const sysInfo = wx.getSystemInfoSync()
    const statusBarHeight = sysInfo.statusBarHeight || 44
    this.setData({
      statusBarHeight,
      navBarHeight: statusBarHeight + 60
    })
  },

  onShow() {
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 1 })
    }
  },

  takePhoto() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['camera'],
      camera: 'back',
      success: (res) => {
        this.setData({ imageSrc: res.tempFiles[0].tempFilePath })
      }
    })
  },

  chooseFromAlbum() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album'],
      success: (res) => {
        this.setData({ imageSrc: res.tempFiles[0].tempFilePath })
      }
    })
  },

  reselect() {
    this.setData({
      imageSrc: '',
      result: null,
      otherResults: [],
      resultGradient: ''
    })
  },

  identify() {
    this.setData({ identifying: true, result: null, otherResults: [] })

    wx.showLoading({ title: '识别中...' })

    setTimeout(() => {
      const shuffled = [...cats].sort(() => Math.random() - 0.5)
      const mainResult = shuffled[0]
      const confidence = Math.floor(Math.random() * 15) + 85

      const otherResults = shuffled.slice(1, 3).map(cat => ({
        ...cat,
        confidence: Math.floor(Math.random() * 30) + 50
      }))

      const gradientIdx = mainResult.id % resultGradients.length

      this.setData({
        identifying: false,
        result: { ...mainResult, confidence },
        otherResults,
        resultGradient: resultGradients[gradientIdx]
      })

      wx.hideLoading()
    }, 2000)
  },

  goDetail() {
    if (this.data.result) {
      wx.navigateTo({
        url: `/packageWiki/pages/detail/detail?id=${this.data.result.id}`
      })
    }
  },

  goDetailById(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/packageWiki/pages/detail/detail?id=${id}`
    })
  }
})
