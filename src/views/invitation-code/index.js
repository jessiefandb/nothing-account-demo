const Form = require('scripts/form.js')
const helpers = require('scripts/helpers.js')

const Register = class {
  constructor () {
    
    this.$invitationCode = document.querySelector('.as-invitation-code')
    this.$parent = this.$invitationCode

    this.$invitationCodeForm = this.$parent.querySelector('.as-invitation-code-form')
    this.$skipBtn = this.$parent.querySelector('.as-skip-button')

    // 跳转的页面路径
    this.$path = this.$parent.dataset.nextPage

    this.init()
  } 
  init () {
    this.showPage()
    this.addSkipListener()
    this.submitInvitationCode()
  }
  showPage() {
    document.body.classList.remove('invisible')
  }

  addSkipListener() {
    var that = this
    this.$skipBtn && this.$skipBtn.addEventListener('click', () => {
      this.updatePage()    
    })
  }
  updatePage() {
    var that = this
    if (this.$path) {
      helpers.goToPage(this.$path)
    } else {
      // 不需要设置用户信息，则返回callback页面
      if (that.$source && that.$source != 'store') {
        helpers.redirectTo(that.$source, helpers.getToken())
      }
    }
  }
  submitInvitationCode() {
    var that = this
    let form = this.$invitationCodeForm && new Form(this.$invitationCodeForm, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          that.updatePage()
        }
      },
      fail: function (response) {
        if (!form) return
        this.showFormError(that.$invitationCodeForm.querySelector('.as-invalid-error'))
      }
    })
  }
}

new Register()
