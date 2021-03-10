const Form = require('scripts/form.js')
const helpers = require('scripts/helpers.js')
const Links = require('scripts/renderLinks.js')
const Params = require('scripts/renderParams.js')

const Register = class {
  constructor () {

    this.$registerSection = document.querySelector('.as-register-section')
    this.$parent = this.$registerSection

    // 跳转的页面路径
    this.$path = this.$parent.dataset.nextPage
    // 邮箱表单
    this.$emailForm = this.$parent.querySelector('.as-email-form')
    // email输入
    this.$userEmail = this.$parent.querySelector('.as-user-email')

    this.init()
  } 
  init () {
    new Links()
    new Params(this.$parent)
    this.checkEmail()
  }

  checkEmail() {
    var that = this
    let form = this.$emailForm && new Form(this.$emailForm, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          let currentEmail = that.$userEmail.value
          let params = {
            'email': currentEmail
          }
          // 校验成功，邮箱可用, 跳转至邮箱验证页面
          helpers.goToPage(that.$path, params)
        }
      },
      fail: function (response) {
        if (!form) return
        this.showFormError(that.$emailForm.querySelector('.as-exist-error'))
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
}

new Register()
