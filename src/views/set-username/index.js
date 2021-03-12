const Form = require('scripts/form.js')
const helpers = require('scripts/helpers.js')

const Test = class {
  constructor () {
    this.$setUsername = document.querySelector('.as-set-username')
    this.$parent = this.$setUsername

    this.$setUsernameForm = this.$parent.querySelector('.as-set-username-form')
    this.$usernameParam = this.$setUsernameForm.querySelector('.as-username-param')

    this.$getUsernameForm = this.$parent.querySelector('.as-get-username-form')
    // 跳转的页面路径
    this.$path = this.$parent.dataset.nextPage
    this.$multipass = helpers.getParams('multipass')
    this.$source = helpers.getParams('source')

    // 是否需要更新用户名
    this.$update = false
    // 本人旧用户名
    this.$name = ''

    this.init()
  } 
  init () {
    this.getUsername()
    this.addListenChange()
    this.submitSetUsername()
  }
  getUsername() {
    var that = this
    let form = this.$getUsernameForm && new Form(this.$getUsernameForm, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          if(response.data.username) {
            that.$name = response.data.username
            that.$usernameParam.value = that.$name
          }
        }
      },
      fail: function (response) {
        return
      }
    })
    that.$getUsernameForm.dispatchEvent(new Event('submit', { cancelable: true }))
  }
  addListenChange() {
    var that = this
    this.$usernameParam.addEventListener('change', () => {
      if (that.$usernameParam.value === that.$name) {
        that.$update = false
      } else {
        that.$update = true
      } 
    })
  }
  submitSetUsername() {
    var that = this
    // 设置用户名需要认证
    let form = this.$setUsernameForm && new Form(this.$setUsernameForm, {
      validate: function() {
        if (that.$update) {
          return true
        } else {
          that.updatePage()
          return false
        }
      },
      done: function (response) {
        if (!response.data) return
        if (response.status_code === 200) {
          that.updatePage()
        }
      },
      fail: function (response) {
        if (!form) return
        if (response.status_code === 422) {
          this.showFormError(that.$setUsernameForm.querySelector('.as-already-error'))
        } else {
          this.showFormError(that.$setUsernameForm.querySelector('.as-invalid-error'))
        }
      }
    })
  }
  updatePage() {
    var that = this
    if (this.$path && typeof this.$path !== 'undefined') {
      helpers.goToPage(this.$path)
    } else {
      // 不需要设置用户信息，则返回callback页面
      if (that.$source && that.$source === 'store') {
        that.$multipass && helpers.redirectTo('store', that.$multipass)
      } else {
        helpers.redirectTo(that.$source, helpers.getToken())
      }
    }
  }
}

new Test()
