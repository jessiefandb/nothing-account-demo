const _ = require('lodash')

const format = {
  pages: function (edges) {
    return edges.map(node => {
      return {
        seo: formatSEO(_.get(node, 'body1[0]'))
      }
    })
  },

  sections: {

  }
}

function formatSEO (data) {
  return {
    page_title: _.get(data, 'primary.page_title[0].text'),
    page_description: _.get(data, 'primary.page_description[0].text'),
    page_image: {
      url: _.get(data, 'primary.page_image.url')
    }
  }
}

module.exports = format

// {
//   "data": {
//     "allPages": {
//       "edges": [
//         {
//           "node": {
//             "body1": [
//               {
//                 "__typename": "PageBody1Seo",
//                 "type": "seo",
//                 "primary": {
//                   "page_title": [
//                     {
//                       "type": "heading1",
//                       "text": "This is the title for SEO purpose",
//                       "spans": []
//                     }
//                   ],
//                   "page_description": [
//                     {
//                       "type": "paragraph",
//                       "text": "Here goes the description of the page for SEO purpose",
//                       "spans": []
//                     }
//                   ],
//                   "page_image": {
//                     "dimensions": {
//                       "width": 1200,
//                       "height": 628
//                     },
//                     "alt": null,
//                     "copyright": null,
//                     "url": "https://images.prismic.io/slicemachine-blank/6b2bf485-aa12-44ef-8f06-dce6b91b9309_dancing.png?auto=compress,format&rect=0,232,2048,1072&w=1200&h=628"
//                   }
//                 }
//               }
//             ],
//             "body": [
//               {
//                 "__typename": "PageBodyStacked_image_text"
//               },
//               {
//                 "type": "banner_with_background",
//                 "primary": {
//                   "title_of_banner": [
//                     {
//                       "type": "heading2",
//                       "text": "A headless data driven Section",
//                       "spans": []
//                     }
//                   ],
//                   "description": [
//                     {
//                       "type": "paragraph",
//                       "text": "A leading paragraph about the topic or features of the banner",
//                       "spans": []
//                     }
//                   ],
//                   "button_label": [
//                     {
//                       "type": "paragraph",
//                       "text": "Learn more",
//                       "spans": []
//                     }
//                   ],
//                   "button_link": {
//                     "__typename": "Post",
//                     "_meta": {
//                       "uid": "just-be-yourself"
//                     }
//                   }
//                 },
//                 "__typename": "PageBodyBanner_with_background"
//               }
//             ],
//             "_meta": {
//               "uid": "a-landing-page",
//               "lang": "en-us",
//               "alternateLanguages": []
//             }
//           }
//         }
//       ]
//     }
//   }
// }