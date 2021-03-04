
const Form = require('scripts/form.js')
const helpers = require('scripts/helpers.js')


const Test = class {
  constructor () {
    // step sections
    this.$initialSection = document.querySelector('.as-initial-section')
    this.$confirmSection = document.querySelector('.as-confirm-section')
    this.$setPwd = document.querySelector('.as-set-pwd')
    this.$invitationCode = document.querySelector('.as-invitation-code')
    this.$setUsername = document.querySelector('.as-set-username')
    this.$setAvatar = document.querySelector('.as-set-avatar')
    
    // 邮箱输入
    this.$emailForm = document.querySelector('.as-email-form')
    this.$checkEmailForm = document.querySelector('.as-check-email-form')

    this.$source = helpers.getParams('source')

    // record email
    this.$userEmail = this.$initialSection.querySelector('.as-user-email')
    this.$renderEmail = this.$confirmSection.querySelector('.as-render-email')
    this.$emailParam = document.querySelectorAll('.as-email-param')

    // send again and countdown
    this.$sendAgain = this.$confirmSection.querySelector('.as-send-again')
    this.$countdownWrap = this.$confirmSection.querySelector('.as-countdown-wrap')
    this.$countdownNumber = this.$countdownWrap.querySelector('.as-countdown-number')

    this.init()
  } 
  init () {
    this.showPage()
    this.submitEmail()
  }
  showPage() {
    document.body.classList.remove('invisible')
  }
  // submit email for verification code
  submitEmail() {
    var that = this
    // 提交邮箱信息表单
    let form = this.$emailForm && new Form(this.$emailForm, {
      validate: function () {
        // 请求注册接口判断邮箱可用/被占用
        that.checkEmail()
      },
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          // show verification page
          if (that.$confirmSection.classList.contains('d-none')) {
            that.renderConfirm()
          } else {
            that.initCountdown()
          }    
        }
      },
      fail: function (response) {
        if (!form) return
        if (that.$confirmSection.classList.contains('d-none')) {
          if (response.status_code == 429) {
            this.showFormError(that.$emailForm.querySelector('.as-frequent-error'))
          } else {
            this.showFormError(that.$emailForm.querySelector('.as-invalid-error'))
          }
        }
      }
    })
  }

  checkEmail() {
    var that = this
    this.renderEmail()
    this.$checkEmailForm && new Form(this.$checkEmailForm, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          // 校验成功，邮箱可用，返回验证结果
          return true
        }
      },
      fail: function (response) {
        if (!form) return
        // 邮箱不可用，展示报错信息，返回验证结果
        this.showFormError(that.$checkEmailForm.querySelector('.as-invalid-error'))
        return false
      }
    })
    // 触发邮箱验证表单提交事件
    this.$checkEmailForm.dispatchEvent(new Event('submit'))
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
    var that = this
    let change = this.$confirmSection.querySelector('.as-change')
    change.addEventListener('click', () => {
      that.updateEmail()
    })
  }
  updateEmail() {
    this.$confirmSection.classList.add('d-none')
    this.$initialSection.classList.remove('d-none')
  }
  addSendAgainListener() {
    var that = this
    this.$sendAgain.addEventListener('click', () => {
      that.reSubmitEmail()
      that.initCountdown()
    })
  }
  reSubmitEmail() {
    var that = this
    // 提交表单
    that.$emailForm.dispatchEvent(new Event('submit'))
  }
  initCountdown() {
    this.$sendAgain.classList.add('d-none')
    this.$countdownWrap.classList.remove('d-none')
    // interval time
    let timer = 20
    this.$countdownNumber.innerHTML = timer
    let countdown = setInterval(() => {
      timer = timer - 1
      this.$countdownNumber.innerHTML = timer
      if (timer < 1) {
        clearInterval(countdown)
        this.$countdownWrap.classList.add('d-none')
        this.$sendAgain.classList.remove('d-none')
      }
    },1000)
  }
  submitVerification() {
    var that = this
    this.$verificationForm = this.$confirmSection.querySelector('.as-verification-form')
    let form = this.$verificationForm && new Form(this.$verificationForm, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          that.renderSetPwd()
        }
      },
      fail: function (response) {
        if (!form) return
        if (response.status_code == 429) {
          this.showFormError(that.$verificationForm.querySelector('.as-frequent-error'))
        } else {
          this.showFormError(that.$verificationForm.querySelector('.as-invalid-error'))
        }
      }
    })
  }
  renderSetPwd () {
    this.$confirmSection.classList.add('d-none')
    this.$setPwd.classList.remove('d-none')
    this.submitSetPwd()
  }
  submitSetPwd() {
    var that = this
    this.$setPwdForm = document.querySelector('.as-set-pwd-form') 
    let form = this.$setPwdForm && new Form(this.$setPwdForm, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          // 注册成功，设置已登录cookie
          helpers.setToken(response.data.token)
          if (that.$source === 'forum') {
            that.renderInvitationCode()
          } else {
            that.renderSetUsername()
          }
        }
      },
      fail: function(response) {
        if (!form) return
        this.showFormError(that.$setPwdForm.querySelector('.as-invalid-error'))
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
    var that = this
    this.$invitationCodeForm = document.querySelector('.as-invitation-code-form')
    let form = this.$invitationCodeForm && new Form(this.$invitationCodeForm, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          that.renderSetUsername()
        }
      },
      fail: function (response) {
        if (!form) return
        this.showFormError(that.$invitationCodeForm.querySelector('.as-invalid-error'))
      }
    })
  }
  addSkipListener() {
    var that = this
    this.$skipBtn = this.$invitationCode.querySelector('.as-skip-button')
    this.$skipBtn && this.$skipBtn.addEventListener('click', () => {
      that.renderSetUsername()
    })
  }
  renderSetUsername() {
    this.$invitationCode.classList.add('d-none')
    this.$setPwd.classList.add('d-none')
    this.$setUsername.classList.remove('d-none')
    this.submitSetUsername()
  }
  submitSetUsername() {
    var that = this
    this.$setUsernameForm = document.querySelector('.as-set-username-form')
    let form = this.$setUsernameForm && new Form(this.$setUsernameForm, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          that.renderSetAvatar()
        }
      },
      fail: function (response) {
        if (!form) return
        this.showFormError(that.$setUsernameForm.querySelector('.as-invalid-error'))
      }
    })
  }
  renderSetAvatar() {
    this.$setUsername.classList.add('d-none')
    this.$setAvatar.classList.remove('d-none')
    this.$setAvatar && new Avatar(this.$setAvatar)
  }
}

new Test()
