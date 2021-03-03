const Form = require('scripts/form.js')
const helpers = require('scripts/helpers.js')

const Logout = class {
  constructor () { 
    this.$source = helpers.searchParams('source')
    this.init()
  }
  
  init() {
    this.logout()
  }
  logout() {
    var that = this
    if (that.$source) {
      helpers.removeToken()
      helpers.redirectTo(that.$source)
    }
  }
}

new Logout()
