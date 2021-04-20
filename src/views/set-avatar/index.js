require('@layouts/default/theme.js')
require('./index.scss')
const Form = require('scripts/form.js')
const helpers = require('scripts/helpers.js')

const Update = require('scripts/updatePage.js')

// 头像相关功能
const Avatar = class {
  constructor () {
    this.$setAvatar = document.querySelector('.as-set-avatar')
    this.$parent = this.$setAvatar

    this.$choiceForm = this.$parent.querySelector('.as-choice-form')
    this.$wrap = this.$parent.querySelector('.avatar-step-wrap')
    this.$steps = this.$parent.querySelectorAll('.as-step')
    this.$pagination = this.$parent.querySelectorAll('.as-fixed-pagination')
    this.$options = this.$parent.querySelectorAll('.as-option')
    this.$avatarImg = this.$parent.querySelectorAll('.as-avatar-select')

    this.$saveAvatar = this.$parent.querySelector('.as-save-avatar')

    this.$setAvatarForm = this.$parent.querySelector('.as-set-avatar-form')
    this.$avatarParam = this.$setAvatarForm && this.$setAvatarForm.querySelector('.as-avatar-param')

    this.$checked = []
    this.$avatar = ''
    this.init()
  } 
  init () {
    this.updateAvatar()
    this.renderParams()
    this.changePagination()
    this.listenChangeChoice()
    this.listenSaveAvatar()
  }
  renderParams() {
    var that = this
    this.ifNeedMultipass = this.$setAvatarForm.querySelector('.as-need-multipass-param')
    this.$changeUser = helpers.getParams('change')
    if (this.$changeUser) {
      this.ifNeedMultipass.value = '1'
    }
  }
  changePagination() {
    var that = this
    Array.prototype.map.call(that.$pagination, (page) => {
      let currentIndex = page.dataset.index
      let nextBtn = page.querySelector('.as-next')
      nextBtn && nextBtn.addEventListener('click', () => {
        that.goToNext(currentIndex)
      })
      let prevBtn = page.querySelector('.as-prev')
      prevBtn && prevBtn.addEventListener('click', () => {
        that.goToPrev(currentIndex)
      }) 
    })
  }
  goToNext(currentIndex) {
    var that = this
    Array.prototype.map.call(that.$steps, (step) => {
      if (step.dataset.index === currentIndex) {
        step.classList.add('d-none')
      }
      if (step.dataset.index === String(Number(currentIndex) + 1)) {
        step.classList.remove('d-none')
      }
    })
  }
  goToPrev(currentIndex) {
    var that = this
    Array.prototype.map.call(that.$steps, (step) => {
      if (step.dataset.index === currentIndex) {
        step.classList.add('d-none')
      }
      if (step.dataset.index === String(Number(currentIndex) - 1)) {
        step.classList.remove('d-none')
      }
    })
  }
  listenChangeChoice() {
    var that = this
    that.$choiceForm.addEventListener('change', () => {
      that.updateAvatar()
    })
  }
  updateAvatar() {
    var that = this
    that.$checked = that.$parent.querySelectorAll('.as-option:checked')
    that.$avatar = ''
    Array.prototype.map.call(that.$checked, function(option, index) {
      if (index === 0) {
        that.$avatar += option.value
      } else {
        that.$avatar += '-' + option.value
      }   
    })
    let source = that.$wrap.dataset.source + that.$avatar
    Array.prototype.map.call(that.$avatarImg, function(avatar) {
      avatar.src = source
    })
    if (that.$avatarParam) {
      that.$avatarParam.value = source
    }
  }
  listenSaveAvatar() {
    var that = this
    this.$saveAvatar.addEventListener('click', () => {
      // 注册步骤完成，提交头像信息给后端
      that.submitAvatar()
    })
  }
  submitAvatar() {
    var that = this
    let form = this.$setAvatarForm && new Form(this.$setAvatarForm, {
      done: function (response) {
        if (!response.data) return
        if (response.status_code == 200) {
          let $token = response.data.token
          let $multipass = response.data.multipass
          console.log($multipass)
          $token && helpers.setToken(response.data.token)
          $multipass && helpers.setMultipass($multipass)
          // 调用更新页面方法 
          new Update(that.$parent)
        }
      },
      fail: function(response) {
        // 展示报错信息
        this.showFormError(that.$setAvatarForm.querySelector('.as-invalid-error'))
      }
    })
    // 提交表单
    that.$setAvatarForm.dispatchEvent(new Event('submit', { cancelable: true }))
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
      new Avatar()
    }
  }
}
new Page()



