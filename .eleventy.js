const fs = require('fs')
const path = require('path')

module.exports = function(eleventyConfig) {
  // Add a filter using the Config API
  // eleventyConfig.addFilter( "myFilter", function() {})
  eleventyConfig.addHandlebarsHelper("inline", function(filepath) { 
    return fs.readFileSync(path.join(__dirname, 'src/assets', filepath), 'utf8')
  });

  eleventyConfig.addWatchTarget("./src/views/")
  eleventyConfig.addPassthroughCopy({'_compiled': 'assets'})
  eleventyConfig.addPassthroughCopy({'src/scripts/vendor': 'assets/scripts/vendor'})

  // You can return your Config object (optional).
  return {
    templateFormats: ['html', 'liquid', 'njk', 'md', 'hbs'],
    dir: {
      input: "src/views",
      data: '../_data',
      includes: '../_includes',
      layouts: '../_layouts',
      output: '_site'
    }
  }
}
