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

    // 邮箱输入表单
    this.$emailForm = this.$parent.querySelector('.as-email-form')
    // email输入
    this.$userEmail = this.$emailForm.querySelector('.as-user-email')

    // 发送验证码表单
    this.$checkEmailForm = this.$parent.querySelector('.as-check-email-form')
    // 发送email参数
    this.$checkEmailParam = this.$checkEmailForm.querySelector('.as-check-email-param')

    this.init()
  } 
  init () {
    // 页面链接加上url参数
    new Links()
    // url中如果有email参数则渲染至输入框
    new Params(this.$parent)

    this.listenEmail()
    this.sendVerificationCode()
  }

  // 输入时，更新所有参数
  listenEmail() {
    var that = this
    this.$userEmail.addEventListener('change', () => {
      that.$checkEmailParam.value = that.$userEmail.value
    })
  }

  // 发送邮箱验证码
  sendVerificationCode() {
    var that = this
    let form = this.$emailForm && new Form(this.$emailForm, {
      // 先进行email验证，成功后才发送邮箱验证码
      async: function() {
        return new Promise((resolve, reject) => {
          that.checkEmail(resolve, reject)
        })
      },
      // email验证失败,显示报错信息
      catch: function (response) { 
      
        this.showFormError(that.$emailForm.querySelector('.as-exist-error'))
        // let $errors = response.errors
        // $errors && this.showFormError($errors)
      },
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
      fail: function(response) {
        // let $errors = response.errors
        // $errors && this.showFormError($errors)
        // 展示报错信息
        this.showFormError(that.$emailForm.querySelector('.as-frequent-error'))
      }
    })
  }

  checkEmail(resolve, reject) {
    var that = this
    let form = this.$checkEmailForm && new Form(this.$checkEmailForm, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          resolve()
        }
      },
      fail: function (response) {
        reject(response)
      }
    })
    // 火狐兼容性，需要cancelable属性
    that.$checkEmailForm.dispatchEvent(new Event('submit', { cancelable: true }))
  }

}

new Register()
