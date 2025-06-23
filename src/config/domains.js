/**
 * 域名配置文件
 * 统一管理所有硬编码的域名，支持通过环境变量配置
 * 兼容Node.js服务端和浏览器前端环境
 */

// 默认配置
const DEFAULT_CONFIG = {
  allowedDomains: ['nothing.tech', 'nothing.community', 'o2.myshopify.dev', 'lamb-exotic-friendly.ngrok-free.app'],
  nothingTechDomain: 'https://nothing.tech',
  nothingCommunityDomain: 'https://nothing.community',
  apiHost: 'https://asset.nothing.tech/api',
  brandName: 'Nothing Account',
  brandLink: 'https://nothing.tech/',
  recaptchaSitekey: '6LexIo0gAAAAAKY_t7-nBmRm1ADHkB7QjYXYyTn_'
}

// 检查是否在浏览器环境中
const isBrowser = typeof window !== 'undefined'

// 获取环境变量的兼容函数
function getEnvVar(name, defaultValue) {
  if (isBrowser) {
    // 浏览器环境：webpack DefinePlugin 会将这些替换为实际值
    switch (name) {
      case 'ALLOWED_DOMAINS':
        return typeof process !== 'undefined' && process.env && process.env.ALLOWED_DOMAINS || defaultValue
      case 'NOTHING_TECH_DOMAIN':
        return typeof process !== 'undefined' && process.env && process.env.NOTHING_TECH_DOMAIN || defaultValue
      case 'NOTHING_COMMUNITY_DOMAIN':
        return typeof process !== 'undefined' && process.env && process.env.NOTHING_COMMUNITY_DOMAIN || defaultValue
      case 'API_HOST':
        return typeof process !== 'undefined' && process.env && process.env.API_HOST || defaultValue
      case 'BRAND_NAME':
        return typeof process !== 'undefined' && process.env && process.env.BRAND_NAME || defaultValue
      case 'BRAND_LINK':
        return typeof process !== 'undefined' && process.env && process.env.BRAND_LINK || defaultValue
      case 'RECAPTCHA_SITEKEY':
        return typeof process !== 'undefined' && process.env && process.env.RECAPTCHA_SITEKEY || defaultValue
      default:
        return defaultValue
    }
  } else {
    // Node.js环境：直接使用process.env
    return process.env[name] || defaultValue
  }
}

// 从环境变量获取配置，如果未设置则使用默认值
function getConfig() {
  return {
    // 白名单域名：支持逗号分隔的字符串
    allowedDomains: getEnvVar('ALLOWED_DOMAINS')
      ? getEnvVar('ALLOWED_DOMAINS').split(',').map(domain => domain.trim())
      : DEFAULT_CONFIG.allowedDomains,
    
    // 业务域名
    nothingTechDomain: getEnvVar('NOTHING_TECH_DOMAIN', DEFAULT_CONFIG.nothingTechDomain),
    nothingCommunityDomain: getEnvVar('NOTHING_COMMUNITY_DOMAIN', DEFAULT_CONFIG.nothingCommunityDomain),
    
    // API配置
    apiHost: getEnvVar('API_HOST', DEFAULT_CONFIG.apiHost),
    
    // 品牌配置
    brandName: getEnvVar('BRAND_NAME', DEFAULT_CONFIG.brandName),
    brandLink: getEnvVar('BRAND_LINK', DEFAULT_CONFIG.brandLink),
    
    // 第三方服务
    recaptchaSitekey: getEnvVar('RECAPTCHA_SITEKEY', DEFAULT_CONFIG.recaptchaSitekey)
  }
}

// 导出配置
const config = getConfig()

module.exports = config 