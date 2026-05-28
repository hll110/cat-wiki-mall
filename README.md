# 🐱 猫世界 - 微信小程序

一款温馨可爱的猫咪品种百科与宠物商城微信小程序，集猫品种浏览、AI 拍照识别、习性查看、宠物商城于一体。

---

## 项目架构

```
pro/
├── app.js                          # 小程序入口（全局状态管理、购物车、收藏逻辑）
├── app.json                        # 全局配置（页面路由、TabBar、窗口样式）
├── app.wxss                        # 全局样式（主题色、动画、通用组件样式）
├── project.config.json             # 微信开发者工具项目配置
├── sitemap.json                    # 小程序搜索索引配置
│
├── images/                         # 图片资源
│   ├── tab-home.png                #   首页图标（未选中）
│   ├── tab-home-active.png         #   首页图标（选中）
│   ├── tab-camera.png              #   拍照图标（未选中）
│   ├── tab-camera-active.png       #   拍照图标（选中）
│   ├── tab-mall.png                #   商城图标（未选中）
│   ├── tab-mall-active.png         #   商城图标（选中）
│   └── cats/                       #   猫品种实拍图片（20 张）
│       ├── british_shorthair.jpg   #     英国短毛猫
│       ├── american_shorthair.jpg  #     美国短毛猫
│       ├── ragdoll.jpg             #     布偶猫
│       ├── siamese.jpg             #     暹罗猫
│       ├── persian.jpg             #     波斯猫
│       ├── maine_coon.jpg          #     缅因猫
│       ├── scottish_fold.jpg       #     苏格兰折耳猫
│       ├── bengal.jpg              #     孟加拉猫
│       ├── russian_blue.jpg        #     俄罗斯蓝猫
│       ├── sphynx.jpg              #     斯芬克斯猫
│       ├── abyssinian.jpg          #     阿比西尼亚猫
│       ├── birman.jpg              #     伯曼猫
│       ├── turkish_van.jpg         #     土耳其梵猫
│       ├── norwegian_forest.jpg    #     挪威森林猫
│       ├── himalayan.jpg           #     喜马拉雅猫
│       ├── cornish_rex.jpg         #     柯尼斯卷毛猫
│       ├── munchkin.jpg            #     曼赤肯猫
│       ├── dragon_li.jpg           #     中国狸花猫
│       ├── cymric.jpg              #     四川简州猫
│       └── burmese.jpg             #     缅甸猫
│
├── scripts/                        # 工具脚本
│   ├── download_cats.py            #   从 The Cat API 批量下载品种图片
│   ├── download_missing.py         #   下载缺失品种图片（备用源）
│   └── download_missing2.py        #   从 Unsplash 下载缺失图片
│
├── data/                           # 本地数据层
│   ├── cats.js                     #   猫品种数据库（20 个品种，含习性、毛色、趣味知识）
│   └── products.js                 #   商城商品数据（15 件商品，含零食/玩具/用品）
│
├── components/                     # 自定义组件
│   └── cat-card/                   #   猫品种卡片组件（渐变背景、标签、动画）
│       ├── cat-card.js
│       ├── cat-card.json
│       ├── cat-card.wxml
│       └── cat-card.wxss
│
└── pages/                          # 页面模块
    ├── index/                      #   首页 - 猫品种百科
    │   ├── index.js                #     搜索、分类筛选、每日推荐、统计数据
    │   ├── index.json
    │   ├── index.wxml
    │   └── index.wxss
    │
    ├── detail/                     #   详情页 - 品种详情与习性
    │   ├── detail.js               #     收藏、Tab 切换、沉浸式头部
    │   ├── detail.json
    │   ├── detail.wxml
    │   └── detail.wxss
    │
    ├── camera/                     #   拍照页 - AI 拍照识别
    │   ├── camera.js               #     相机/相册选图、模拟识别、结果展示
    │   ├── camera.json
    │   ├── camera.wxml
    │   └── camera.wxss
    │
    ├── mall/                       #   商城页 - 宠物用品商城
    │   ├── mall.js                 #     分类筛选、商品列表、加入购物车
    │   ├── mall.json
    │   ├── mall.wxml
    │   └── mall.wxss
    │
    └── cart/                       #   购物车页
        ├── cart.js                 #     数量管理、全选、结算、推荐商品
        ├── cart.json
        ├── cart.wxml
        └── cart.wxss
```

