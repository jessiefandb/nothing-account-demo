const Cookie = require('js-cookie')
var Hogan = require('hogan.js')
var ValidateForm = require('../../scripts/validate.js') 
var Form = require('../../scripts/form.js')

const Login = class {
  constructor () {
    this.$loginTempWrap = document.querySelector('.as-login-template-wrap')
    this.$loginTemp = document.querySelector('.as-login-template')
    this.init()
  }
  
  init () {
    this.ifLogin()
  }

  ifLogin () {
    let token = Cookie.get('jwt_token')
    if (!token) {
      this.renderLogin()
      this.addFormEventListener()
      // this.enabledSubmit()
    }
  }
  renderLogin () {
    document.body.classList.remove('invisible')
    if (this.$loginTemp && this.$loginTempWrap) {
      let html = Hogan.compile(this.$loginTemp.innerHTML)
      this.$loginTempWrap.innerHTML = html && html.render()
    }
  }
  validateForm ($dom) {
    const val = $dom.value
    const pattern = $dom.pattern
    const regx = pattern && new RegExp(pattern) || undefined
    if (val.length == 0) {
      return true
    }
    if (regx && !regx.test(val)) {
      return false
    }
    return true
  }
  addFormEventListener() {
    this.$form = document.querySelector('.as-login-form')
    var form = this.$form && new Form(this.$form, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          if (response.data.token) {
            this.updateCookie(response.data.token)
            this.getParams(response.data.token)
          }
        }
      },
      fail: function () {
        if (!form) return
        this.showFormError(normalTip)
      }
    })
  }
  updateCookie (token) {
    Cookie.set('jwt_token', token)
  }
  getParams ($token) {
    const currentUrl = new URL(window.self.location.href)
    const searchParams = new URLSearchParams(currentUrl.search)
    const return_to = searchParams.get('return_to')
  }
}

new Login()
