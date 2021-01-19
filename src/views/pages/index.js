require('../../_layouts/default/theme')
const format = require('../../_server/prismic/format')

const response = {
  edges: [
    {
      node: {
        page_title: [
          {
            type: 'heading1',
            text: 'The modern way to build  that delivers better performance',
            spans: []
          }
        ],
        page_description: [
          {
            type: 'paragraph',
            text: 'Why wait for pages to build on the fly when you can generate them at deploy time? When it comes to minimizing the time to first byte, nothing beats pre-built files served over a CDN.',
            spans: []
          }
        ],
        page_image: {
          dimensions: {
            width: 1200,
            height: 628
          },
          alt: null,
          copyright: null,
          url: 'https://images.prismic.io/slicemachine-blank/26d81419-4d65-46b8-853e-8ea902e160c1_groovy.png?auto=compress,format&rect=0,232,2048,1072&w=1200&h=628'
        },
        body: [
          {
            type: 'stacked_image_text',
            primary: {
              title: [
                {
                  type: 'heading2',
                  text: 'Stacked image and text',
                  spans: []
                }
              ],
              lead_graph: [
                {
                  type: 'paragraph',
                  text: "Image and text are aligned in a stack way. However, it is pre-defined if it's image over text or text over image.",
                  spans: [
                    {
                      start: 27,
                      end: 42,
                      type: 'strong'
                    },
                    {
                      start: 58,
                      end: 69,
                      type: 'strong'
                    }
                  ]
                }
              ],
              __typename: 'PageBodyStacked_image_textPrimary'
            },
            __typename: 'PageBodyStacked_image_text'
          },
          {
            __typename: 'PageBodyBanner_with_background'
          }
        ],
        _meta: {
          uid: 'a-landing-page',
          lang: 'en-us',
          alternateLanguages: [],
          __typename: 'Meta'
        },
        __typename: 'Page'
      },
      __typename: 'PageConnectionEdge'
    }
  ],
  __typename: 'PageConnectionConnection'
}

// function formatPages(response) {
//   return 
// }

const data = format.pages(response.edges)
console.log(data)

