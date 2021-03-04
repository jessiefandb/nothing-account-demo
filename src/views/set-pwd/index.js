const Form = require('scripts/form.js')
const helpers = require('scripts/helpers.js')

const Register = class {
  constructor () {
    
    this.$setPwd = document.querySelector('.as-set-pwd')
    this.$parent = this.$setPwd

    this.$setPwdForm = this.$parent.querySelector('.as-set-pwd-form') 
    // 跳转的页面路径
    this.$path = this.$parent.dataset.nextPage
    // 邀请码路径
    this.$invitationPath = this.$parent.dataset.invitationPage
    // 若链接中含有email参数
    this.$email = helpers.getParams('email')
    this.$emailParam = this.$parent.querySelectorAll('.as-email-param')

    this.$source = helpers.getParams('source')

    // 初始化multipass
    this.$multipass = null
  

    this.init()
  } 
  init () {
    this.showPage()
    this.renderEmail()
    this.submitSetPwd()
  }
  showPage() {
    document.body.classList.remove('invisible')
  }
  
  // 将url的email参数渲染至表单
  renderEmail() {
    if (!this.$email) return
    if (this.$renderEmail) {
      this.$renderEmail.innerHTML = this.$email
    }
    this.$emailParam && Array.prototype.map.call(this.$emailParam, (param) => {
      param.value = this.$email
    })
  }

  submitSetPwd() {
    var that = this
    console.log(that.$invitationPath)
    let form = this.$setPwdForm && new Form(this.$setPwdForm, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          // 注册成功，设置cookie
          helpers.setToken(response.data.token)
          that.$multipass = response.data.multipass
          that.updatePage()
        }
      },
      fail: function(response) {
        if (!form) return
        if (response.status_code == 422) {
          this.showFormError(that.$setPwdForm.querySelector('.as-user-invalid-error'))
        } else {
          this.showFormError(that.$setPwdForm.querySelector('.as-invalid-error'))
        }   
      }
    })
  }
  updatePage() {
    var that = this
    if (that.$multipass) {
      let param = {
        'multipass': that.$multipass
      }
    }
    if (that.$invitationPath) {
      // 用户来自论坛则去邀请码页面
      if (that.$source && that.$source === 'forum') {
        helpers.goToPage(that.$invitationPath,)
      } else {
        // 如果需要设置用户信息，则跳next page页面
        if (that.$path) {
          helpers.goToPage(that.$path, param)
        } else {
          // 不需要设置用户信息，则返回callback页面
          if (that.$source && that.$source != 'store') {
            helpers.redirectTo(that.$source, helpers.getToken())
          } else {
            that.$multipass && helpers.redirectTo('store', that.$multipass)
          }
        }  
      }
    } else {
      // 没有邀请码页面
      if (that.$path) {
        helpers.goToPage(that.$path, param)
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
}

new Register()
