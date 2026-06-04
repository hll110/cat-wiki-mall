const { products } = require('../../data/products')
const app = getApp()

const itemBgs = [
  'linear-gradient(135deg, #FFE8DC, #FFD4C4)',
  'linear-gradient(135deg, #E3F2FD, #BBDEFB)',
  'linear-gradient(135deg, #E8F5E9, #C8E6C9)',
  'linear-gradient(135deg, #FFF3E0, #FFE0B2)',
]

Page({
  data: {
    cart: [],
    allChecked: false,
    totalPrice: '0.00',
    savedPrice: '0.00',
    totalCount: 0,
    isEditing: false,
    recommendProducts: [],
    itemBgs,
    statusBarHeight: 44,
    navBarHeight: 100,
    defaultAddress: null,
    addressText: ''
  },

  onLoad() {
    const sysInfo = wx.getSystemInfoSync()
    const statusBarHeight = sysInfo.statusBarHeight || 44
    this.setData({
      statusBarHeight,
      navBarHeight: statusBarHeight + 56
    })
  },

  onShow() {
    this.loadCart()
    this.loadRecommend()
    this.loadAddress()
  },

  loadAddress() {
    app.loadAddresses()
    const defaultAddress = app.getDefaultAddress()
    this.setData({
      defaultAddress,
      addressText: defaultAddress ? app.formatAddress(defaultAddress) : ''
    })
  },

  loadCart() {
    const cart = app.globalData.cart.map(item => ({
      ...item,
      checked: true
    }))
    this.setData({ cart, isEditing: false })
    this.calcTotal()
  },

  loadRecommend() {
    const cartIds = app.globalData.cart.map(item => item.id)
    const recommend = products.filter(p => !cartIds.includes(p.id)).slice(0, 6)
    this.setData({ recommendProducts: recommend })
  },

  toggleCheck(e) {
    const index = e.currentTarget.dataset.index
    const key = `cart[${index}].checked`
    this.setData({ [key]: !this.data.cart[index].checked })
    this.calcTotal()
  },

  toggleSelectAll() {
    const allChecked = !this.data.allChecked
    const cart = this.data.cart.map(item => ({
      ...item,
      checked: allChecked
    }))
    this.setData({ cart, allChecked })
    this.calcTotal()
  },

  toggleEdit() {
    this.setData({ isEditing: !this.data.isEditing })
  },

  increaseQty(e) {
    const index = e.currentTarget.dataset.index
    const item = this.data.cart[index]
    const newQty = item.quantity + 1
    this.setData({ [`cart[${index}].quantity`]: newQty })
    app.updateCartQuantity(item.id, newQty)
    this.calcTotal()
  },

  decreaseQty(e) {
    const index = e.currentTarget.dataset.index
    const item = this.data.cart[index]
    if (item.quantity <= 1) {
      this.removeItem(e)
      return
    }
    const newQty = item.quantity - 1
    this.setData({ [`cart[${index}].quantity`]: newQty })
    app.updateCartQuantity(item.id, newQty)
    this.calcTotal()
  },

  removeItem(e) {
    const index = e.currentTarget.dataset.index
    const item = this.data.cart[index]
    wx.showModal({
      title: '提示',
      content: `确定要删除"${item.name}"吗？`,
      confirmColor: '#FF9A76',
      success: (res) => {
        if (res.confirm) {
          app.removeFromCart(item.id)
          this.loadCart()
          this.loadRecommend()
        }
      }
    })
  },

  addRecommend(e) {
    const product = e.currentTarget.dataset.product
    app.addToCart(product)
    this.loadCart()
    this.loadRecommend()
  },

  calcTotal() {
    const { cart } = this.data
    let totalPrice = 0
    let savedPrice = 0
    let totalCount = 0
    let allChecked = cart.length > 0

    cart.forEach(item => {
      if (item.checked) {
        totalPrice += item.price * item.quantity
        if (item.originalPrice > item.price) {
          savedPrice += (item.originalPrice - item.price) * item.quantity
        }
        totalCount += item.quantity
      } else {
        allChecked = false
      }
    })

    this.setData({
      totalPrice: totalPrice.toFixed(2),
      savedPrice: savedPrice.toFixed(2),
      totalCount,
      allChecked
    })
  },

  checkout() {
    const { totalCount, totalPrice, defaultAddress } = this.data
    if (totalCount === 0) {
      wx.showToast({ title: '请选择商品', icon: 'none' })
      return
    }
    if (!defaultAddress) {
      wx.showModal({
        title: '请先填写收货地址',
        content: '结算前需要添加收货地址，方便我们为您发货',
        confirmText: '去添加',
        confirmColor: '#6DBFA0',
        success: (res) => {
          if (res.confirm) this.goAddress()
        }
      })
      return
    }

    const addrLine = `${defaultAddress.name} ${defaultAddress.phone}\n${this.data.addressText}`
    wx.showModal({
      title: '确认下单',
      content: `收货信息：\n${addrLine}\n\n共${totalCount}件商品，合计¥${totalPrice}`,
      confirmText: '确认支付',
      confirmColor: '#6DBFA0',
      success: (res) => {
        if (res.confirm) {
          wx.showModal({
            title: '下单成功',
            content: `订单已提交！\n我们将发货至：${defaultAddress.name}（${defaultAddress.phone}）\n感谢您的购买 🐱`,
            confirmText: '好的',
            confirmColor: '#6DBFA0',
            showCancel: false,
            success: () => {
              const remaining = this.data.cart.filter(item => !item.checked)
              app.globalData.cart = remaining
              app.saveCart()
              this.loadCart()
              this.loadRecommend()
            }
          })
        }
      }
    })
  },

  goAddress() {
    wx.navigateTo({ url: '/packageMall/pages/address/address?select=1' })
  },

  goService() {
    wx.navigateTo({ url: '/packageMall/pages/service/service' })
  },

  goBack() {
    wx.navigateBack({ delta: 1 })
  },

  goMall() {
    wx.switchTab({ url: '/pages/mall/mall' })
  },

  goProductDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/packageMall/pages/product-detail/product-detail?id=${id}` })
  }
})
