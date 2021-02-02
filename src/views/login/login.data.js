const _ = require('lodash')
const client = require('../../_server/client')
const gql = require("graphql-tag")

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
  return { loginPage: format(obj.edges) }
}).catch(error => {
  console.error(error)
})   
function format (edges) {  
  return edges && edges.map( edge => {
    const node = edge.node
    node.title = _.get(node, 'page_title[0].text'),
    node.description = _.get(node, 'page_description[0].text')
    return edge
  })
}

module.exports = loginPage

