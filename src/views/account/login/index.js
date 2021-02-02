const Cookie = require('js-cookie')

const Login = class {
  constructor () {
  
    const $parent = document.querySelector('.as-marquee')
    if (!$parent) return
    
    this.init()
  }
  
  init () {
    this.bindMouseLeave()
  }

 


 

  render () {
    let marginLeft = this.$parent.style.marginLeft || 0

    const rect = this.$copywrap.getBoundingClientRect()
    if (rect.x <= 0) {
      
      marginLeft = 0
    }
    this.$parent.style.marginLeft = parseInt(marginLeft) - this.STEP + 'px'
  }

}

module.exports = Marqeen
