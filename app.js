App({
  globalData: {
    cart: [],
    favorites: [],
    userInfo: null,
    addresses: [],
    chatMessages: []
  },

  onLaunch() {
    const cart = wx.getStorageSync('cart')
    if (cart) this.globalData.cart = cart
    const favorites = wx.getStorageSync('favorites')
    if (favorites) this.globalData.favorites = favorites
    this.loadAddresses()
    this.loadChatMessages()

    const today = new Date()
    const dayIndex = (today.getFullYear() * 366 + today.getMonth() * 31 + today.getDate()) % 20
    this.globalData.dailyCatIndex = dayIndex
  },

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
  },

  // ── 收货地址 ──
  loadAddresses() {
    const addresses = wx.getStorageSync('addresses') || []
    this.globalData.addresses = addresses
    return addresses
  },

  saveAddresses() {
    wx.setStorageSync('addresses', this.globalData.addresses)
  },

  getDefaultAddress() {
    const list = this.globalData.addresses
    return list.find(item => item.isDefault) || list[0] || null
  },

  getAddressById(id) {
    return this.globalData.addresses.find(item => item.id === id) || null
  },

  addAddress(address) {
    const list = this.globalData.addresses
    const isFirst = list.length === 0
    const newAddress = {
      ...address,
      id: Date.now(),
      isDefault: isFirst || !!address.isDefault
    }
    if (newAddress.isDefault) {
      list.forEach(item => { item.isDefault = false })
    }
    list.unshift(newAddress)
    this.saveAddresses()
    return newAddress
  },

  updateAddress(id, data) {
    const list = this.globalData.addresses
    const idx = list.findIndex(item => item.id === id)
    if (idx === -1) return null

    if (data.isDefault) {
      list.forEach(item => { item.isDefault = false })
    }
    list[idx] = { ...list[idx], ...data, id }
    this.saveAddresses()
    return list[idx]
  },

  deleteAddress(id) {
    const list = this.globalData.addresses
    const idx = list.findIndex(item => item.id === id)
    if (idx === -1) return false

    const wasDefault = list[idx].isDefault
    list.splice(idx, 1)
    if (wasDefault && list.length > 0) {
      list[0].isDefault = true
    }
    this.saveAddresses()
    return true
  },

  setDefaultAddress(id) {
    const list = this.globalData.addresses
    list.forEach(item => {
      item.isDefault = item.id === id
    })
    this.saveAddresses()
  },

  formatAddress(addr) {
    if (!addr) return ''
    const region = [addr.province, addr.city, addr.district].filter(Boolean).join('')
    return `${region}${addr.detail || ''}`
  },

  // ── 客服聊天 ──
  loadChatMessages() {
    const chatMessages = wx.getStorageSync('chatMessages') || []
    this.globalData.chatMessages = chatMessages
    return chatMessages
  },

  saveChatMessages() {
    wx.setStorageSync('chatMessages', this.globalData.chatMessages)
  },

  addChatMessage(message) {
    const msg = {
      id: Date.now() + Math.random(),
      time: message.time,
      type: message.type,
      content: message.content
    }
    this.globalData.chatMessages.push(msg)
    this.saveChatMessages()
    return msg
  },

  clearChatMessages() {
    this.globalData.chatMessages = []
    this.saveChatMessages()
  }
})
