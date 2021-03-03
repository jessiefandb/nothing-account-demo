// let bus = require('@assets/scripts/events.js')
const Cookie = require('js-cookie')
/**
 * 请求头可能需要Authorization
 */
function ajax (options) {
  if (!options) return

  let xhr = new XMLHttpRequest()
  xhr.open(options.method, options.url)
  // xhr.setRequestHeader('X-Requested-With', 'XMLHttpRequest')
  xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded; charset=UTF-8')
  xhr.setRequestHeader('Accept', 'application/json, text/javascript, */*')

  if (options.needAuthorization) {
    var token = getToken()
    token && xhr.setRequestHeader('Authorization', 'Bearer ' + token)
  }

  xhr.withCredentials = true
  xhr.onload = function () {
    (typeof options.always === 'function') && options.always()

    if (xhr.status === 200 && xhr.responseText) {
      var response = JSON.parse(xhr.responseText)

      if (!response.error) {
        if (typeof options.done === 'function') options.done(response)
      } else if (response.error === 403) {
        // 需要登录, 发出请求登录事件
        // (typeof options.fail === 'function') && options.fail(response)
        // emit('sign-in-required')
      } else if (response.error) {
        if (typeof options.fail === 'function') options.fail(response)
      }
    } else if (xhr.responseText) {
      var response = JSON.parse(xhr.responseText)
      if (typeof options.fail === 'function') options.fail(response)
    }

    // bus.emit(bus.EVENT.HIDE_PROGRESS)
  }

  xhr.addEventListener('progress', function (event) {
    if (event.lengthComputable) {
      let percentComplete = event.loaded / event.total
      console.log(percentComplete)
    }
  }, false)

  // if (options.method.toUpperCase() === 'GET') {
  //   // 如果是 get 请求,无视参数直接发送
  //   xhr.send()
  // } else {
  //   // 如果是 post 请求, 转化下
  //   xhr.send(decodeURI(options.param))
  // }
  xhr.send(decodeURI(options.param))

  // bus.emit(bus.EVENT.SHOW_PROGRESS)
}

/**
 *
 * @param {*} a JSON 数据
 * @description 将 json 格式的数据转化为 formdata
 */
function param (a) {
  let s = []
  let add = function (k, v) {
    v = typeof v === 'function' ? v() : v
    v = v === null ? '' : v === undefined ? '' : v
    s[s.length] = encodeURIComponent(k) + '=' + encodeURIComponent(v)
  }
  var buildParams = function (prefix, obj) {
    let i, len, key

    if (prefix) {
      if (Array.isArray(obj)) {
        for (i = 0, len = obj.length; i < len; i++) {
          buildParams(
            prefix + '[' + (typeof obj[i] === 'object' && obj[i] ? i : '') + ']',
            obj[i]
          )
        }
      } else if (String(obj) === '[object Object]') {
        for (key in obj) {
          buildParams(prefix + '[' + key + ']', obj[key])
        }
      } else {
        add(prefix, obj)
      }
    } else if (Array.isArray(obj)) {
      for (i = 0, len = obj.length; i < len; i++) {
        add(obj[i].name, obj[i].value)
      }
    } else {
      for (key in obj) {
        buildParams(key, obj[key])
      }
    }
    return s
  }

  return buildParams('', a).join('&')
}

// 存储JWT
function setToken ($token) {
  Cookie.set('login_token', $token, { expires: 30 })
}

// 获取JWT
function getToken () {
  return Cookie.get('login_token')
}

// 删除JWT
function removeToken () {
  Cookie.remove('login_token')
}

// go to callback page
function redirectTo ($source, $token) {
  let url = spliceParams($source, $token)
  window.location.href = url
}

// splice url
function spliceParams ($source, $token) {
  let return_to = searchParams('return_to')
  let callback = searchParams('callback')
  if ($source && callback) {
    if ($token) {
      if ($source === 'store') {  
        if (return_to) {
          var redirectUrl = callback + "?token=" + $token + "&return_to=" + return_to
        } else {
          var redirectUrl = callback + "?token=" + $token
        }    
      } else { 
        var redirectUrl = callback + "/" + $token 
      }
    } else {
      var redirectUrl = callback
    }   
  }
  return redirectUrl
}
// get search params
function searchParams (param) {
  let currentUrl = new URL(window.self.location.href)
  let searchParams = new URLSearchParams(currentUrl.search)
  return searchParams.get(param)
}

const Component = {
  setup:
    function (options) {
      this.options = options
      typeof options.beforeCreate === 'function' && options.beforeCreate.call(this)
      this._create()
      typeof options.created === 'function' && options.created.call(this)
    },
  update:
    function () {
      typeof this.options.beforeUpdate === 'function' && this.options.beforeUpdate()
      this._updated()
      typeof this.options.updated === 'function' && this.options.updated()
    },
  destroy:
    function () {
      typeof this.options.beforeDestroy === 'function' && this.options.beforeDestroy()
      this._destory()
      typeof this.options.destoryed === 'function' && this.options.destoryed()
    }
}

module.exports = {
  ajax: ajax,
  param: param,
  setToken: setToken,
  getToken: getToken,
  removeToken: removeToken,
  redirectTo: redirectTo,
  searchParams: searchParams,
  Component: Component
}
