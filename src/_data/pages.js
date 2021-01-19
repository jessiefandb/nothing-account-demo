const _ = require('lodash')
const client = require('../_server/client')
const gql = require('graphql-tag')
const format = require('../_server/prismic/format')

const query = gql`{
  allPages {
    edges {
      node {
        page_title
        page_description
        page_image
        body {
          ...on PageBodyStacked_image_text {
            type
            primary {
              title
              lead_graph
              image
            }
          }
          __typename
        }
        _meta {
          uid
          lang
          alternateLanguages {
            uid
          }
        }
      }
    }
  }
}
`

const pages = client
  .query({ query: query })
  .then(response => {
    const obj = _.get(response, 'data.allPages')
    // console.log('================All Pages Response================')
    // console.log(JSON.stringify(obj, null, 2))
    const data = format.pages(obj.edges)
    // console.log('================Formatted Response================')
    // console.log(JSON.stringify(data, null, 2))
    return data
  }).catch(error => {
    console.error(error)
  })

module.exports = pages
