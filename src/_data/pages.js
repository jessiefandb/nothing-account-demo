const _ = require('lodash')
const client = require('../_server/client')
const gql = require("graphql-tag")
const format = require('../_server/prismic/format')

const schema = gql`{
	allPages {
    edges {
      node {
        body1 {
          __typename
          ...on PageBody1Seo {
            type
            primary {
              page_title
              page_description
              page_image
            }
          }
        }
        body {
          ...on PageBodyBanner_with_background {
            type
            primary {
              title_of_banner
            }
          }
          ...on PageBodyStacked_image_text {
            type
            primary {
              title
              lead_graph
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

const pages = client.query({ query: schema })
  .then(response => {
    const obj = _.get(response, 'data.allPages')
    console.log(response)
    return format(obj.edges)
  }).catch(error => {
    console.error(error)
  })

module.exports = pages
