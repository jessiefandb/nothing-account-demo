const _ = require('lodash')
const client = require('../../_server/client')
const gql = require("graphql-tag")
const PrismicDOM = require('prismic-dom')

const posts = client.query({
  query: gql` {
    allPosts {
      edges {
        node {
          _meta {
            uid
            lang
          }
          title
          content
          excerpt
        }
      }
    }
  }
  `
})
.then(response => {
  const obj = _.get(response, 'data.allPosts')
  // console.log(JSON.stringify(obj, null, 2))
  return { posts: format(obj.edges) }
}).catch(error => {
  console.error(error)
})

function format (edges) {
  return edges && edges.map( edge => {
    // 将 RichText 变成 html 输出
    edge.node.content_html = PrismicDOM.RichText.asHtml(edge.node.content)
    return edge
  })
}

module.exports = posts
