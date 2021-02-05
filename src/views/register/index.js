
const Register = class {
  constructor () {
    this.$initialPage = document.querySelector('.as-initial-page')
    this.$confirmPage = document.querySelector('.as-confirm-page')

    this.init()
  } 
  init () {
    this.showPage()
    this.renderConfirmEmail()
  }
  showPage () {
    document.body.classList.remove('invisible')
  }
  // click - render confirm
  renderConfirmEmail () {

    this.$initialPage.classList.add('d-none')
    this.$confirmPage.classList.remove('d-none')
    this.addFormEventListener()
  }
  addFormEventListener () {
    this.$form = document.querySelector('.as-register-form')
    var form = this.$form && new Form(this.$form, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          this.renderSetPassword()
        }
      },
      fail: function () {
        if (!form) return
        this.showFormError(normalTip)
      }
    })
  }
  renderSetPassword () {
    var form = this.$form && new Form(this.$form, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          // 设置密码完成后拿到token渲染登录态+跳转return_to页面 or 返回登录？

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
