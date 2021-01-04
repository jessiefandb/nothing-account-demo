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
// https://www.11ty.dev/docs/plugins/cache/
const cache = require('@11ty/eleventy-cache-assets')
const getLocales = require('./locales')
// const fetch = require('node-fetch')
const space = process.env.CTFL_SPACE
const token = process.env.CTFL_ACCESSTOKEN
// const environment = 'published'

module.exports = async () => {
  // const fetched = await fetch(`https://graphql.contentful.com/content/v1/spaces/${space}`, {
  //   method: 'post',
  //   headers: {
  //     'Content-Type': 'application/json',
  //     Accept: 'application/json',
  //     Authorization: `Bearer ${token}`
  //   },
  //   body: JSON.stringify({
  //     query: `{
  //       homepageCollection {
  //         items {
  //           sys {
  //             id
  //             spaceId
  //             environmentId
  //             publishedAt
  //             firstPublishedAt
  //             publishedVersion
  //           }
  //           title
  //           banner {
  //             image {
  //               url
  //             }
  //             desktopImage {
  //               size
  //               url
  //             }
  //             overline
  //             title
  //             leadGraph {
  //               json
  //             }
  //             primaryLinkText
  //             secondaryLinkText
  //             desktopContentPosition
  //           }
  //         } 
  //       }
  //     }`
  //   })
  // })

  try {
    const locales = await getLocales()
    return Promise.all(locales.map(async (locale) => {
      console.log('...........code')
      const query = JSON.stringify({
        query: `{
          homepageCollection(locale: "${locale.code}") {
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

      const collectionByLocale = await cache(`https://graphql.contentful.com/content/v1/spaces/${space}?locale=${locale.code}`, {
        duration: '30m',
        type: 'json',
        fetchOptions: {
          method: 'post',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: query
        }
      })
      collectionByLocale.locale = locale
      console.log(collectionByLocale)

      return collectionByLocale
    }))
      .then(function (response) {
        const formated = response.map(function (content) {
          console.log('...homepage...')
          console.log(content.data.homepageCollection.items)
          return {
            locale: content.locale,
            data: content.data.homepageCollection.items[0]
          }
        })
        console.log('..........cms data')
        console.log(formated)
        return formated
      })

    // const response = await cache(`https://graphql.contentful.com/content/v1/spaces/${space}`, {
    //   duration: '30m',
    //   type: 'json',
    //   fetchOptions: {
    //     method: 'post',
    //     headers: {
    //       'Content-Type': 'application/json',
    //       Accept: 'application/json',
    //       Authorization: `Bearer ${token}`
    //     },
    //     body: JSON.stringify({
    //       query: `{
    //         homepageCollection {
    //           items {
    //             sys {
    //               id
    //               spaceId
    //               environmentId
    //               publishedAt
    //               firstPublishedAt
    //               publishedVersion
    //             }
    //             title
    //             banner {
    //               image {
    //                 url
    //               }
    //               desktopImage {
    //                 size
    //                 url
    //               }
    //               overline
    //               title
    //               leadGraph {
    //                 json
    //               }
    //               primaryLinkText
    //               secondaryLinkText
    //               desktopContentPosition
    //             }
    //           } 
    //         }
    //       }`
    //     })
    //   }
    // })

    // response.data.homepageCollection.items.map(function (homepage) {

    // })

    // return response
  } catch (err) {
    console.error(err)
  }
}
