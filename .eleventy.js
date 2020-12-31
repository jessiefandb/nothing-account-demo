module.exports = function(eleventyConfig) {
  // Add a filter using the Config API
  // eleventyConfig.addFilter( "myFilter", function() {})
  eleventyConfig.addWatchTarget("./src/views/")
  eleventyConfig.addPassthroughCopy({'src/styles': 'styles'})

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
