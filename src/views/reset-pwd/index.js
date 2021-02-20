const Form = require('../../scripts/form.js')
const helpers = require('../../scripts/helpers.js')

const ForgotPsw = class {
  constructor () {
    this.email = helpers.searchParams('email')
    this.token = helpers.searchParams('token')

    this.source = helpers.searchParams('source')
    this.callback = helpers.searchParams('callback')

    this.$emailParam = document.querySelectorAll('.as-email-param')
    this.$tokenParam = document.querySelectorAll('.as-token-param')

    this.init()
  } 
  init () {
    this.showPage()
    this.submitResetPwd()
  }
  showPage() {
    document.body.classList.remove('invisible')
  }
  submitResetPwd() {
    var that = this
    this.updateParams()
    this.$resetForm = document.querySelector('.as-reset-pwd-form')
    this.$pwd = this.$resetForm && this.$resetForm.querySelector('.as-pwd')
    this.$confirmPwd = this.$resetForm && this.$resetForm.querySelector('.as-confirm-pwd')

    that.$pwd && that.$pwd.classList.remove('is-invalid')
    that.$confirmPwd && that.$confirmPwd.classList.remove('is-invalid')

    let form = this.$resetForm && new Form(this.$resetForm, {
      validate: function () {
        var pwd = that.$pwd && that.$pwd.value
        var confirmPwd = that.$confirmPwd && that.$confirmPwd.value
        
        that.$confirmPwd && that.$confirmPwd.classList.remove('is-invalid')
        that.$pwd && that.$pwd.classList.remove('is-invalid')

        // 密码不一致
        if (pwd !== confirmPwd) {
          that.$pwd && that.$pwd.classList.add('is-invalid')
          that.$confirmPwd && that.$confirmPwd.classList.add('is-invalid')
          form.showFormError(that.$resetForm.querySelector('.as-confirm-pwd-error'))
          return false
        }
        return true
      },
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          // 不自动登录,显示重置成功页面
          // 暂时重定向至登录页面
          window.location.href = 'http://localhost:8081/account/login/index.html' + '?callback=' + this.callback + '&source' + this.source
        }
      },
      fail: function () {
        if (!form) return
        if (response.status_code == 404) {
          this.showFormError(this.$resetForm.querySelector('.as-invalid-error'))
        }
      }
    })
  }
  updateParams() {          
    this.$emailParam.value = this.email
    this.$tokenParam.value = this.token
  }
}

new ForgotPsw()
