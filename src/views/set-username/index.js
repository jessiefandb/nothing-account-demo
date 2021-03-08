const Form = require('scripts/form.js')
const helpers = require('scripts/helpers.js')

const Test = class {
  constructor () {
    this.$setUsername = document.querySelector('.as-set-username')
    this.$parent = this.$setUsername

    this.$setUsernameForm = this.$parent.querySelector('.as-set-username-form')
    // 跳转的页面路径
    this.$path = this.$parent.dataset.nextPage
    this.$multipass = helpers.getParams('multipass')
    this.$source = helpers.getParams('source')

    this.init()
  } 
  init () {
    this.submitSetUsername()
  }
  submitSetUsername() {
    var that = this
    // 设置用户名需要认证
    let form = this.$setUsernameForm && new Form(this.$setUsernameForm, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          that.updatePage()
        }
      },
      fail: function (response) {
        if (!form) return
        if (response.status_code == 422) {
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
      if (that.$source && that.$source != 'store') {
        helpers.redirectTo(that.$source, helpers.getToken())
      } else {
        that.$multipass && helpers.redirectTo('store', that.$multipass)
      }
    }
  }
}

new Test()
