const fs = require('fs')
const path = require('path')

module.exports = function(eleventyConfig) {
  // setUseGitIgnore 和 addWatchTarget 这两个要配合使用
  // https://www.11ty.dev/docs/ignores/
  eleventyConfig.setUseGitIgnore(false)
  // 额外监视 _compiled 下的 js 和 css文件，触发构建及浏览器重载
  eleventyConfig.addWatchTarget('./_compiled')

  // index.css index.js → _site/assets/
  eleventyConfig.addPassthroughCopy({
    '_compiled': 'assets',
    'src/scripts/vendor': 'assets/scripts/vendor',
    'src/assets': 'assets'
  })
  // src/scripts/vendor/*.js → _site/assets/*.js
  // eleventyConfig.addPassthroughCopy({'src/scripts/vendor': 'assets'})

  // 设置 layout 的别名
  eleventyConfig.addLayoutAlias('default', 'default/theme.hbs')

  eleventyConfig.addHandlebarsHelper("inline", function(filepath) { 
    return fs.readFileSync(path.join(__dirname, 'src/assets', filepath), 'utf8')
  })

  eleventyConfig.addHandlebarsHelper("json", function(obj) { 
    return JSON.stringify(obj)
  })

  eleventyConfig.addFilter('asset_url', function (url) {
    return url.startsWith('/') ? '/assets' + url : '/assets/' + url
  })

  // You can return your Config object (optional).
  return {
    templateFormats: ['html', 'liquid', 'njk', 'md', 'hbs'],
    jsDataFileSuffix: '.data',
    dir: {
      input: "src/views",
      data: '../_data',
      includes: '../_includes',
      layouts: '../_layouts',
      output: '_site'
    }
  }
}
