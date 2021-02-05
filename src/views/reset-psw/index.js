
const ForgotPsw = class {
  constructor () {
    this.init()
  } 
  init () {
    this.showPage()
    this.addFormEventListener()
  }
  showPage () {
    document.body.classList.remove('invisible')
  }
  addFormEventListener () {
    this.$form = document.querySelector('.as-forgot-psw-form')
    var form = this.$form && new Form(this.$form, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          this.renderSuccessPage()
          this.renderEmail()
        }
      },
      fail: function () {
        if (!form) return
        this.showFormError(normalTip)
      }
    })
  }
  renderSuccessPage () {
  }
  renderEmail () {

  }
}

new ForgotPsw()
