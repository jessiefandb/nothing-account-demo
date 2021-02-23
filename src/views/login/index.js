const Hogan = require('hogan.js')
const Form = require('scripts/form.js')
const helpers = require('scripts/helpers.js')

const Login = class {
  constructor () {
    this.$loginTempWrap = document.querySelector('.as-login-template-wrap')
    this.$loginTemp = document.querySelector('.as-login-template')

    this.$source = helpers.searchParams('source')
    this.init()
  }
  
  init() {
    this.ifLogin()
  }

  ifLogin() {
    let token = helpers.getToken()
    if (!token) {
      this.renderLogin()
    } else {
      this.verifyLogin()
    }
  }
  renderLogin() {
    document.body.classList.remove('invisible')
    if (this.$loginTemp && this.$loginTempWrap) {
      let html = Hogan.compile(this.$loginTemp.innerHTML)
      this.$loginTempWrap.innerHTML = html && html.render()
    }
    this.submitLogin()
  }
  submitLogin() {
    var that = this
    this.$loginForm = document.querySelector('.as-login-form')
    this.updateParams(this.$loginForm, false)
    var form = this.$loginForm && new Form(that.$loginForm, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          if (response.data.token) {
            helpers.setToken(response.data.token)
            if (that.$source === 'store') {
              helpers.redirectTo(that.$source, response.data.token)
            } else {
              helpers.redirectTo(that.$source, response.data.multipass)
            }
          }
        }
      },
      fail: function (response) {
        if (!form) return
        if (response.status_code == 404) {
          this.showFormError(that.$loginForm.querySelector('.as-invalid-error'))
        } else {
          this.showFormError(that.$loginForm.querySelector('.as-other-error'))
        }
      }
    })
  }
  updateParams($form, $needMultipass) {
    let source = $form.querySelector('.as-source-param')
    let returnTo = $form.querySelector('.as-return-to-param')
    let store = $form.querySelector('.as-store-param')
    let multipass = $form.querySelector('.as-need-multipass-param')

    if (this.$source !== 'store') {
      if(source) source.value = this.$source
      if ($needMultipass && multipass) {
        multipass.value = 0
      }
    } else if (this.$source === 'store') {
      if ($needMultipass && multipass) {
        multipass.value = 1
      }
      let returnToParam = helpers.searchParams('return_to')
      let storeParam = helpers.searchParams('store')
      if (returnTo && returnToParam) returnTo.value = returnToParam
      if (store && storeParam) store.value = storeParam
    }
  }
  verifyLogin() {
    var that = this
    this.$verifyForm = document.querySelector('.as-verify-form')
    this.updateParams(this.$verifyForm, true)
    var form = this.$verifyForm && new Form(this.$verifyForm, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          if (that.$source) {
            if (that.$source === 'store') {
              helpers.redirectTo(that.$source, helpers.getToken())
            } else {
              helpers.redirectTo(that.$source, response.data.multipass)
            }
          } else {
            helpers.removeToken()
            that.renderLogin()
          }
        }
      },
      fail: function () {
        // 清除cookie，渲染登录页面
        helpers.removeToken()
        that.renderLogin()
      }
    })
    that.$verifyForm.dispatchEvent(new Event('submit'))
  }
}

new Login()
