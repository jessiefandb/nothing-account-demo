const Form = require('scripts/form.js')
const helpers = require('scripts/helpers.js')


const Verify = class {
  constructor () {

    this.$verifySection = document.querySelector('.as-verify-section')
    this.$parent = this.$verifySection

    // 跳转的页面路径
    this.$path = this.$parent.dataset.nextPage
    this.$prevPath = this.$parent.dataset.prevPage
    // 若链接中含有email参数
    this.$email = helpers.getParams('email')
    // 验证码表单
    this.$verifyForm = this.$parent.querySelector('.as-verification-form')
    // 发送验证码表单
    this.$emailForm = this.$parent.querySelector('.as-email-form')

    // 渲染email
    this.$renderEmail = this.$parent.querySelector('.as-render-email')
    this.$emailParam = this.$parent.querySelectorAll('.as-email-param')

    // send again and countdown
    this.$sendAgain = this.$parent.querySelector('.as-send-again')
    this.$countdownWrap = this.$parent.querySelector('.as-countdown-wrap')
    this.$countdownNumber = this.$countdownWrap.querySelector('.as-countdown-number')

    // 验证码表单初始化
    this.$form = null

    this.init()
  } 
  init () {
    this.showPage()
    this.renderEmail()

    this.submitVerification()
    this.sendVerificationCode()

    this.addChangeEmailListener()
    this.addSendAgainListener()

  }
  showPage() {
    document.body.classList.remove('invisible')
  }
  // 将url的email参数渲染至展示dom及表单
  renderEmail() {
    if (!this.$email) return
    if (this.$renderEmail) {
      this.$renderEmail.innerHTML = this.$email
    }
    this.$emailParam && Array.prototype.map.call(this.$emailParam, (param) => {
      param.value = this.$email
    })
  }
  // 绑定验证码提交事件
  submitVerification() {
    var that = this   
    this.$form = this.$verifyForm && new Form(this.$verifyForm, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          helpers.goToPage(that.$path)
        }
      },
      fail: function (response) {
        if (this.$form) return 
        this.showFormError(that.$verifyForm.querySelector('.as-invalid-error'))
      }
    })
  }
  // 发送邮箱验证码
  sendVerificationCode() {
    if (!this.$email) return
    var that = this
    let form = this.$emailForm && new Form(this.$emailForm, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          // 验证码发送成功后开始倒计时
          that.initCountdown()
        }
      },
      fail: function(response) {
        // 展示报错信息
        that.$form.showFormError(that.$verifyForm.querySelector('.as-frequent-error'))
      }
    })
    // 提交表单
    this.$emailForm.dispatchEvent(new Event('submit'))
  }
  addChangeEmailListener() {
    var that = this
    let change = this.$parent.querySelector('.as-change')
    change.addEventListener('click', () => {
      // 返回注册页
      helpers.goToPage(that.$prevPath)
    })
  }

  // 重新发送邮件验证码
  addSendAgainListener() {
    var that = this
    this.$sendAgain.addEventListener('click', () => {   
      that.sendVerificationCode()
    })
  }
  initCountdown() {
    this.$sendAgain.classList.add('d-none')
    this.$countdownWrap.classList.remove('d-none')
    // 发送验证码的间隔时间
    let timer = parseInt(this.$countdownNumber.dataset.interval)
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
}

new Verify()
