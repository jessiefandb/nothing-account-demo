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
}

new Register()
