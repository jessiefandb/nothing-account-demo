require('./index.scss')
const Form = require('scripts/form.js')
const helpers = require('scripts/helpers.js')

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
    this.changePagination()
    this.listenChangeChoice()
    this.listenSaveAvatar()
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
          new Page(that.$parent)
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
new Avatar()

const Page = class {
  constructor ($parent) {
    this.$parent = $parent
    // 跳转的页面路径
    this.$path = this.$parent.dataset.nextPage
    this.$multipass = helpers.getParams('multipass')
    this.$source = helpers.getParams('source')
    this.init()
  } 
  init () {
    this.updatePage()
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

