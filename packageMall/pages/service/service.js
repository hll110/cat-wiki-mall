const app = getApp()
const { getServiceReply, formatChatTime, getWelcomeMessage } = require('../../../data/service-replies')

const QUICK_QUESTIONS = [
  '发货多久能到？',
  '怎么退换货？',
  '有什么优惠活动？',
  '推荐猫咪零食'
]

Page({
  data: {
    messages: [],
    inputText: '',
    scrollToId: '',
    isTyping: false,
    quickQuestions: QUICK_QUESTIONS,
    statusBarHeight: 44,
    navBarHeight: 100,
    inputBarHeight: 120
  },

  onLoad() {
    const sysInfo = wx.getSystemInfoSync()
    const statusBarHeight = sysInfo.statusBarHeight || 44
    this.setData({
      statusBarHeight,
      navBarHeight: statusBarHeight + 56
    })
    this.initMessages()
  },

  initMessages() {
    let messages = app.loadChatMessages()
    if (messages.length === 0) {
      const welcome = getWelcomeMessage()
      app.addChatMessage(welcome)
      messages = [welcome]
    }
    this.setData({ messages }, () => this.scrollToBottom())
  },

  scrollToBottom() {
    const { messages } = this.data
    if (messages.length > 0) {
      const last = messages[messages.length - 1]
      this.setData({ scrollToId: `msg-${last.id}` })
    }
  },

  onInput(e) {
    this.setData({ inputText: e.detail.value })
  },

  sendMessage(content) {
    const text = (content || this.data.inputText || '').trim()
    if (!text) return

    const userMsg = {
      type: 'user',
      content: text,
      time: formatChatTime()
    }
    const savedUser = app.addChatMessage(userMsg)
    const messages = [...this.data.messages, savedUser]
    this.setData({ messages, inputText: '', isTyping: true }, () => this.scrollToBottom())

    setTimeout(() => {
      const reply = getServiceReply(text)
      const serviceMsg = {
        type: 'service',
        content: reply,
        time: formatChatTime()
      }
      const saved = app.addChatMessage(serviceMsg)
      this.setData({
        messages: [...this.data.messages, saved],
        isTyping: false
      }, () => this.scrollToBottom())
    }, 800 + Math.random() * 600)
  },

  sendQuick(e) {
    const question = e.currentTarget.dataset.question
    this.sendMessage(question)
  },

  clearChat() {
    wx.showModal({
      title: '清空聊天记录',
      content: '确定要清空所有对话吗？',
      confirmColor: '#6DBFA0',
      success: (res) => {
        if (res.confirm) {
          app.clearChatMessages()
          const welcome = getWelcomeMessage()
          app.addChatMessage(welcome)
          this.setData({ messages: [welcome] })
        }
      }
    })
  },

  goBack() {
    wx.navigateBack({ delta: 1 })
  }
})
