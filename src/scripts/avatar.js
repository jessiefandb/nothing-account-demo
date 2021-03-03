const Form = require('scripts/form.js')
const helpers = require('scripts/helpers.js')

const Avatar = class {
  constructor ($parent) {
    this.$parent = $parent
    this.$steps = $parent.querySelectorAll('.as-step')
    this.$pagination = $parent.querySelectorAll('.as-fixed-pagination')

    this.$options = this.$parent.querySelectorAll('.as-option')

    this.$avatarImg = this.$parent.querySelectorAll('.as-avatar-select')

    this.$checked = []
    this.$avatar = ''
  
    this.init()
  } 
  init () {
    this.changePagination()
    this.listenChange()
  }

  changePagination() {
    var that = this
    Array.prototype.map.call(that.$pagination, (page) => {
      let currentIndex = page.dataset.index
      let nextBtn = page.querySelector('.as-next')
      nextBtn.addEventListener('click', () => {
        that.goToNext(currentIndex)
      })
      let prevBtn = page.querySelector('.as-prev')
      prevBtn.addEventListener('click', () => {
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
  listenChange() {
    var that = this
    Array.prototype.map.call(that.$options, (option) => {
      option.addEventListener('change', () => { 
        that.updateAvatar()
      })  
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
    Array.prototype.map.call(that.$avatarImg, function(avatar) {
      avatar.src = avatar.dataset.source + that.$avatar
    })
  }
}

module.exports = Avatar
