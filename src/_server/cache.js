const InMemoryCache = require('@apollo/client/core').InMemoryCache

const possibleTypes = require('./prismic/possibleTypes')

const cache = new InMemoryCache({ possibleTypes })

module.exports = cache
