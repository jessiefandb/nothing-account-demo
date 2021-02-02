const _ = require('lodash')
const client = require('../../_server/client')
const gql = require("graphql-tag")
const PrismicDOM = require('prismic-dom')

const loginPage = client.query({
  query: gql` {
    allLog_ins {
      edges {
        node {
          _meta {
            uid
          }
          title
          description
          page_title
          email_field_label
          password_field_label
          submit_button_label
          forgot_password_link {
            _linkType 
            __typename
            ...on _ExternalLink {
              url
            }
          }
          forgot_password_link_label
          sign_up_link {
            _linkType
            ...on _ExternalLink {
              url
            }
          } 
          sign_up_link_label
          email_format_error_message
          default_error_message
          mismatch_error_message
          sso_login_title
        }
      }
    }
  }
  `
})
.then(response => {
  const obj = _.get(response, 'data.allLog_ins')
  // console.log(JSON.stringify(obj, null, 2))
  return { loginPage: format(obj.edges) }
}).catch(error => {
  console.error(error)
})

function format (edges) {
  return edges && edges.map(edge => {
    const node = edge.node
    return Object.assign({}, formatText(node))
  })
}
function formatText (node) {
  return {
    title: node.title[0].text,
    email_field_label: node.email_field_label[0].text,
    password_field_label: node.password_field_label[0].text,
    forgot_password_link_label: node.forgot_password_link_label[0].text,
    submit_button_label: node.submit_button_label[0].text,
    sign_up_link_label: node.sign_up_link_label[0].text,
    email_format_error_message: node.email_format_error_message[0].text,
    mismatch_error_message: node.mismatch_error_message[0].text,
    forgot_password_link: PrismicDOM.Link.url(node.forgot_password_link),
    sign_up_link: PrismicDOM.Link.url(node.sign_up_link)
  }
}

module.exports = loginPage

