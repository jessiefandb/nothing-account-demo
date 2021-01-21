module.exports = {
  title: 'Default website title',
  layout: 'default',
  eleventyComputed: {
    script: function (data) {
      // 此处有坑，可能不需要 JS
      return data.page.inputPath.replace('./src/views', '/assets').replace('.hbs', '.js').replace('.liquid', '.js').replace('.md', '.js')
    }
  }
}