### 架构说明

| 层级 | 说明 |
|------|------|
| **入口层** | `app.js` 管理全局状态（购物车、收藏），`app.json` 配置路由与 TabBar |
| **数据层** | `data/` 目录存放本地 JSON 数据，无需后端服务 |
| **组件层** | `components/cat-card` 为可复用的猫品种卡片组件 |
| **页面层** | 5 个页面分别对应百科、详情、识别、商城、购物车功能 |
| **样式层** | `app.wxss` 定义全局主题变量、动画、通用工具类 |

---

## 功能描述

### 1. 🏠 首页 - 猫品种百科

- **自定义导航栏** - 毛玻璃质感沉浸式导航，适配各机型状态栏
- **每日推荐** - 基于日期自动推荐不同猫品种，渐变卡片醒目展示
- **快捷统计** - 品种总数、短毛/长毛数量、收藏数一目了然
- **搜索功能** - 支持按品种名、别名、产地、性格标签模糊搜索
- **分类筛选** - 全部 / 短毛 / 长毛 / 无毛 / 中华田园 / 大型猫 / 我的收藏
- **品种卡片** - 渐变背景、emoji 头像、性格标签、入场动画

### 2. 📖 详情页 - 品种详情与习性

- **沉浸式头部** - 渐变背景 + 浮动装饰 + 毛玻璃标签
- **基本信息** - 起源地、体重范围、寿命、体型四宫格展示
- **毛色展示** - 横向滚动彩色圆点，展示常见毛色
- **习性 Tab 切换** - 性格 / 运动 / 护理 / 适合人群四个 Tab 卡片式展示
- **趣味小知识** - 暖色卡片展示品种冷知识
- **收藏功能** - 右上角心形按钮，一键收藏/取消，数据持久化到本地存储
- **分享功能** - 支持转发给好友或生成分享卡片

### 3. 📸 拍照页 - AI 拍照识别

- **双入口选择** - 拍照识别（调用相机）和相册选择两种方式
- **图片预览** - 选图后展示预览，支持重新选择
- **模拟识别** - 2 秒加载动画，旋转光环 + 浮动猫咪 emoji
- **识别结果** - 渐变头部展示匹配品种，置信度徽章，基本信息网格
- **多候选结果** - 展示最可能的品种及其他 2 个候选，带进度条可视化匹配度
- **跳转详情** - 一键查看识别品种的完整资料

> 注：当前为前端模拟识别逻辑，生产环境需接入百度 AI / 腾讯云等图像识别 API。

### 4. 🛒 商城页 - 宠物用品商城

- **促销横幅** - 顶部渐变促销卡片，浮动动画
- **分类图标 Tab** - 全部 / 零食 / 玩具 / 用品，大图标 + 文字
- **商品网格** - 双列布局，渐变背景、商品 emoji、热销徽章、价格对比
- **加入购物车** - 一键加购，购物车数量实时更新
- **购物车浮标** - 右下角脉冲动画浮标，显示购物车商品数量

### 5. 🛒 购物车页

- **商品管理** - 选择框单选/取消，编辑模式批量删除
- **数量控制** - 圆润 +/- 按钮，减到 1 自动弹删除确认
- **全选/取消** - 底部结算栏全选控制
- **金额计算** - 实时合计已选商品金额，显示已优惠金额
- **推荐商品** - 底部横向滚动"猜你还想买"推荐
- **结算下单** - 弹窗确认下单，清除已结算商品

### 6. ❤️ 收藏系统

- 全局收藏状态管理，数据持久化到 `wx.setStorageSync`
- 首页分类标签可筛选"我的收藏"
- 详情页一键收藏/取消，心形图标动态切换

---

## 技术栈

| 技术 | 说明 |
|------|------|
| **框架** | 微信小程序原生开发（WXML + WXSS + JavaScript） |
| **数据存储** | 本地 JSON 数据 + `wx.setStorageSync` 持久化 |
| **UI 设计** | 珊瑚橙暖色主题，毛玻璃效果，CSS 渐变与动画 |
| **组件化** | 自定义 `cat-card` 组件，支持属性传入与事件回调 |
| **图标方案** | Emoji 替代图片图标，零资源加载开销 |

---

## 部署方式

### 前置条件

