const app = getApp()

Page({
  data: {
    isEdit: false,
    addressId: null,
    form: {
      name: '',
      phone: '',
      region: [],
      province: '',
      city: '',
      district: '',
      detail: '',
      isDefault: false
    },
    statusBarHeight: 44,
    navBarHeight: 100
  },

  onLoad(options) {
    const sysInfo = wx.getSystemInfoSync()
    const statusBarHeight = sysInfo.statusBarHeight || 44
    this.setData({
      statusBarHeight,
      navBarHeight: statusBarHeight + 56
    })

    if (options.id) {
      const addr = app.getAddressById(Number(options.id))
      if (addr) {
        this.setData({
          isEdit: true,
          addressId: addr.id,
          form: {
            name: addr.name,
            phone: addr.phone,
            region: [addr.province, addr.city, addr.district],
            province: addr.province,
            city: addr.city,
            district: addr.district,
            detail: addr.detail,
            isDefault: addr.isDefault
          }
        })
      }
    }
  },

  onInput(e) {
    const field = e.currentTarget.dataset.field
    this.setData({ [`form.${field}`]: e.detail.value })
  },

  onRegionChange(e) {
    const region = e.detail.value
    this.setData({
      'form.region': region,
      'form.province': region[0] || '',
      'form.city': region[1] || '',
      'form.district': region[2] || ''
    })
  },

  toggleDefault() {
    this.setData({ 'form.isDefault': !this.data.form.isDefault })
  },

  validate() {
    const { name, phone, province, city, district, detail } = this.data.form
    if (!name.trim()) {
      wx.showToast({ title: '请填写收货人', icon: 'none' })
      return false
    }
    if (!/^1\d{10}$/.test(phone)) {
      wx.showToast({ title: '请填写正确手机号', icon: 'none' })
      return false
    }
    if (!province || !city) {
      wx.showToast({ title: '请选择所在地区', icon: 'none' })
      return false
    }
    if (!detail.trim()) {
      wx.showToast({ title: '请填写详细地址', icon: 'none' })
      return false
    }
    return true
  },

  saveAddress() {
    if (!this.validate()) return

    const { form, isEdit, addressId } = this.data
    const data = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      province: form.province,
      city: form.city,
      district: form.district || '',
      detail: form.detail.trim(),
      isDefault: form.isDefault
    }

    if (isEdit) {
      app.updateAddress(addressId, data)
      wx.showToast({ title: '保存成功', icon: 'success' })
    } else {
      app.addAddress(data)
      wx.showToast({ title: '添加成功', icon: 'success' })
    }

    setTimeout(() => wx.navigateBack(), 500)
  },

  goBack() {
    wx.navigateBack({ delta: 1 })
  }
})
