require('dotenv').config()
const _ = require('lodash')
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
const getLocales = require('../../locales')
const fetch = require('node-fetch')
const space = process.env.CTFL_SPACE
const token = process.env.CTFL_ACCESSTOKEN
// const environment = 'published'

function getParams (localeCode) {
  const query = JSON.stringify({
    query: `{
      homepageCollection(locale: "${localeCode}") {
        items {
          banner {
            image {
              title
              description
              contentType
              fileName
              size
              url
              width
              height
            }
            desktopImage {
              title
              description
              contentType
              fileName
              size
              url
              width
              height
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

  const url = localeCode ? `https://graphql.contentful.com/content/v1/spaces/${space}?locale=${localeCode}` : `https://graphql.contentful.com/content/v1/spaces/${space}`

  const options = {
    method: 'post',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: query
  }

  return {
    url: url,
    query: query,
    options: options
  }
}

module.exports = async () => {
  const locales = await getLocales()

  const result = []

  for (let i = 0, locale; i < locales.length; i++) {
    locale = locales[i]
    const params = getParams(locale.code)
    console.log('..............')
    // const res = await requestWithFetch(params, locale)
    const res = await requestWithCache(params, locale)
    if (locale.default) {
      const duplicated = JSON.parse(JSON.stringify(res))
      duplicated.locale.code = ''
      result.push(duplicated)
    }
    result.push(res)
    console.log(res)
  }

  return result
}

function formatHomepage (item, locale) {
  const banner = item.banner
  // console.log(banner.leadGraph.json.content)
  banner.leadGraph = banner.leadGraph && _.get(banner, 'leadGraph.json.content[0].content[0].value')
  const map = {
    top: 'align-items-md-start',
    center: 'align-items-md-start',
    bottom: 'align-items-md-start'
  }
  const key = banner.desktopContentPosition ? banner.desktopContentPosition.toLowerCase() : 'top'
  banner.desktopContentPosition = map[key]

  return {
    locale: locale,
    data: { banner: banner }
  }
}

async function requestWithFetch (params, locale) {
  const fetched = await fetch(params.url, params.options)
  console.log('..............')
  const res = await fetched.json()
  const formated = formatHomepage(res.data.homepageCollection.items[0], locale)
  return formated
}

async function requestWithCache (params, locale) {
  return await cache(params.url, {
    duration: '30m',
    // 如果使用 type: 'json' 有数据缓存出错的 bug
    type: 'text',
    fetchOptions: params.options
  }).then(function (dataByLocale) {
    const json = JSON.parse(dataByLocale)
    const formated = formatHomepage(json.data.homepageCollection.items[0], locale)
    return formated
  })
}

// const fetched = await fetch(fetchUrl, fetchOptions)

// try {
//   const locales = await getLocales()
//   return Promise.all(locales.map(async (locale) => {
//     const params = getParams(locale.code)

//     const collectionByLocale = await cache(params.url, {
//       duration: '30m',
//       type: 'json',
//       fetchOptions: params.options
//     })
//     collectionByLocale.locale = locale

//     return collectionByLocale
//   }))
//     .then(function (response) {
//       const formated = response.map(function (content) {
//         return formatHomepage(content.data.homepageCollection.items[0], content.locale)
//       })
//       return formated
//     })
// } catch (err) {
//   console.error(err)
// }
