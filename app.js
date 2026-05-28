App({
  globalData: {
    cart: [],
    favorites: [],
    userInfo: null
  },

  onLaunch() {
    const cart = wx.getStorageSync('cart')
    if (cart) this.globalData.cart = cart
    const favorites = wx.getStorageSync('favorites')
    if (favorites) this.globalData.favorites = favorites

    // 计算每日推荐猫（基于日期的确定性选择）
    const today = new Date()
    const dayIndex = (today.getFullYear() * 366 + today.getMonth() * 31 + today.getDate()) % 20
    this.globalData.dailyCatIndex = dayIndex
  },

  // 收藏相关
  toggleFavorite(catId) {
    const fav = this.globalData.favorites
    const idx = fav.indexOf(catId)
    if (idx > -1) {
      fav.splice(idx, 1)
      wx.showToast({ title: '已取消收藏', icon: 'none' })
    } else {
      fav.push(catId)
      wx.showToast({ title: '已收藏', icon: 'success' })
    }
    wx.setStorageSync('favorites', fav)
    return idx === -1
  },

  isFavorite(catId) {
    return this.globalData.favorites.indexOf(catId) > -1
  },

  // 购物车相关
  addToCart(product) {
    const cart = this.globalData.cart
    const idx = cart.findIndex(item => item.id === product.id)
    if (idx > -1) {
      cart[idx].quantity += 1
    } else {
      cart.push({ ...product, quantity: 1 })
    }
    this.saveCart()
    wx.showToast({ title: '已加入购物车', icon: 'success' })
  },

  updateCartQuantity(productId, quantity) {
    const cart = this.globalData.cart
    const idx = cart.findIndex(item => item.id === productId)
    if (idx > -1) {
      if (quantity <= 0) {
        cart.splice(idx, 1)
      } else {
        cart[idx].quantity = quantity
      }
      this.saveCart()
    }
  },

  removeFromCart(productId) {
    this.globalData.cart = this.globalData.cart.filter(item => item.id !== productId)
    this.saveCart()
  },

  saveCart() {
    wx.setStorageSync('cart', this.globalData.cart)
  },

  getCartCount() {
    return this.globalData.cart.reduce((sum, item) => sum + item.quantity, 0)
  }
})
