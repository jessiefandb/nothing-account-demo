const format = require('./format')
module.exports = (slice) => {
  const primary = slice.primary
  return {
    _type: slice.type,
    overline: primary.overline,
    title: format.title(primary.title),
    lead_paragraph: format.richText(primary.lead_paragraph),
    primary_link_text: primary.primary_link_text,
    primary_link: format.link(primary.primary_link),
    secondary_link_text: primary.secondary_link_text,
    secondary_link: format.link(primary.secondary_link),
    image: format.image(primary.image),
    content_position: primary.content_position,
    desktop_text_center: primary.desktop_text_center,
    desktop_content_position: primary.desktop_content_position
  }
}
