const _ = require('lodash')
const client = require('../_server/client')
const gql = require('graphql-tag')
const format = require('../_server/prismic/format')
const formatTextOverImage = require('../_server/prismic/_formatTextOverImage')

const query = gql`{
  allHomepages {
    edges {
      node {
        _meta {
          type
          uid
          lang
          alternateLanguages {
            lang
            uid
          }
        }
        title
        page_title
        page_description
        page_image
        body {
          __typename
          ...on HomepageBodyText_over_image {
            type
            primary {
              overline
              title
              lead_paragraph
              primary_link_text
              primary_link {
                _linkType
                ... on _ExternalLink{
                  url
                }
                ... on _FileLink{
                  name
                  url
                  size
                }
                ...on Post {
                  _meta {
                    type
                    uid
                    lang
                  }
                }
              }
              secondary_link_text
              secondary_link {
                _linkType
                ... on _ExternalLink{
                  url
                }
                ... on _FileLink{
                  name
                  url
                  size
                }
                ...on Post {
                  _meta {
                    type
                    uid
                    lang
                  }
                }
              }
              image
              content_position
              desktop_text_center
              desktop_content_position
            }
          }
        }
      }
    }
  }
}
`

module.exports = async () => {
  return await client
    .query({ query: query })
    .then(response => {
      const edges = _.get(response, 'data.allHomepages.edges')
      // console.log(JSON.stringify(response, null, 2))
      return edges.map(edge => {
        const node = edge.node
        return Object.assign({}, format._meta(node), {
          sections: node.body.map(slice => {
            switch (slice.type) {
              case 'text_over_image': return formatTextOverImage(slice)
              default: return undefined
            }
          })
        })
      })
    }).catch(error => {
      console.error(error)
    })
}
