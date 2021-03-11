const Hogan = require('hogan.js')
const Form = require('scripts/form.js')
const helpers = require('scripts/helpers.js')
const Links = require('scripts/renderLinks.js')

const Login = class {
  constructor () {
    this.$loginTempWrap = document.querySelector('.as-login-template-wrap')
    this.$loginTemp = document.querySelector('.as-login-template')

    // 参数
    this.$source = helpers.getParams('source')

    this.$returnToParam = helpers.getParams('return_to')
    this.$storeParam = helpers.getParams('store')

    this.init()
  }
  
  init() {
    this.ifLogin()
  }

  ifLogin() {
    let token = helpers.getToken()
    if (!token) {
      // 没有登录则渲染登录表单
      this.renderLogin()
    } else {
      // 验证token
      this.verifyLogin()
    }
  }
  renderLogin() {
    document.body.classList.remove('invisible')
    if (this.$loginTemp && this.$loginTempWrap) {
      let html = Hogan.compile(this.$loginTemp.innerHTML)
      this.$loginTempWrap.innerHTML = html && html.render()
    }
    new Links()
    this.submitLogin()  
  }
  submitLogin() {
    var that = this
    this.$loginForm = this.$loginTempWrap.querySelector('.as-login-form')
    // 更新表单参数（是否需要multipass)
    this.updateParams(this.$loginForm, false)

    var form = this.$loginForm && new Form(that.$loginForm, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          if (response.data.token) {
            // 存储cookie
            helpers.setToken(response.data.token)
            if (that.$source && that.$source != 'store') {
              helpers.redirectTo(that.$source, response.data.token)
            } else {
              response.data.multipass && helpers.redirectTo(that.$source, response.data.multipass)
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
      // 来源不是商城则multipass参数为0
      if(source) source.value = this.$source
      if ($needMultipass && multipass) {
        multipass.value = 0
      }
    } else if (this.$source === 'store') {
      // 来源为商城则渲染相关参数
      if ($needMultipass && multipass) {
        multipass.value = 1
      }
  
      if (returnTo && this.$returnToParam) returnTo.value = this.$returnToParam
      if (store && this.$storeParam) store.value = this.$storeParam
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
            if (that.$source !== 'store') {
              helpers.redirectTo(that.$source, helpers.getToken())
            } else {
              if(response.data.multipass) {
                helpers.redirectTo(that.$source, response.data.multipass)
              } else {
                helpers.redirectTo(that.$source)
              }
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
    that.$verifyForm.dispatchEvent(new Event('submit', { cancelable: true }))
  }
}

new Login()
