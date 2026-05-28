const gradients = [
  'linear-gradient(135deg, #FF7043, #FF8A80)',
  'linear-gradient(135deg, #FFB74D, #FFCC80)',
  'linear-gradient(135deg, #4FC3F7, #81D4FA)',
  'linear-gradient(135deg, #81C784, #A5D6A7)',
  'linear-gradient(135deg, #BA68C8, #CE93D8)',
  'linear-gradient(135deg, #4DB6AC, #80CBC4)',
]

Component({
  properties: {
    cat: { type: Object, value: {} },
    index: { type: Number, value: 0 }
  },
  data: {
    bgGradient: '',
    delay: 0
  },
  lifetimes: {
    attached() {
      const idx = this.data.cat.id % gradients.length
      this.setData({
        bgGradient: gradients[idx],
        delay: this.data.index * 80
      })
    }
  },
  methods: {
    onTap() {
      wx.navigateTo({
        url: `/pages/detail/detail?id=${this.data.cat.id}`
      })
    }
  }
})
