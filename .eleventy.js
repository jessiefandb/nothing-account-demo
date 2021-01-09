const fs = require('fs')
const path = require('path')

module.exports = function(eleventyConfig) {
  // Add a filter using the Config API
  // eleventyConfig.addFilter( "myFilter", function() {})
  eleventyConfig.addHandlebarsHelper("inline", function(filepath) { 
    return fs.readFileSync(path.join(__dirname, 'src/assets', filepath), 'utf8')
  })

  eleventyConfig.addHandlebarsHelper("json", function(obj) { 
    return JSON.stringify(obj)
  })

  eleventyConfig.addWatchTarget("./src/views/")
  // index.css index.js → _site/assets/
  eleventyConfig.addPassthroughCopy({'_compiled': 'assets'})
  // src/scripts/vendor/*.js → _site/assets/*.js
  eleventyConfig.addPassthroughCopy({'src/scripts/vendor': 'assets'})

  // 设置 layout 的别名
  eleventyConfig.addLayoutAlias('default', 'default/theme.hbs')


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
