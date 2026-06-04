const app = getApp()

Page({
  data: {
    addresses: [],
    statusBarHeight: 44,
    navBarHeight: 100,
    selectMode: false
  },

  onLoad(options) {
    const sysInfo = wx.getSystemInfoSync()
    const statusBarHeight = sysInfo.statusBarHeight || 44
    this.setData({
      statusBarHeight,
      navBarHeight: statusBarHeight + 56,
      selectMode: options.select === '1'
    })
  },

  onShow() {
    const addresses = app.loadAddresses().map(item => ({
      ...item,
      fullAddress: app.formatAddress(item)
    }))
    this.setData({ addresses })
  },

  goAdd() {
    wx.navigateTo({ url: '/packageMall/pages/address-edit/address-edit' })
  },

  goEdit(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/packageMall/pages/address-edit/address-edit?id=${id}` })
  },

  setDefault(e) {
    const id = e.currentTarget.dataset.id
    app.setDefaultAddress(id)
    this.onShow()
    wx.showToast({ title: '已设为默认', icon: 'success' })
  },

  selectAddress(e) {
    if (!this.data.selectMode) return
    const id = e.currentTarget.dataset.id
    app.setDefaultAddress(id)
    wx.navigateBack()
  },

  deleteAddress(e) {
    const id = e.currentTarget.dataset.id
    const addr = app.getAddressById(id)
    wx.showModal({
      title: '删除地址',
      content: `确定删除「${addr.name}」的收货地址吗？`,
      confirmColor: '#6DBFA0',
      success: (res) => {
        if (res.confirm) {
          app.deleteAddress(id)
          this.onShow()
          wx.showToast({ title: '已删除', icon: 'none' })
        }
      }
    })
  },

  goBack() {
    wx.navigateBack({ delta: 1 })
  }
})
