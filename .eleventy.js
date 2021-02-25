const fs = require('fs')
const path = require('path')

module.exports = function(config) {
  // setUseGitIgnore 和 addWatchTarget 这两个要配合使用
  // https://www.11ty.dev/docs/ignores/
  config.setUseGitIgnore(false)
  // 额外监视 _compiled 下的 js 和 css文件，触发构建及浏览器重载
  // config.addWatchTarget('./_compiled/**/*.js')
  // config.addWatchTarget('./_compiled/**/*.css')
  config.addWatchTarget('./_compiled')

  // index.css index.js → _site/
  config.addPassthroughCopy({
    '_compiled': '/assets',
    'src/scripts/vendor': 'assets/scripts/vendor',
    'src/assets': 'assets'
  })
  // src/scripts/vendor/*.js → _site/assets/*.js
  // config.addPassthroughCopy({'src/scripts/vendor': 'assets'})

  // 设置 layout 的别名
  config.addLayoutAlias('default', 'default/theme.hbs')

  config.addHandlebarsHelper("inline", function(filepath) { 
    return fs.readFileSync(path.join(__dirname, 'src/assets', filepath), 'utf8')
  })

  config.addHandlebarsHelper("json", function(obj) { 
    return JSON.stringify(obj)
  })

  config.addFilter('asset_url', function (url) {
    if (url.startsWith('/scripts/vendor')) {
      return '/assets' + url
    } else if (url.startsWith('scripts/vendor')) {
      return '/assets/' + url
    } else if (url.endsWith('.js')) {
      return '/assets/' + ((url.indexOf('/') === 0) ? url.substring(1) : url)
    } else if (url.endsWith('.css')) {
      return '/assets/' + ((url.indexOf('/') === 0) ? url.substring(1) : url)
    }
  })

  config.addFilter('asset_img_url', function (url) {
    return url.startsWith('/') ? '/assets/media' + url : '/assets/media/' + url
  })

  // You can return your Config object (optional).
  return {
    templateFormats: ['html', 'liquid', 'md', 'hbs'],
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
