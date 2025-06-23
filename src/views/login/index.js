require('@layouts/default/theme.js')
const Hogan = require('hogan.js')
const Form = require('scripts/form.js')
const helpers = require('scripts/helpers.js')
const Links = require('scripts/renderLinks.js')
const Visible = require('scripts/visibleControl.js')
const domainConfig = require('../../config/domains.js')

const Login = class {
  constructor () {
    this.$loginTempWrap = document.querySelector('.as-login-template-wrap')
    this.$loginTemp = document.querySelector('.as-login-template')

    // 参数
    this.$source = helpers.getParams('source')

    this.$returnToParam = helpers.getParams('return_to')
    this.$storeParam = helpers.getParams('store')

    this.init()
  }
  
  init() {
    this.ifLogin()
  }

  ifLogin() {
    let token = helpers.getToken()
    if (!token) {
      // 没有登录则渲染登录表单
      this.renderLogin()
    } else {
      // 验证token
      this.verifyLogin()
    }
  }
  renderLogin() {
    document.body.classList.remove('invisible')
    const source = helpers.getParams('source')
    const returnTo = helpers.getParams('return_to')
    
    // 默认域名
    let domain = domainConfig.nothingTechDomain
    
    // 只有当returnTo是有效URL且source为store时才进行域名替换
    if (source === 'store' && returnTo && returnTo !== 'null' && returnTo !== 'undefined') {
      try {
        const urlData = new URL(returnTo)
        const origin = urlData.origin
        domain = origin
      } catch (error) {
        console.warn('Invalid returnTo URL:', returnTo, error)
        // 使用默认域名，不做处理
      }
    }
    
    if (this.$loginTemp && this.$loginTempWrap) {
      let html = Hogan.compile(this.$loginTemp.innerHTML, {delimiters: '<% %>'})
      this.$loginTempWrap.innerHTML = html && html.render({
        domain
      })
    }
    new Links()
    new Visible()
    this.submitLogin()
    this.initVerification()
  }
  initVerification() {
    const that = this
    const $verificationContent = document.querySelector('.as-verify-code-content')
    if (!$verificationContent) return
    if (this.$source !== 'forum') {
      $verificationContent.remove()
      return
    }
    
    const $getCodeBtn = $verificationContent.querySelector('.as-get-verify')
    const $getCodeTips = $verificationContent.querySelector('.as-sent-tips')

    this.$loginForm.email.addEventListener('input', () => {
      if (this.$loginForm.email.value && this.$loginForm.password.value) {
        $getCodeBtn.disabled = false
      } else {
        $getCodeBtn.disabled = true
      }
    })

    this.$loginForm.password.addEventListener('input', () => {
      if (this.$loginForm.email.value && this.$loginForm.password.value) {
        $getCodeBtn.disabled = false
      } else {
        $getCodeBtn.disabled = true
      }
    })

    $verificationContent.classList.remove('d-none')

    $getCodeBtn && $getCodeBtn.addEventListener('click', () => {
      if (this.$loginForm.email.value) {
        fetch($getCodeBtn.dataset.action, {
          method: "POST",
          headers: {
            'Content-Type': 'application/json'
          }, 
          body: JSON.stringify({
            email: this.$loginForm.email.value,
            channel: 'login'
          })
        })
        .then(response => {
          if (!response.ok) {
            this.form.showFormError(that.$loginForm.querySelector('.as-other-error'))
            throw new Error('Network response was not OK')
          }
          return response.json()
        })
        .then(response => {
          $getCodeBtn.classList.add('disabled')
          $getCodeTips && $getCodeTips.classList.remove('d-none')
          const changeBtnStatus = setTimeout(() => {
            clearTimeout(changeBtnStatus)
            $getCodeBtn.classList.remove('disabled')
            $getCodeTips && $getCodeTips.classList.add('d-none')
          }, 60000)
        })
        .catch((error) => {
          this.form.showFormError(that.$loginForm.querySelector('.as-other-error'))
          throw new Error('Network response was not OK')
        })
      }  
    })

  }
  submitLogin() {
    var that = this
    this.$loginForm = this.$loginTempWrap.querySelector('.as-login-form')
    // 更新表单参数（是否需要multipass)
    this.updateParams(this.$loginForm, false)

    this.form = this.$loginForm && new Form(that.$loginForm, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          
          let $token = response.data.token
          let $multipass = response.data.multipass
          $token && helpers.setToken(response.data.token)
          $multipass && helpers.setMultipass($multipass)
          let $web3Token = response.data.web3token
          $web3Token && helpers.setWeb3Token($web3Token)
          that.updatePage()

        }
      },
      fail: function (response) {
        if (this.form) return
        
        if (response.status_code === 401 || response.status_code === 404) {
          this.showFormError(that.$loginForm.querySelector('.as-invalid-error'))
        } else {
          this.showFormError(that.$loginForm.querySelector('.as-other-error'))
        }
      }
    })
  }
  updateParams($form, $needMultipass) {
    let source = $form.querySelector('.as-source-param')
    let returnTo = $form.querySelector('.as-return-to-param')
    let store = $form.querySelector('.as-store-param')
    let multipass = $form.querySelector('.as-need-multipass-param')
    let web3token = $form.querySelector('.as-need-web3token-param')
    if (this.$source !== 'store') {
      if (this.$source == 'web3' && web3token) {
        web3token.value = 1
      }
      // 来源不是商城则multipass参数为0
      if(source) source.value = this.$source
      if ($needMultipass && multipass) {
        multipass.value = 0
      }
    } else if (this.$source === 'store') {
      // 来源为商城则渲染相关参数
      if ($needMultipass && multipass) {
        multipass.value = 1
      }
      if(source) source.value = this.$source
      if (returnTo && this.$returnToParam) returnTo.value = this.$returnToParam
      if (store && this.$storeParam) store.value = this.$storeParam
    }
  }
  
  verifyLogin() {
    var that = this
    this.$verifyForm = document.querySelector('.as-verify-form')
    this.updateParams(this.$verifyForm, true)
    var form = this.$verifyForm && new Form(this.$verifyForm, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {

          let $multipass = response.data.multipass
          $multipass && helpers.setMultipass($multipass)
          let $web3Token = response.data.web3token
          $web3Token && helpers.setWeb3Token($web3Token)
          that.updatePage()

        }
      },
      fail: function () {
        // 清除cookie，渲染登录页面
        helpers.removeToken()
        helpers.removeMultipass()
        helpers.removeWeb3Token()
        that.renderLogin()
      }
    })
    that.$verifyForm.dispatchEvent(new Event('submit', { cancelable: true }))
  }

  updatePage() {
    var that = this
    if (that.$source && that.$source === 'store') {
      helpers.redirectTo(that.$source, helpers.getMultipass())
    } else {
      helpers.redirectTo(that.$source, helpers.getToken())
    }
  }
}

new Login()
