function linkResolver (doc) {
  const meta = doc._meta || doc
  // Define the url depending on the document type
  if (meta.type === 'page') {
    return `/${meta.lang}/${meta.uid}`
  } else if (meta.type === 'post') {
    return `/${meta.lang}/posts/${meta.uid}`
  } else if (meta.type === 'homepage') {
    return `/${meta.lang}/`
  }
  // Default to homepage
  return `/${meta.lang}/pages/${meta.uid}`
}

module.exports = linkResolver
