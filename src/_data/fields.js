const _ = require('lodash')
const client = require('../_server/client')
const gql = require('graphql-tag')
const PrismicDOM = require('prismic-dom')

const query = gql`{
  allFields {
    edges {
      node {
        title
        rich_text
        image
        body {
          ...on FieldBodyFields {
            label
            type
            primary {
              title
              rich_text
              image
              link {
                ...on _Document {
                  __typename
                  _meta {
                    type
                    uid
                    lang
                  }
                }
              }
              media_link {
                ... on _ImageLink {
                  url
                }
              }
              date
              timestamp
              color
              number
              key_text
              select
              embed
              geopoint
            }
            fields {
              rich_text
            }
          }
        }
        _meta {
          type
          uid
          lang
          alternateLanguages {
            id
            uid
            type
            lang
          }
        }
      }
    }
  }
}`

function format (raw) {
  const edges = raw.data.allFields.edges
  const data = edges.map(edge => {
    return {
      _meta: edge.node._meta,
      title: edge.node.title[0].text,
      rich_text: PrismicDOM.RichText.asText(edge.node.rich_text),
      rich_text_html: PrismicDOM.RichText.asHtml(edge.node.rich_text),
      image: formatImage(edge.node.image),
      sections: edge.node.body.map(slice => {
        const section = slice.primary
        return {
          title: section.title[0].text,
          rich_text: PrismicDOM.RichText.asText(section.rich_text),
          rich_text_html: PrismicDOM.RichText.asHtml(section.rich_text),
          image: formatImage(section.image),
          link: PrismicDOM.Link.url(section.link),
          media_link: section.media_link.url,
          date: section.date,
          timestamp: PrismicDOM.Date(section.timestamp),
          color: section.color,
          number: section.number,
          key_text: section.key_text,
          select: section.select,
          embed: section.embed.html,
          geopoint: section.geopoint,
          blocks: slice.fields.map(field => {
            return {
              rich_text: field.rich_text,
              rich_text_html: PrismicDOM.RichText.asHtml(field.rich_text)
            }
          })
        }
      })
    }
  })
  
  return data
}

function formatImage (image) {
  return {
    url: image.url,
    alt: image.alt,
    desktop: {
      url: image.Desktop.url,
      alt: image.Desktop.alt
    }
  }
}

module.exports = async () => {
  return await client
    .query({ query: query })
    .then(response => {
      const data = format(response)
      return data
    }).catch(error => {
      console.error(error)
    })
}
