require('@layouts/default/theme.js')
const Form = require('scripts/form.js')
const helpers = require('scripts/helpers.js')

const Update = require('scripts/updatePage.js')

const Invitation = class {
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
    this.addSkipListener()
    this.submitInvitationCode()
  }
  addSkipListener() {
    var that = this
    this.$skipBtn && this.$skipBtn.addEventListener('click', () => {
      new Update(that.$parent)
    })
  }
  submitInvitationCode() {
    var that = this
    let form = this.$invitationCodeForm && new Form(this.$invitationCodeForm, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          new Update(that.$parent)
        }
      },
      fail: function (response) {
        if (!form) return
        this.showFormError(that.$invitationCodeForm.querySelector('.as-invalid-error'))
      }
    })
  }
}


// 页面流相关功能
const Page = class {
  constructor () {
    this.init()
  }
  init () {
    this.ifLogin()
  }
  ifLogin() {
    var that = this
    let token = helpers.getToken()
    if (!token) {
      // 从其他系统登出，未登录态则跳转至登录页面
      // 添加redirect_to参数（登录后需优先返回的参数）
      let currentUrl = window.self.location.origin + window.self.location.pathname
      let params = {
        'redirect_to': currentUrl
      }
      helpers.goToPage('login/', params)
    } else {
      // 已登录的话则初始化页面
      document.body.classList.remove('invisible')
      new Invitation()
    }
  }
}
new Page()
