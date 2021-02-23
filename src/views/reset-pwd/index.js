const Form = require('scripts/form.js')
const helpers = require('scripts/helpers.js')

const ForgotPsw = class {
  constructor () {
    this.$email = helpers.searchParams('email')
    this.$token = helpers.searchParams('token')

    this.$source = helpers.searchParams('source')
    this.$callback = helpers.searchParams('callback')

    this.$resetForm = document.querySelector('.as-reset-pwd-form')
    this.$emailParam = this.$resetForm.querySelector('.as-email-param')
    this.$tokenParam = this.$resetForm.querySelector('.as-token-param')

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
    
    let form = that.$resetForm && new Form(that.$resetForm, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          // 不自动登录,显示重置成功页面
          // 暂时重定向至登录页面
          window.location.href = 'http://localhost:8081/login/' + '?callback=' + that.$callback + '&source' + that.$source
        }
      },
      fail: function () {
        if (!form) return  
        this.showFormError(that.$resetForm.querySelector('.as-invalid-error'))
      }
    })
  }
  updateParams() {
    var that = this        
    this.$emailParam.value = that.$email
    this.$tokenParam.value = that.$token
  }
}

new ForgotPsw()
