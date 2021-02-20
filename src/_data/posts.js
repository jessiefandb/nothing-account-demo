const client = require('../_server/client')
const gql = require('graphql-tag')
const _ = require('lodash')
const PrismicDom = require('prismic-dom')
const linkResolver = require('../_server/prismic/linkResover')

const query = gql`{
  allPosts {
    edges {
      node {
        title
        excerpt
        featured_image
        content
        _meta {
          uid
          lang
          type
        }
      }
    }
  }
}
`

function format(raw) {
  const edges = _.get(raw, 'data.allPosts.edges')
  return edges.map(edge => {
    const node = edge.node
    return Object.assign({}, {_meta: node._meta},{
      title: _.get(node, 'title[0].text'),
      excerpt: node.excerpt,
      featured_image: node.featured_image,
      content: node.content,
      content_html: PrismicDom.RichText.asHtml(node.content, linkResolver)
    })
  })
}

// const data = client
//   .query({ query: query })
//   .then(response => {
//     const posts = format(response)
//     return posts
//   }).catch(error => {
//     console.error(error)
//   })

module.exports = async () => {
  return await client
    .query({ query: query })
    .then(response => {
      const posts = format(response)
      return posts
    }).catch(error => {
      console.error(error)
    })
}
