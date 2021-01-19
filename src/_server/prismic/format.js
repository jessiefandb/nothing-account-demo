const _ = require('lodash')
const PrismicDOM = require('prismic-dom')

const format = {
  pages: function (edges) {
    console.log('...........')
    console.log(edges)
    return edges.map(edge => {
      const node = edge.node
      return Object.assign({}, formatSEO(node), formatMeta(node), formatSections(node))
    })
  },

  sections: {

  }
}

function formatSections (node) {
  const sections = node.body.map(slice => {
    if (slice.type === 'stacked_image_text') {
      return {
        stacked_image_text: true,
        title: _.get(slice, 'primary.title[0].text'),
        lead_graph: PrismicDOM.RichText.asText(slice.primary.lead_graph),
        lead_graph_html: PrismicDOM.RichText.asHtml(slice.primary.lead_graph),
        image: _.get(slice, 'primary.image')
      }
    }
    return {}
  })

  return { sections: sections }
}

function formatMeta (node) {
  return {
    handle: node._meta.uid,
    lang: node._meta.lang,
    alternates: node._meta.alternateLanguages
  }
}

function formatSEO (node) {
  return {
    page_title: _.get(node, 'page_title[0].text'),
    page_description: _.get(node, 'page_description[0].text'),
    page_image: node.page_image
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
