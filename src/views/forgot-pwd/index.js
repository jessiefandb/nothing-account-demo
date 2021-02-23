const Form = require('../../scripts/form.js')

const ForgotPwd = class {
  constructor () {
    this.$forgotPwd = document.querySelector('.as-forgot-password')
    this.$successPage = document.querySelector('.as-success-page')

    // record email
    this.$userEmail = this.$forgotPwd.querySelector('.as-user-email')
    this.$renderEmail = this.$successPage.querySelector('.as-render-email')

    this.init()
  } 
  init () {
    this.showPage()
    this.submitForgotPwd()
  }
  showPage () {
    document.body.classList.remove('invisible')
  }
  submitForgotPwd() {
    var that = this
    this.$forgotPwdform = document.querySelector('.as-forgot-pwd-form')
    var form = this.$forgotPwdform && new Form(this.$forgotPwdform, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          this.renderSuccessPage()
        }
      },
      fail: function (response) {
        if (!form) return
        if (response.status_code == 404) {
          form.showFormError(that.$forgotPwdform.querySelector('.as-invalid-error'))
        }       
      }
    })
  }
  renderSuccessPage () {
    this.$forgotPwd.classList.add('d-none')
    this.$successPage.classList.remove('d-none')
    this.renderEmail()
  }
  renderEmail() {
    let email = this.$userEmail.value
    if (this.$renderEmail) {
      this.$renderEmail.innerHTML = email
    }
  }
}

new ForgotPwd()
