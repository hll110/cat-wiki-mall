const { cats } = require('../../data/cats')

const resultGradients = [
  'linear-gradient(135deg, #FF7043, #FF8A80)',
  'linear-gradient(135deg, #FFB74D, #FFCC80)',
  'linear-gradient(135deg, #4FC3F7, #81D4FA)',
  'linear-gradient(135deg, #81C784, #A5D6A7)',
  'linear-gradient(135deg, #BA68C8, #CE93D8)',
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
        url: `/pages/detail/detail?id=${this.data.result.id}`
      })
    }
  },

  goDetailById(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/detail/detail?id=${id}`
    })
  }
})
