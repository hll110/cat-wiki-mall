const { products } = require('../data/products')

const CATEGORY_NAMES = {
  snack: '猫咪零食',
  toy: '趣味玩具',
  supply: '必备用品'
}

const CATEGORY_SPECS = {
  snack: { spec: '100g/袋', shelf: '12个月' },
  toy: { spec: '标准装', shelf: '长期' },
  supply: { spec: '标准装', shelf: '24个月' }
}

function formatSales(num) {
  if (num >= 10000) {
    const val = (num / 10000).toFixed(1).replace(/\.0$/, '')
    return `${val}万+`
  }
  if (num >= 1000) {
    const val = (num / 1000).toFixed(1).replace(/\.0$/, '')
    return `${val}k+`
  }
  return String(num)
}

function enrichProduct(product) {
  const discountPercent = product.originalPrice > product.price
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0
  return {
    ...product,
    discountPercent,
    salesText: formatSales(product.sales),
    categoryName: CATEGORY_NAMES[product.category] || '好物'
  }
}

function buildFeatures(product) {
  const base = [
    '猫咪严选，品质保障',
    '满99元全国包邮',
    '7天无理由退换货'
  ]
  return [...product.tags.map(t => `特色：${t}`), ...base]
}

function getProductDetail(id) {
  const raw = products.find(p => p.id === Number(id))
  if (!raw) return null

  const product = enrichProduct(raw)
  const meta = CATEGORY_SPECS[raw.category] || CATEGORY_SPECS.snack

  return {
    ...product,
    spec: raw.spec || meta.spec,
    shelfLife: raw.shelfLife || meta.shelf,
    suitable: raw.suitable || '全龄猫咪',
    detailText: raw.detail || `${raw.description}。精选优质原料，通过严格质检，适合爱猫人士日常选购。`,
    features: raw.features || buildFeatures(raw),
    specs: [
      { icon: '📦', label: '规格', value: raw.spec || meta.spec },
      { icon: '🐱', label: '适用', value: raw.suitable || '全龄猫咪' },
      { icon: '📅', label: '保质期', value: raw.shelfLife || meta.shelf },
      { icon: '🏷️', label: '分类', value: product.categoryName }
    ]
  }
}

function getRelatedProducts(productId, category, limit = 4) {
  return products
    .filter(p => p.category === category && p.id !== productId)
    .slice(0, limit)
    .map(enrichProduct)
}

module.exports = {
  products,
  enrichProduct,
  formatSales,
  getProductDetail,
  getRelatedProducts,
  CATEGORY_NAMES
}
