const _ = require('lodash')
const client = require('../_server/client')
const gql = require("graphql-tag")
const format = require('../_server/prismic/format')

const fragment = gql`
	fragment StackedImage on PageBodyStacked_image_text {
	  type
	  primary {
	    title
	    lead_graph
	  }
	}
`

const schema = gql`{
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

// client.readFragment({ fragment: fragment })

const pages = client
	.query({ query: schema })
  .then(response => {
    const obj = _.get(response, 'data.allPages')
		const result = format.pages(obj.edges)
    // console.log(JSON.stringify(result, null, 2))
    return result
  }).catch(error => {
    console.error(error)
  })

module.exports = pages