- 下载并安装 [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
- 注册 [微信公众平台](https://mp.weixin.qq.com/) 小程序账号，获取 AppID（或使用测试号）

### 步骤一：导入项目

1. 打开微信开发者工具
2. 点击 **导入项目**（或 **+** 号）
3. 选择项目目录：`C:\Users\HUAWEI\Desktop\pro`
4. 填入你的小程序 **AppID**（也可点击"测试号"使用体验模式）
5. 点击 **确定** 完成导入

### 步骤二：配置 AppID

编辑 `project.config.json`，将 `appid` 替换为你自己的小程序 AppID：

```json
{
  "appid": "你的小程序AppID",
  "projectname": "cat-world"
}
```

### 步骤三：替换 TabBar 图标（可选）

当前 `images/` 目录下的 TabBar 图标为占位 PNG。如需自定义图标：

1. 准备 6 张 PNG 图标（建议 81x81 像素）
2. 未选中状态使用灰色调（`#BBBBBB`），选中状态使用主题色（`#FF7043`）
3. 替换 `images/` 目录下对应文件，保持文件名不变

### 步骤四：编译预览

1. 在微信开发者工具中点击 **编译** 按钮（或 `Ctrl+B`）
2. 模拟器中预览各页面效果
3. 点击 **预览** 可生成二维码，在真机上体验

### 步骤五：发布上线

1. 在微信开发者工具中点击 **上传**
2. 填写版本号和项目备注
3. 登录 [微信公众平台](https://mp.weixin.qq.com/) -> 版本管理
4. 提交审核 -> 审核通过后发布

---

## 自定义与扩展

### 接入真实图像识别

编辑 `pages/camera/camera.js` 中的 `identify` 方法，将模拟逻辑替换为真实 API 调用：

```javascript
// 示例：接入百度 AI 图像识别
identify() {
  wx.chooseMedia({ ... })
  // 上传图片到后端或直接调用云函数
  wx.uploadFile({
    url: 'https://你的后端地址/api/identify',
    filePath: this.data.imageSrc,
    name: 'image',
    success: (res) => {
      const result = JSON.parse(res.data)
      this.setData({ result })
    }
  })
}
```

### 新增猫品种

编辑 `data/cats.js`，按现有格式添加新品种对象：

```javascript
{
  id: 21,                    // 唯一 ID
  name: '品种名称',
  alias: '别名',
  origin: '起源地',
  weight: '体重范围',
  lifespan: '寿命范围',
  bodyType: '体型',
  coatType: '毛发类型',
  colors: ['毛色1', '毛色2'],
  emoji: '🐱',
  tags: ['标签1', '标签2'],
  personality: '性格描述',
  exercise: '运动需求描述',
  care: '护理描述',
  suitable: '适合人群描述',
  funFact: '趣味小知识'
}
```

### 新增商城商品

编辑 `data/products.js`，按现有格式添加新商品：

```javascript
{
  id: 401,                   // 唯一 ID（1xx=零食, 2xx=玩具, 3xx=用品）
  name: '商品名称',
  category: 'snack',         // snack | toy | supply
  price: 29.9,
  originalPrice: 39.9,
  sales: 0,
  emoji: '🍗',
  description: '商品描述',
  tags: ['标签']
}
```

---

## 设计规范

| 项目 | 值 |
|------|------|
| 主题色 | `#FF7043`（珊瑚橙） |
| 辅助色 | `#FF8A80`（浅珊瑚） |
| 背景色 | `#FFF8F6` → `#FFEAE4`（暖白渐变） |
| 文字主色 | `#3D3D3D` |
| 文字辅色 | `#A1887F`（暖灰） |
| 圆角 | 小 `12rpx` / 中 `20rpx` / 大 `28rpx` |
| 阴影 | `0 8rpx 32rpx rgba(255, 112, 67, 0.12)` |

---

## 数据概览

| 数据类型 | 数量 | 说明 |
|----------|------|------|
| 猫品种 | 20 种 | 覆盖英短、美短、布偶、暹罗、波斯、缅因等主流品种 |
| 零食商品 | 5 件 | 鸡胸肉条、猫罐头、冻干、饼干、三文鱼 |
| 玩具商品 | 5 件 | 逗猫棒、猫隧道、猫薄荷球、蝴蝶玩具、弹力球 |
| 用品商品 | 5 件 | 猫抓板、饮水机、猫爬架、猫砂盆、梳毛手套 |

---

## 许可

本项目仅供学习与个人使用。
