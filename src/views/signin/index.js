require('../../_layouts/default/theme')

const response = {
  "data": {
    "allLog_ins": {
      "edges": [
        {
          "node": {
            "_meta": {
              "uid": "sign-in"
            },
            "title": [
              {
                "type": "heading1",
                "text": "LOG IN TO YOUR ACCOUNT",
                "spans": []
              }
            ],
            "description": null,
            "page_title": [
              {
                "type": "heading6",
                "text": "Sign in",
                "spans": []
              }
            ],
            "email_field_label": [
              {
                "type": "paragraph",
                "text": "Email",
                "spans": []
              }
            ],
            "password_field_label": [
              {
                "type": "paragraph",
                "text": "Password",
                "spans": []
              }
            ],
            "submit_button_label": [
              {
                "type": "paragraph",
                "text": "Log in",
                "spans": []
              }
            ],
            "forgot_password_link": null,
            "sign_up_link": null,
            "sign_up_link_label": [
              {
                "type": "paragraph",
                "text": "Create Account",
                "spans": []
              }
            ],
            "email_format_error_message": [
              {
                "type": "paragraph",
                "text": "Please enter a valid email address.",
                "spans": []
              }
            ],
            "default_error_message": null,
            "mismatch_error_message": [
              {
                "type": "paragraph",
                "text": "Your email or password was entered incorrectly.",
                "spans": []
              }
            ],
            "sso_login_title": null
          }
        }
      ]
    }
  }
}


function format (raw) {
  const edges = raw.data.allLog_ins.edges
  const data = edges.map(edge => {
    return {
      handle: edge.node._meta.uid,
      title: edge.node.title[0].text,
      email_field_label: edge.node.email_field_label[0].text,
      password_field_label: edge.node.password_field_label[0].text,
      submit_button_label: edge.node.submit_button_label[0].text,
      sign_up_link_label: edge.node.sign_up_link_label[0].text,
      email_format_error_message: edge.node.email_format_error_message[0].text,
      mismatch_error_message: edge.node.mismatch_error_message[0].text
    }
  }) 
  return data
}

const data = format(response)[0]
console.log(data)

