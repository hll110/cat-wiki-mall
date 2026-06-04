const app = getApp()
const { getProductDetail, getRelatedProducts } = require('../../../utils/product')

const productBgs = [
  'linear-gradient(135deg, #D4F0E4, #B8E6D4)',
  'linear-gradient(135deg, #E4DCF5, #D0C4ED)',
  'linear-gradient(135deg, #E8F5EE, #C8E8DA)',
  'linear-gradient(135deg, #F0EBFA, #DDD0F0)',
]

Page({
  data: {
    product: null,
    relatedProducts: [],
    productBgs,
    heroBg: '',
    statusBarHeight: 44,
    navBarHeight: 88,
    cartCount: 0
  },

  onLoad(options) {
    const sysInfo = wx.getSystemInfoSync()
    const statusBarHeight = sysInfo.statusBarHeight || 44
    const product = getProductDetail(options.id)

    if (!product) {
      wx.showToast({ title: '商品不存在', icon: 'none' })
      setTimeout(() => wx.navigateBack(), 800)
      return
    }

    const bgIndex = product.id % productBgs.length
    const relatedProducts = getRelatedProducts(product.id, product.category)

    this.setData({
      statusBarHeight,
      navBarHeight: statusBarHeight + 44,
      product,
      relatedProducts,
      heroBg: productBgs[bgIndex],
      cartCount: app.getCartCount()
    })
  },

  onShow() {
    this.setData({ cartCount: app.getCartCount() })
  },

  addToCart() {
    const { product } = this.data
    if (!product) return
    app.addToCart(product)
    this.setData({ cartCount: app.getCartCount() })
    wx.vibrateShort({ type: 'light' })
  },

  buyNow() {
    this.addToCart()
    wx.navigateTo({ url: '/packageMall/pages/cart/cart' })
  },

  goProduct(e) {
    const id = e.currentTarget.dataset.id
    wx.redirectTo({ url: `/packageMall/pages/product-detail/product-detail?id=${id}` })
  },

  goCart() {
    wx.navigateTo({ url: '/packageMall/pages/cart/cart' })
  },

  goService() {
    wx.navigateTo({ url: '/packageMall/pages/service/service' })
  },

  goBack() {
    wx.navigateBack({ delta: 1 })
  },

  onShareAppMessage() {
    const { product } = this.data
    return {
      title: product ? `${product.name} - 猫世界商城` : '猫世界商城',
      path: product ? `/packageMall/pages/product-detail/product-detail?id=${product.id}` : '/pages/mall/mall'
    }
  }
})
