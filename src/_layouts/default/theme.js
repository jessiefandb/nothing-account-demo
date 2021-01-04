import { Toast, Modal } from 'bootstrap/dist/js/bootstrap.esm'
var $message = document.getElementById('message-toast')

if ($message) {
  var toast = new Toast($message)

  document.addEventListener(bus.EVENT.SHOW_SIMPLE_MESSAGE, function (event) {
    var message = event.detail
    var $text = $message.querySelector('.as-toast-body')
    var $title = $message.querySelector('.as-toast-title')
    if ($text) $text.textContent = message && message.description
    if ($title) $title.textContent = message && message.title
    toast.show()
  })
  
}