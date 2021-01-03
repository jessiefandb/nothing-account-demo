require('dotenv').config()
// const contentful = require("contentful")
// const client = contentful.createClient({
//   // This is the space ID. A space is like a project folder in Contentful terms
//   space: process.env.CTFL_SPACE,
//   // This is the access token for this space. Normally you get both ID and the token in the Contentful web app
//   accessToken: process.env.CTFL_ACCESSTOKEN
// })
// // This API call will request an entry with the specified ID from the space defined at the top, using a space-specific access token.

// module.exports = async () => {
//   return client.getEntries({ content_type: 'homepage', order: 'sys.createdAt' }).then(function(response) {
//       const formated = response.items
//         .map(function(page) {
//           page.fields.date= new Date(page.sys.updatedAt)
//           console.log(page.fields.sections)
//           return page.fields
//         })
//       return formated
//     })
//     .catch(console.error)
// }

const fetch = require('node-fetch')
const space = process.env.CTFL_SPACE
const token = process.env.CTFL_ACCESSTOKEN
const environment = 'published'

module.exports = async () => {
  const fetched = await fetch(`https://graphql.contentful.com/content/v1/spaces/${space}`, {
    method: 'post',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({
      query: `{
        homepageCollection {
          items {
            sys {
              id
              spaceId
              environmentId
              publishedAt
              firstPublishedAt
              publishedVersion
            }
            title
            banner {
              image {
                url
              }
              desktopImage {
                size
                url
              }
              overline
              title
              leadGraph {
                json
              }
              primaryLinkText
              secondaryLinkText
              desktopContentPosition
            }
          } 
        }
      }`
    })
  })

  let result = await fetched.json()
  return result
}