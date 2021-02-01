const _ = require('lodash')
const client = require('../../_server/client')
const gql = require("graphql-tag")
const format = require('../../_server/prismic/format')

const loginPage = client.query({
  query: gql` {
    allAccounts {
      edges { 
        node {
          _meta {
            uid
            lang
          }
          page_title
          page_description
          handle
        }
      }
    }
  }
  `
})
.then(response => {
  const obj = _.get(response, 'data.allAccounts')
  // console.log(JSON.stringify(obj, null, 2))
  return format.accounts(obj.edges)
}).catch(error => {
  console.error(error)
})

module.exports = loginPage

