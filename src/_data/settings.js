const domainConfig = require('../config/domains.js')

module.exports = {
  lang: "en-US",
  api_host: domainConfig.apiHost,
  brand_name: domainConfig.brandName,
  brand_link: domainConfig.brandLink,
  account_recaptcha_sitekey: domainConfig.recaptchaSitekey,
  theme: {
    color: "#ffffff",
    googlefont: "https://fonts.googleapis.com/css2?family=Rubik:wght@300;400;500;700&amp;display=swap"
  }
}
