const _ = require('lodash')
const PrismicDOM = require('prismic-dom')
const linkResolver = require('./linkResover')

const format = {
  pages: function (edges) {
    return edges.map(edge => {
      const node = edge.node
      return Object.assign({}, formatMeta(node), formatSections(node))
    })
  },

  title: formatTitle,
  image: formatImage,
  richText: formatRichText,
  link: formatLink,
  _meta: formatMeta
}

function formatTitle (title) {
  return title[0] && title[0].text
}

function formatImage (image) {
  const desktopImage = image.Desktop || image.desktop

  return {
    url: image.url,
    alt: image.alt,
    desktop: (desktopImage && { url: desktopImage.url, alt: desktopImage.alt }) || undefined
  }
}

function formatRichText (richText) {
  return {
    text: PrismicDOM.RichText.asText(richText),
    html: PrismicDOM.RichText.asHtml(richText, linkResolver)
  }
}

function formatLink (link) {
  return PrismicDOM.Link.url(link, linkResolver)
}

function formatSections (node) {
  const sections = node.body.map(slice => {
    if (slice.type === 'stacked_image_text') {
      return {
        stacked_image_text: true,
        title: _.get(slice, 'primary.title[0].text'),
        lead_graph: PrismicDOM.RichText.asText(slice.primary.lead_graph),
        lead_graph_html: PrismicDOM.RichText.asHtml(slice.primary.lead_graph, linkResolver),
        image: _.get(slice, 'primary.image')
      }
    }
    return {}
  })

  return { sections: sections }
}

function formatMeta (node) {
  return {
    _meta: {
      handle: node._meta.uid,
      lang: node._meta.lang,
      alternates: node._meta.alternateLanguages,
      page_title: node.page_title,
      page_description: node.page_description,
      page_image: node.page_image
    }
  }
}

module.exports = format
