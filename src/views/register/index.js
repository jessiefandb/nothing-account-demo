const Form = require('../../scripts/form.js')
const helpers = require('../../scripts/helpers.js')

const Register = class {
  constructor () {
    // step sections
    this.$initialSection = document.querySelector('.as-initial-section')
    this.$confirmSection = document.querySelector('.as-confirm-section')
    this.$setPwd = document.querySelector('.as-set-pwd')
    this.$invitationCode = document.querySelector('.as-invitation-code')
    this.$setUsername = document.querySelector('.as-set-username')

    this.source = helpers.searchParams('source')

    // record email
    this.$userEmail = this.$initialSection.querySelector('.as-user-email')
    this.$renderEmail = this.$confirmSection.querySelector('.as-render-email')
    this.$emailParam = document.querySelectorAll('.as-email-param')

    this.init()
  } 
  init () {
    this.showPage()
    // this.submitEmail()
    this.renderConfirm()
  }
  showPage() {
    document.body.classList.remove('invisible')
  }
  // submit email for verification code
  submitEmail() {
    this.$getCodeForm = document.querySelector('.as-get-verification-code-form')
    let form = this.$getCodeForm && new Form(this.$getCodeForm, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          // show verification page
          this.renderConfirm()
        }
      },
      fail: function () {
        if (!form) return
        this.showFormError(normalTip)
      }
    })
  }
  // render verification
  renderConfirm () {
    this.$initialSection.classList.add('d-none')
    this.$confirmSection.classList.remove('d-none')
    this.renderEmail()

    this.addChangeEmailListener()
    this.addSendAgainListener()

    this.submitVerification()
  }
  renderEmail() {
    let email = this.$userEmail.value
    if (this.$renderEmail) {
      this.$renderEmail.innerHTML = email
    }
    Array.prototype.map.call(this.$emailParam, (param) => {
      param.value = email
    })
  }
  addChangeEmailListener() {
    let change = this.$confirmSection.querySelector('.as-change')
    change.addEventListener('click', this.updateEmail())
  }
  updateEmail() {
    this.$confirmSection.classList.add('d-none')
    this.$initialSection.classList.remove('d-none')
  }
  addSendAgainListener() {
    let sendAgain = this.$confirmSection.querySelector('.as-send-again')
    sendAgain.addEventListener('click', this.$getCodeForm.dispatchEvent(new Event('submit')))
  }
  submitVerification() {
    this.$verificationForm = this.$confirmSection.querySelector('.as-verification-form')
    let form = this.$verificationForm && new Form(this.$verificationForm, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          this.renderSetPwd()
        }
      },
      fail: function () {
        if (!form) return
        this.showFormError(normalTip)
      }
    })
  }
  renderSetPwd () {
    this.$confirmSection.classList.add('d-none')
    this.$setPwd.classList.remove('d-none')
    this.submitSetPwd()
  }
  submitSetPwd() {
    this.$setPwdForm = document.querySelector('.as-set-pwd-form')
    let form = this.$setPwdForm && new Form(this.$setPwdForm, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          // 注册成功，设置已登录cookie
          helpers.setToken(helpers.getToken())
          if (this.source === 'forum') {
            this.renderInvitationCode()
          } else {
            this.renderSetUsername()
          }  
        }
      },
      fail: function() {
        if (!form) return
        this.showFormError(normalTip)
      }
    })
  }

  renderInvitationCode() {
    this.$setPwd.classList.add('d-none')
    this.$invitationCode.classList.remove('d-none')

    this.addSkipListener()
    this.submitInvitationCode()  
  }
  submitInvitationCode() {
    this.$invitationCodeForm = document.querySelector('.as-invitation-code-form')
    let form = this.$invitationCodeForm && new Form(this.$invitationCodeForm, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          this.renderSetUsername()
        }
      },
      fail: function () {
        if (!form) return
        this.showFormError(normalTip)
      }
    })
  }
  addSkipListener() {
    this.$skipBtn = this.$invitationCode.querySelector('.as-skip-button')
    this.$skipBtn && this.$skipBtn.addEventListener('click', this.renderSetUsername())
  }
  renderSetUsername() {
    this.$invitationCode.classList.add('d-none')
    this.$setUsername.classList.remove('d-none')
    this.submitSetUsername()
  }
  submitSetUsername() {
    this.$setUsernameForm = document.querySelector('.as-set-username-form')
    let form = this.$setUsernameForm && new Form(this.$setUsernameForm, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          // this.renderSetAvatar()
        }
      },
      fail: function () {
        if (!form) return
        this.showFormError(normalTip)
      }
    })

  }
}

new Register()
