require('dotenv').config()
const _ = require('lodash')
const InMemoryCache = require("apollo-cache-inmemory").InMemoryCache
const ApolloClient = require("apollo-client").ApolloClient
const gql = require("graphql-tag")
const PrismicLink = require("apollo-link-prismic").PrismicLink
const PrismicDOM = require('prismic-dom')

const client = new ApolloClient({
  link: PrismicLink({
    uri: process.env.PRISMIC_GRAPHQL_ENDPOINT,
    accessToken: process.env.PRISMIC_ACCESSTOKEN
  }),
  cache: new InMemoryCache({
    // resultCaching: false
  })
})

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
